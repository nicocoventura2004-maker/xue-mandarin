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
    expect(s.settings).toEqual({ ...old.settings, silent: false })
    expect(s.stations).toEqual({})
    expect(s.lesson).toBeNull()
    setState((x) => x)
    expect(JSON.parse(disk.get('xue:v2')!)).toEqual(s)
    expect(disk.get('xue:v1')).toBe(raw)
  })

  it('complète une sauvegarde d’avant les leçons, et garde les stations faites', async () => {
    const avant = { version: 2, cards: { '阿姨:read': card(1) }, introduced: { 阿姨: '2026-12-01' }, days: {}, settings: v1().settings }
    const { getState, importState } = await boot({ 'xue:v2': JSON.stringify(avant) })
    expect(getState()).toEqual({ ...avant, settings: { ...avant.settings, silent: false }, stations: {}, lesson: null })
    const lesson = { station: 'corps', steps: ['dialogue'], done: 0, good: 0, asked: 0, learned: [], ms: 0 }
    const apres = { ...avant, stations: { matin: { at: 5, good: 5, total: 6 } }, lesson }
    importState(JSON.stringify(apres))
    expect(getState()).toMatchObject({ stations: apres.stations, lesson })
    importState(JSON.stringify({ ...avant, stations: null, lesson: 'abîmé' }))
    expect(getState()).toMatchObject({ cards: avant.cards, stations: {}, lesson: null })
    // La leçon de démonstration n'existe plus
    importState(JSON.stringify({ ...apres, lesson: { ...lesson, station: 'demo-matin' } }))
    expect(getState()).toMatchObject({ stations: apres.stations, lesson: null })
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
    const { getState, dueItems, progress } = await boot({ 'xue:v1': JSON.stringify(save) })
    expect(dueItems(getState()).map((i) => i.wordId).sort()).toEqual(['只1', '只2', '阿姨'].sort())
    expect(progress(getState()).introduced).toBe(3)
    expect(getState().cards['w999:read']).toEqual(card(4))
  })

  it('repousse à demain les mots découverts aujourd’hui', async () => {
    const { getState, introduce, dueItems } = await boot()
    introduce('阿姨')
    expect(dueItems(getState())).toEqual([])
    expect(dueItems(getState(), Date.now() + 86_400_000).map((i) => i.facet).sort()).toEqual(['pinyin', 'read', 'speak'])
  })

  it('limite les révisions à 60 par jour, sauf les cartes en apprentissage', async () => {
    const { getState, setState, dueItems, review, dayKey, LIMITE_JOUR, WORDS } = { ...(await boot()), ...(await import('../data/hsk3')) }
    const mots = WORDS.slice(0, 40).map((w) => w.id)
    const sue = { ...card(5), due: Date.now() - 86_400_000 }
    const appris = { ...sue, state: 1 }
    setState((s) => ({
      ...s,
      introduced: Object.fromEntries(mots.map((id) => [id, '2026-12-01'])),
      cards: Object.fromEntries(mots.flatMap((id, i) => ['read', 'pinyin'].map((f) => [`${id}:${f}`, i === 0 ? appris : sue]))),
      // ancienne sauvegarde : pas de compteur « revues » pour aujourd'hui
      days: { [dayKey()]: { reviews: 5, correct: 5, ms: 0, newWords: 0 } },
    }))
    const avant = dueItems(getState())
    expect(avant.length).toBe(LIMITE_JOUR + 2)
    review(`${mots[5]}:read`, 3)
    expect(getState().days[dayKey()].revues).toBe(1)
    expect(dueItems(getState()).length).toBe(LIMITE_JOUR + 2 - 1)
    setState((s) => ({ ...s, days: { [dayKey()]: { ...s.days[dayKey()], revues: 500 } } }))
    expect(dueItems(getState()).map((i) => i.wordId)).toEqual([mots[0], mots[0]])
  })

  it('fait produire avant de reconnaître, et alterne pinyin écrit et tons', async () => {
    const { getState, setState, dueItems, exercicePinyin, WORDS } = { ...(await boot()), ...(await import('../data/hsk3')) }
    const mots = WORDS.slice(0, 5).map((w) => w.id)
    const sue = { ...card(5), due: Date.now() - 86_400_000 }
    setState((s) => ({
      ...s,
      introduced: Object.fromEntries(mots.map((id) => [id, '2026-12-01'])),
      cards: Object.fromEntries(mots.flatMap((id) => ['read', 'pinyin'].map((f) => [`${id}:${f}`, sue]))),
    }))
    const facets = dueItems(getState()).map((i) => i.facet)
    expect(facets.lastIndexOf('pinyin')).toBeLessThan(facets.indexOf('read'))
    const k = `${mots[0]}:pinyin`
    const avec = (reps: number) => ({ ...getState(), cards: { ...getState().cards, [k]: { ...sue, reps } } })
    expect([0, 1, 2, 3].map((r) => exercicePinyin(avec(r), k))).toEqual(['pinyin', 'tons', 'pinyin', 'tons'])
  })

  it('garde l’oral pour plus tard en mode silencieux', async () => {
    const { getState, setState, introduce, dueItems } = await boot()
    introduce('阿姨')
    setState((s) => ({ ...s, introduced: { 阿姨: '2026-12-01' }, settings: { ...s.settings, silent: true } }))
    expect(dueItems(getState()).some((i) => i.facet === 'speak')).toBe(false)
    setState((s) => ({ ...s, settings: { ...s.settings, silent: false } }))
    expect(dueItems(getState()).some((i) => i.facet === 'speak')).toBe(true)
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

  it('garde les révisions d’un mot hors programme', async () => {
    const { dueItems, getState, setState, introduce } = await boot()
    const { WORDS } = await import('../data/hsk3')
    const out = WORDS.find((w) => !['1', '2', '3'].includes(w.level))!
    introduce(out.id)
    setState((s) => ({ ...s, introduced: { [out.id]: '2026-12-01' } }))
    expect(dueItems(getState()).some((it) => it.wordId === out.id)).toBe(true)
  })

  it('ne compte pas solide un mot sans exercice possible', async () => {
    const { wordLevel, getState, setState, introduce } = await boot()
    setState((s) => ({ ...s, settings: { ...s.settings, facets: { read: false, pinyin: false, trace: true, speak: false } } }))
    introduce('阿姨')
    expect(wordLevel(getState(), '阿姨')).toBe(1)
  })
})
