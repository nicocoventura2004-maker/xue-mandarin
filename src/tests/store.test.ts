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
    expect(getState()).toEqual({ ...avant, settings: { ...avant.settings, silent: false }, stations: {}, lesson: null, niveau: null, ville: 'pekin' })
    const lesson = { station: 'corps', steps: ['dialogue'], done: 0, good: 0, asked: 0, learned: [], ms: 0 }
    const apres = { ...avant, stations: { matin: { at: 5, good: 5, total: 6 } }, lesson }
    importState(JSON.stringify(apres))
    // Une station déjà faite à Chengdu : le plan reste sur Chengdu
    expect(getState()).toMatchObject({ stations: apres.stations, lesson, ville: 'chengdu' })
    importState(JSON.stringify({ ...apres, ville: 'pekin' }))
    expect(getState().ville).toBe('pekin')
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

describe('test de niveau', () => {
  async function bootNiveau() {
    const b = await boot()
    const n = await import('../lib/niveau')
    const h = await import('../data/hsk3')
    return { ...b, ...n, ...h }
  }
  const reponses = (ids: string[], bons: number) => Object.fromEntries(ids.map((id, i) => [id, i < bons]))

  it('pose 20 mots par niveau, pris dans les stations de Pékin, avec quatre sens différents', async () => {
    const { getState, tirerTest, aPekin } = { ...(await bootNiveau()), ...(await import('../lib/programme')) }
    const { questions, ecriture } = tirerTest(getState())
    expect(questions.filter((q) => q.word.level === '1')).toHaveLength(20)
    expect(questions.filter((q) => q.word.level === '2')).toHaveLength(20)
    expect(questions.filter((q) => !aPekin(q.word))).toEqual([])
    for (const q of questions) {
      expect(q.choix.map((w) => w.id)).toContain(q.word.id)
      expect(new Set(q.choix.map((w) => w.fr.split(' ; ')[0])).size).toBe(4)
    }
    expect(ecriture.length).toBe(8)
  })

  it('range les mots selon le score de chaque niveau', async () => {
    const { getState, tirerTest, classer, restants, candidats } = await bootNiveau()
    const { questions } = tirerTest(getState())
    const n1 = questions.filter((q) => q.word.level === '1').map((q) => q.word.id)
    const n2 = questions.filter((q) => q.word.level === '2').map((q) => q.word.id)
    // Niveau 1 : 18 sur 20, le reste est présumé connu. Niveau 2 : 14 sur 20, elle trie.
    const mots = { ...reponses(n1, 18), ...reponses(n2, 14) }
    const tri2 = restants(getState(), '2', mots).slice(0, 3).map((w) => w.id)
    const r = classer(getState(), { mots, tri: { '2': tri2 }, ecriture: {} })
    expect(r.scores).toMatchObject({ mots1: 18, mots2: 14 })
    // Ratés d'abord, puis les mots triés « à apprendre »
    expect(r.aApprendre.slice(0, 8).sort()).toEqual([...n1.slice(18), ...n2.slice(14)].sort())
    expect(r.aApprendre.slice(8)).toEqual(tri2)
    const tous = [...candidats(getState(), '1'), ...candidats(getState(), '2')].map((w) => w.id)
    expect(Object.keys(r.connus).length + r.aApprendre.length).toBe(tous.length)
    // Moins de 12 : tout le niveau est à apprendre
    const faible = classer(getState(), { mots: { ...reponses(n1, 20), ...reponses(n2, 5) }, tri: {}, ecriture: {} })
    expect(faible.aApprendre).toHaveLength(candidats(getState(), '2').length - 5)
  })

  it('fait apprendre l’écriture ratée, et tout le reste sous le seuil', async () => {
    const { getState, tirerTest, classer, motsEcriture } = await bootNiveau()
    const { questions, ecriture } = tirerTest(getState())
    // Tous les mots posés sont sus : seule l'écriture décide
    const mots = reponses(questions.map((q) => q.word.id), 40)
    const bien = classer(getState(), { mots, tri: {}, ecriture: reponses(ecriture.map((w) => w.id), 7) })
    expect(bien.aApprendre).toEqual([ecriture[7].id])
    const mal = classer(getState(), { mots, tri: {}, ecriture: reponses(ecriture.map((w) => w.id), 2) })
    expect(motsEcriture(getState()).filter((w) => !mal.aApprendre.includes(w.id)).map((w) => w.id).sort()).toEqual(
      ecriture.slice(0, 2).map((w) => w.id).sort(),
    )
  })

  it('marque connues les stations de Pékin dont tous les mots sont sus, et vérifie 5 mots par jour', async () => {
    const { getState, setState, tirerTest, enregistrerTest, verificationsDuJour, verifier, dayKey, WORD_BY_ID } = await bootNiveau()
    const { estConnue, estFait, trajetDuJour } = await import('../lib/metro')
    const { ARRETS } = await import('../data/metro')
    const pekin = ARRETS.filter((a) => a.ville === 'pekin')
    expect(pekin.some((a) => estConnue(getState(), a.id))).toBe(false)
    // Tout est su : toutes les stations de Pékin sont connues, le trajet passe à Chengdu
    const { questions } = tirerTest(getState())
    enregistrerTest({ mots: reponses(questions.map((q) => q.word.id), 40), tri: {}, ecriture: {} })
    expect(pekin.filter((a) => !estConnue(getState(), a.id))).toEqual([])
    expect(trajetDuJour(getState())?.ville).toBe('chengdu')
    // Rien n'entre dans les révisions, rien n'est enregistré comme station faite
    expect(Object.keys(getState().introduced)).toHaveLength(0)
    expect(getState().stations).toEqual({})
    // Vérifications : un mot raté rend sa station à faire
    const v = verificationsDuJour(getState())
    expect(v).toHaveLength(5)
    verifier(v[0], true)
    verifier(v[1], false)
    expect(getState().niveau!.connus[v[0]]).toBe(dayKey())
    expect(getState().niveau!.connus[v[1]]).toBeUndefined()
    const station = pekin.find((a) => a.type === 'station' && a.words.includes(v[1]))!
    expect(estFait(getState(), station.id)).toBe(false)
    expect(trajetDuJour(getState())?.ville).toBe('pekin')
    expect(WORD_BY_ID[v[1]].level).toMatch(/^[12]$/)
    expect(verificationsDuJour(getState())).toHaveLength(3)
    // Refaire le test : un mot de Pékin déjà en révision, hors station faite, compte comme connu
    setState((s) => ({ ...s, introduced: { ...s.introduced, [v[1]]: '2026-12-01' } }))
    const { questions: q2 } = tirerTest(getState())
    enregistrerTest({ mots: reponses(q2.map((q) => q.word.id), 40), tri: {}, ecriture: {} })
    expect(estFait(getState(), station.id)).toBe(true)
  })

  it('ne marque connue que la station dont tous les mots sont sus', async () => {
    const { getState, setState } = await bootNiveau()
    const { estConnue } = await import('../lib/metro')
    const { ARRET_BY_ID } = await import('../data/metro')
    const a = ARRET_BY_ID['pk-magasin']
    const niveau = (ids: string[]) => ({ date: '', scores: null, connus: Object.fromEntries(ids.map((id) => [id, ''])), aApprendre: [], ajoutJour: '', verifs: { jour: '', n: 0 } })
    setState((s) => ({ ...s, niveau: niveau(a.words.slice(1)) }))
    expect(estConnue(getState(), a.id)).toBe(false)
    setState((s) => ({ ...s, niveau: niveau(a.words) }))
    expect(estConnue(getState(), a.id)).toBe(true)
    // Un mot dans les révisions ne suffit pas (une leçon laissée en cours)
    setState((s) => ({ ...s, niveau: niveau(a.words.slice(1)), introduced: { [a.words[0]]: '2026-12-01' } }))
    expect(estConnue(getState(), a.id)).toBe(false)
    // Jamais à Chengdu
    const chengdu = ARRET_BY_ID['matin']
    setState((s) => ({ ...s, niveau: niveau(chengdu.words) }))
    expect(estConnue(getState(), 'matin')).toBe(false)
  })

  it('garde le test de niveau dans la sauvegarde, et oublie un test illisible', async () => {
    const { getState, importState, exportState, tirerTest, enregistrerTest } = await bootNiveau()
    const { questions } = tirerTest(getState())
    enregistrerTest({ mots: reponses(questions.map((q) => q.word.id), 40), tri: {}, ecriture: {} })
    const sauvegarde = exportState()
    importState(sauvegarde)
    expect(getState().niveau).toEqual(JSON.parse(sauvegarde).niveau)
    importState(JSON.stringify({ ...JSON.parse(sauvegarde), niveau: { connus: 'abîmé' } }))
    expect(getState().niveau).toBeNull()
  })
})
