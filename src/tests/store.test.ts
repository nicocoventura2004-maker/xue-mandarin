import { beforeEach, describe, expect, it, vi } from 'vitest'

// store.ts lit le stockage à son chargement : chaque test recharge donc les modules.
let disk: Map<string, string>

async function boot(saved: Record<string, string> = {}) {
  disk = new Map(Object.entries(saved))
  vi.stubGlobal('localStorage', {
    getItem: (k: string) => disk.get(k) ?? null,
    setItem: (k: string, v: string) => void disk.set(k, v),
  })
  vi.resetModules()
  const store = await import('../lib/store')
  const srs = await import('../lib/srs')
  return { ...store, ...srs }
}

const card = (stability: number) => ({
  due: 1_700_000_000_000,
  stability,
  difficulty: 5,
  scheduled_days: 10,
  learning_steps: 0,
  reps: 3,
  lapses: 0,
  state: 2,
  last_review: 1_699_000_000_000,
})

// Sauvegarde telle que la première version l'écrit : w001 阿姨, w238 只 (zhī), w288 只 (zhǐ)
const v1 = () => ({
  version: 1,
  cards: { 'w001:read': card(1), 'w238:pinyin': card(2), 'w288:pinyin': card(3) },
  introduced: { w001: '2026-12-01', w238: '2026-12-02', w288: '2026-12-03' },
  days: { '2026-12-01': { reviews: 12, correct: 9, ms: 600000, newWords: 5 } },
  settings: { minutes: 15, newPerDay: 3, facets: { read: true, pinyin: true, trace: true, speak: false }, rate: 0.7, autoAudio: false },
})

beforeEach(() => vi.unstubAllGlobals())

describe('sauvegarde', () => {
  it('convertit la progression de la première version sans rien perdre', async () => {
    const old = v1()
    const raw = JSON.stringify(old)
    const { getState, setState } = await boot({ 'xue:v1': raw })
    const s = getState()
    expect(s.version).toBe(2)
    expect(s.cards).toEqual({ '阿姨:read': card(1), '只1:pinyin': card(2), '只2:pinyin': card(3) })
    expect(s.introduced).toEqual({ 阿姨: '2026-12-01', 只1: '2026-12-02', 只2: '2026-12-03' })
    expect(s.days).toEqual(old.days)
    expect(s.settings).toEqual(old.settings)
    setState((x) => x)
    expect(JSON.parse(disk.get('xue:v2')!)).toEqual(s)
    expect(disk.get('xue:v1')).toBe(raw)
  })

  it('préfère la nouvelle sauvegarde à l’ancienne', async () => {
    const first = await boot({ 'xue:v1': JSON.stringify(v1()) })
    first.resetState()
    const again = await boot(Object.fromEntries(disk))
    expect(again.getState().introduced).toEqual({})
  })

  it('importe un ancien fichier exporté, puis son propre export', async () => {
    const { importState, exportState, getState } = await boot()
    importState(JSON.stringify(v1()))
    const s = getState()
    expect(Object.keys(s.introduced)).toEqual(['阿姨', '只1', '只2'])
    importState(exportState())
    expect(getState()).toEqual(s)
  })

  it('refuse un fichier étranger sans toucher à la progression', async () => {
    const { importState, getState } = await boot({ 'xue:v1': JSON.stringify(v1()) })
    const before = getState()
    for (const bad of ['{}', '[]', 'null', 'pas du json', '{"version":9,"cards":{}}', '{"version":2,"cards":null}']) {
      expect(() => importState(bad)).toThrow()
    }
    expect(getState()).toBe(before)
  })

  it('met de côté une sauvegarde illisible', async () => {
    const { getState } = await boot({ 'xue:v2': '{abîmé' })
    expect(getState().cards).toEqual({})
    expect(disk.get('xue:illisible')).toBe('{abîmé')
  })
})

describe('session', () => {
  it('propose les révisions converties et ignore un mot retiré du contenu', async () => {
    const save = v1()
    save.introduced = { ...save.introduced, w999: '2026-12-04' } as typeof save.introduced
    ;(save.cards as Record<string, unknown>)['w999:read'] = card(4)
    const { getState, dueItems, buildSession, progress, wordOf } = await boot({ 'xue:v1': JSON.stringify(save) })
    expect(dueItems(getState()).map((i) => i.wordId).sort()).toEqual(['只1', '只2', '阿姨'].sort())
    expect(buildSession(getState()).every((i) => wordOf(i))).toBe(true)
    expect(progress(getState()).introduced).toBe(3)
    expect(getState().cards['w999:read']).toEqual(card(4))
  })

  it('introduit le nombre de mots choisi, la découverte avant les exercices', async () => {
    const { getState, buildSession, wordFacets } = await boot()
    const q = buildSession(getState())
    const intros = q.filter((i) => i.kind === 'intro')
    expect(intros).toHaveLength(5)
    const exercises = intros.reduce((n, i) => n + wordFacets(getState(), i.wordId).length, 0)
    expect(q).toHaveLength(5 + exercises)
    for (const { wordId } of intros) expect(q.findIndex((i) => i.wordId === wordId)).toBe(q.findIndex((i) => i.kind === 'intro' && i.wordId === wordId))
  })

  it('enregistre une révision et repousse la carte', async () => {
    const { getState, introduce, review, Rating } = await boot()
    introduce('阿姨')
    review('阿姨:read', Rating.Easy)
    const c = getState().cards['阿姨:read']
    expect(c.reps).toBe(1)
    expect(c.due).toBeGreaterThan(Date.now() + 86_400_000)
  })
})

describe('programme officiel', () => {
  it('ne propose le tracé que pour les mots qui ont un caractère à écrire', async () => {
    const { wordFacets, getState } = await boot()
    const { tracePositions } = await import('../lib/programme')
    const { WORD_BY_ID } = await import('../data/hsk3')
    // 冰激凌 : seul 冰 est au programme d'écriture
    expect(tracePositions(WORD_BY_ID['冰激凌'])).toEqual([0])
    expect(wordFacets(getState(), '冰激凌')).toContain('trace')
    const none = Object.values(WORD_BY_ID).find((w) => tracePositions(w).length === 0)!
    expect(wordFacets(getState(), none.id)).not.toContain('trace')
  })

  it('ne propose pas comme nouveaux les mots hors programme, mais garde leurs révisions', async () => {
    const { nextNewWords, dueItems, getState, introduce } = await boot()
    const { WORDS } = await import('../data/hsk3')
    const out = WORDS.filter((w) => !['1', '2', '3'].includes(w.level)).map((w) => w.id)
    expect(out.length).toBeGreaterThan(0)
    expect(nextNewWords(getState(), 10_000).filter((id) => out.includes(id))).toEqual([])
    introduce(out[0])
    expect(dueItems(getState()).some((it) => it.wordId === out[0])).toBe(true)
  })

  it('avec le tracé seul, ne présente que des mots à tracer et ne les compte pas solides sans exercice', async () => {
    const { nextNewWords, wordLevel, getState, setState, introduce } = await boot()
    const { tracePositions } = await import('../lib/programme')
    const { WORD_BY_ID } = await import('../data/hsk3')
    setState((s) => ({ ...s, settings: { ...s.settings, facets: { read: false, pinyin: false, trace: true, speak: false } } }))
    const ids = nextNewWords(getState(), 20)
    expect(ids.length).toBe(20)
    expect(ids.every((id) => tracePositions(WORD_BY_ID[id]).length > 0)).toBe(true)
    introduce('阿姨')
    expect(wordLevel(getState(), '阿姨')).toBe(1)
  })
})
