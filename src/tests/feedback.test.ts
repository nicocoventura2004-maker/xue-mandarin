import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import { beforeEach, describe, expect, it, vi } from 'vitest'

let disk: Map<string, string>

async function boot(saved: Record<string, string> = {}, url = '') {
  disk = new Map(Object.entries(saved))
  vi.stubGlobal('localStorage', {
    getItem: (k: string) => disk.get(k) ?? null,
    setItem: (k: string, v: string) => void disk.set(k, v),
  })
  vi.resetModules()
  vi.doMock('../config', () => ({ FEEDBACK_URL: url }))
  const fb = await import('../lib/feedback')
  const send = await import('../lib/feedbackSend')
  return { ...fb, ...send }
}

beforeEach(() => {
  vi.unstubAllGlobals()
})

describe('feedback sur le téléphone', () => {
  it('garde le feedback avec la page, le mot et l’état de l’exercice', async () => {
    const f = await boot()
    f.setPage('Session', { word: '阿姨', exercise: 'Pinyin' })
    f.noteState({ saisie: 'ayi', attendu: 'āyí' })
    f.logAction('touche « Valider »')
    const it1 = f.addFeedback('chinois', '  le ton est faux  ')
    expect(it1.text).toBe('le ton est faux')
    expect(it1.context.where).toEqual({ page: 'Session', word: '阿姨', exercise: 'Pinyin', state: { saisie: 'ayi', attendu: 'āyí' } })
    expect(it1.context.actions.at(-1)).toMatch(/Valider/)
    expect(it1.context.settings).toBeTruthy()
  })

  it('survit à un redémarrage de l’app', async () => {
    const f = await boot()
    f.addFeedback('idee', 'mode nuit')
    const saved = Object.fromEntries(disk)
    const g = await boot(saved)
    expect(g.getFeedback().items.map((x) => x.text)).toEqual(['mode nuit'])
    expect(g.unsent()).toHaveLength(1)
  })

  it('n’abîme jamais la progression, même avec une file illisible', async () => {
    const progress = JSON.stringify({ version: 2, cards: {}, introduced: { 阿姨: '2026-01-01' }, days: {}, settings: {} })
    const f = await boot({ 'xue:feedback': '{pas du json', 'xue:v2': progress })
    expect(f.getFeedback().items).toEqual([])
    f.addFeedback('bug', 'x')
    expect(disk.get('xue:v2')).toBe(progress)
  })

  it('ne garde que les 20 dernières actions', async () => {
    const f = await boot()
    for (let i = 0; i < 30; i++) f.logAction(`a${i}`)
    const c = f.snapshot()
    expect(c.actions).toHaveLength(20)
    expect(c.actions.at(-1)).toMatch(/a29$/)
  })

  it('compte les feedbacks depuis le dernier rapport', async () => {
    const f = await boot()
    f.addFeedback('bug', 'un')
    f.markReported(Date.now() + 1)
    expect(f.sinceReport()).toHaveLength(0)
  })

  it('regroupe le rapport par page et par mot', async () => {
    const f = await boot()
    f.setPage('Session', { word: '只1', exercise: 'Lecture' })
    f.addFeedback('chinois', 'traduction')
    f.addFeedback('bug', '')
    f.setPage('Réglages')
    f.addFeedback('idee', 'plus de voix')
    const r = f.buildReport(f.getFeedback().items)
    expect(r).toContain('## Session · mot 只1 (2)')
    expect(r).toContain('## Réglages (1)')
    expect(r).toContain('[Chinois faux]')
    expect(r).toContain('(aucun texte)')
  })
})

describe('envoi vers le script Google', () => {
  it('sans adresse configurée, rien ne part', async () => {
    const f = await boot()
    const fetch = vi.fn()
    vi.stubGlobal('fetch', fetch)
    f.addFeedback('bug', 'x')
    expect(await f.flushFeedback()).toBe(0)
    expect(fetch).not.toHaveBeenCalled()
  })

  it('envoie, puis marque comme envoyé', async () => {
    const f = await boot({}, 'https://script.google.com/macros/s/test/exec')
    const fetch = vi.fn(async () => ({ json: async () => ({ ok: true }) }))
    vi.stubGlobal('fetch', fetch)
    f.addFeedback('bug', 'x')
    expect(await f.flushFeedback()).toBe(1)
    expect(f.unsent()).toHaveLength(0)
    const body = JSON.parse((fetch.mock.calls[0] as unknown as [string, { body: string }])[1].body)
    expect(body.action).toBe('add')
    expect(body.items[0].text).toBe('x')
  })

  it('envoie encore après un démarrage sans rien à envoyer', async () => {
    const f = await boot({}, 'https://script.google.com/macros/s/test/exec')
    vi.stubGlobal('fetch', vi.fn(async () => ({ json: async () => ({ ok: true }) })))
    expect(await f.flushFeedback()).toBe(0)
    f.addFeedback('bug', 'x')
    expect(await f.flushFeedback()).toBe(1)
    f.addFeedback('bug', 'y')
    expect(await f.flushFeedback()).toBe(1)
  })

  it('garde le feedback si le réseau échoue', async () => {
    const f = await boot({}, 'https://script.google.com/macros/s/test/exec')
    vi.stubGlobal('fetch', vi.fn(async () => Promise.reject(new TypeError('Load failed'))))
    f.addFeedback('bug', 'x')
    expect(await f.flushFeedback()).toBe(0)
    expect(f.unsent()).toHaveLength(1)
    expect(f.snapshot().errors.at(-1)).toMatch(/Load failed/)
  })
})

describe('script Google (apps-script/Code.gs)', () => {
  function gas() {
    const rows: unknown[][] = []
    const props = new Map<string, string>()
    const mails: { to: string; subject: string; body: string }[] = []
    const sheet = {
      // Comme Google Sheets : l'apostrophe du début force le texte et n'est pas gardée
      appendRow: (r: unknown[]) => rows.push(r.map((x) => (typeof x === 'string' && x[0] === "'" ? x.slice(1) : x))),
      setFrozenRows: () => {},
      getLastRow: () => rows.length,
      getRange: (r: number, _c: number, n: number) => ({ getValues: () => rows.slice(r - 1, r - 1 + n) }),
    }
    let created = false
    const ctx = {
      JSON,
      Date,
      String,
      Number,
      Array,
      Object,
      SpreadsheetApp: {
        getActiveSpreadsheet: () => ({
          getSheetByName: () => (created ? sheet : null),
          insertSheet: () => ((created = true), sheet),
        }),
      },
      PropertiesService: {
        getScriptProperties: () => ({ getProperty: (k: string) => props.get(k) ?? null, setProperty: (k: string, v: string) => props.set(k, v) }),
      },
      LockService: { getScriptLock: () => ({ waitLock: () => {}, releaseLock: () => {} }) },
      ContentService: {
        MimeType: { JSON: 'json' },
        createTextOutput: (s: string) => ({ text: s, setMimeType() {
          return this
        } }),
      },
      MailApp: { sendEmail: (to: string, subject: string, body: string) => mails.push({ to, subject, body }) },
      Session: { getEffectiveUser: () => ({ getEmail: () => 'proprietaire@test' }) },
    } as Record<string, unknown>
    runInNewContext(readFileSync('apps-script/Code.gs', 'utf8'), ctx)
    const post = (data: unknown) => JSON.parse((ctx.doPost as (e: unknown) => { text: string })({ postData: { contents: JSON.stringify(data) } }).text)
    return { post, rows, mails }
  }

  const item = (id: string, type = 'bug') => ({
    id,
    createdAt: '2026-12-15T10:00:00.000Z',
    type,
    text: 'texte',
    context: { where: { page: 'Session', word: '阿姨', exercise: 'Pinyin' } },
  })

  it('ajoute une ligne par feedback, sans doublon', () => {
    const g = gas()
    expect(g.post({ action: 'add', items: [item('a'), item('b', 'idee')] })).toEqual({ ok: true, ajoutes: 2 })
    expect(g.post({ action: 'add', items: [item('a')] })).toEqual({ ok: true, ajoutes: 0 })
    expect(g.rows).toHaveLength(3) // en-tête + 2
    expect(g.rows[1].slice(0, 8)).toEqual(['a', '2026-12-15T10:00:00.000Z', 'Bug', 'Session', '阿姨', 'Pinyin', 'texte', 'nouveau'])
  })

  it('refuse les types inconnus et les envois invalides', () => {
    const g = gas()
    expect(g.post({ action: 'add', items: [item('x', 'pub')] })).toEqual({ ok: true, ajoutes: 0 })
    expect(g.post({ action: 'add', items: 'n’importe quoi' }).ok).toBe(false)
    expect(g.post({ action: 'supprimer' }).ok).toBe(false)
  })

  it('limite le nombre de feedbacks par jour', () => {
    const g = gas()
    for (let i = 0; i < 5; i++) g.post({ action: 'add', items: Array.from({ length: 20 }, (_, j) => item(`${i}-${j}`)) })
    expect(g.post({ action: 'add', items: [item('trop')] })).toEqual({ ok: false, error: 'limite du jour atteinte' })
  })

  it('envoie au propriétaire un rapport sans les feedbacks corrigés', () => {
    const g = gas()
    g.post({ action: 'add', items: [item('a'), item('b')] })
    g.rows[2][7] = 'corrigé'
    expect(g.post({ action: 'report' })).toEqual({ ok: true, envoyes: 1 })
    expect(g.mails[0].to).toBe('proprietaire@test')
    expect(g.mails[0].body).toContain('## Session · mot 阿姨 (1)')
    expect(g.mails[0].body).toContain('id a')
    expect(g.mails[0].body).not.toContain('id b')
  })
})
