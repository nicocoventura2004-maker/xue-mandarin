import { beforeEach, describe, expect, it, vi } from 'vitest'
import { GRAMMAIRE } from '../data/grammaire'
import { WORD_BY_ID, WORDS } from '../data/hsk3'
import { ARRET_BY_ID, ARRETS, LIGNES } from '../data/metro'
import { inProgram } from '../lib/programme'

const STATIONS = ARRETS.filter((a) => a.type === 'station')

describe('contenu du métro', () => {
  it('place chaque mot du programme une seule fois', () => {
    const places = STATIONS.flatMap((a) => a.words)
    expect(places.filter((id) => !WORD_BY_ID[id])).toEqual([])
    expect(places.filter((id, i) => places.indexOf(id) !== i)).toEqual([])
    expect([...places].sort()).toEqual(WORDS.filter(inProgram).map((w) => w.id).sort())
  })

  it('place chaque point de grammaire une seule fois, au moins un par station', () => {
    expect(STATIONS.flatMap((a) => a.grammaire).sort((a, b) => a - b)).toEqual(GRAMMAIRE.map((p) => p.n).sort((a, b) => a - b))
    expect(STATIONS.filter((a) => a.grammaire.length < 1 || a.grammaire.length > 2)).toEqual([])
  })

  it('donne à chaque station cinq à sept mots et un dialogue de deux répliques traduites', () => {
    for (const a of STATIONS) {
      expect(a.words.length, a.id).toBeGreaterThanOrEqual(5)
      expect(a.words.length, a.id).toBeLessThanOrEqual(7)
      expect(a.dialogue, a.id).toHaveLength(2)
      for (const r of a.dialogue) {
        expect(r.zh, a.id).toMatch(/^[\p{Script=Han}，。！？：、]+[。！？]$/u)
        expect(r.fr, a.id).toMatch(/[.!?]$/)
        expect(r.fr, a.id).not.toMatch(/—|–/)
      }
      const texte = a.dialogue.map((r) => r.zh).join('')
      expect(a.words.some((id) => texte.includes(WORD_BY_ID[id].hanzi)), a.id).toBe(true)
    }
  })

  it('garde des identifiants uniques et simples', () => {
    expect(new Set(ARRETS.map((a) => a.id)).size).toBe(ARRETS.length)
    expect(ARRETS.filter((a) => !/^[a-z0-9-]+$/.test(a.id))).toEqual([])
    for (const l of LIGNES) expect(ARRET_BY_ID[l.arrets[l.arrets.length - 1]].type).toBe('terminus')
  })
})

let disk: Map<string, string>
async function boot(saved: Record<string, string> = {}) {
  disk = new Map(Object.entries(saved))
  vi.stubGlobal('localStorage', { getItem: (k: string) => disk.get(k) ?? null, setItem: (k: string, v: string) => void disk.set(k, v) })
  vi.resetModules()
  return { ...(await import('../lib/store')), ...(await import('../lib/srs')), ...(await import('../lib/metro')) }
}
beforeEach(() => vi.unstubAllGlobals())

describe('leçon', () => {
  it('suit l’ordre : dialogue, mots, grammaire, cinq questions', async () => {
    const m = await boot()
    const a = ARRET_BY_ID['matin']
    const kinds = m.etapes(m.getState(), a).map((k) => m.lireEtape(k)!.kind)
    expect(kinds).toEqual(['dialogue', ...a.words.map(() => 'mot'), ...a.grammaire.map(() => 'grammaire'), ...Array(5).fill('question')])
  })

  it('saute les mots déjà découverts et ne trace que les caractères du programme', async () => {
    const m = await boot()
    m.introduce('洗澡')
    const steps = m.etapes(m.getState(), ARRET_BY_ID['matin'])
    expect(steps).not.toContain('mot:洗澡')
    for (const a of ARRETS)
      for (const k of m.etapes(m.getState(), a)) {
        const e = m.lireEtape(k)
        expect(e, k).not.toBeNull()
        if (e?.kind === 'question' && e.type === 'trace') expect(m.wordFacets(m.getState(), e.word.id)).toContain('trace')
      }
  })

  it('reprend au même endroit après fermeture de l’app', async () => {
    let m = await boot()
    m.ouvrir('matin')
    m.avancer(1000)
    const { steps } = m.getState().lesson!
    m = await boot(Object.fromEntries(disk))
    expect(m.trajetDuJour(m.getState())!.id).toBe('matin')
    expect(m.ouvrir('matin').steps).toEqual(steps)
    expect(m.getState().lesson!.ms).toBe(1000)
  })

  it('repose à la fin une question ratée, sans la compter deux fois', async () => {
    const m = await boot()
    m.setState((s) => ({ ...s, lesson: { station: 'matin', steps: ['sens:刷', 'ecoute:起'], done: 0, good: 0, asked: 0, learned: [], ms: 0 } }))
    expect(m.avancer(0, false)).toBeNull()
    expect(m.getState().lesson!.steps).toEqual(['ecoute:起', '!sens:刷'])
    m.avancer(0, true)
    const fin = m.avancer(0, true)!
    expect(fin).toMatchObject({ good: 1, asked: 2, reussi: true })
    expect(m.getState().stations['matin']).toMatchObject({ good: 1, total: 2 })
    expect(m.getState().lesson).toBeNull()
    expect(m.stationAujourdhui(m.getState())).toBe(true)
  })

  it('ne repose une question ratée qu’une seule fois', async () => {
    const m = await boot()
    m.setState((s) => ({ ...s, lesson: { station: 'matin', steps: ['trace:刷'], done: 0, good: 0, asked: 0, learned: [], ms: 0 } }))
    expect(m.avancer(0, false)).toBeNull()
    expect(m.avancer(0, false)).toMatchObject({ good: 0, asked: 1, reussi: true })
  })

  it('valide un terminus à 7 sur 10 seulement', async () => {
    for (const [bonnes, reussi] of [
      [6, false],
      [7, true],
    ] as const) {
      const m = await boot()
      const l = m.ouvrir('terminus-6')
      expect(l.steps).toHaveLength(10)
      let fin = null
      for (let i = 0; i < 10; i++) fin = m.avancer(0, i < bonnes)
      expect(fin!.reussi).toBe(reussi)
      expect(m.estFait(m.getState(), 'terminus-6')).toBe(reussi)
    }
  })

  it('garde le meilleur score quand on refait une station', async () => {
    const m = await boot()
    m.setState((s) => ({ ...s, stations: { matin: { at: 1, good: 6, total: 6 } }, lesson: { station: 'matin', steps: ['!sens:刷'], done: 5, good: 2, asked: 6, learned: [], ms: 0 } }))
    m.avancer(0, true)
    expect(m.getState().stations['matin']).toMatchObject({ good: 6, total: 6 })
  })
})

describe('trajet du jour', () => {
  it('parcourt tout le réseau sans jamais proposer une station fermée, en changeant de ligne', async () => {
    const m = await boot()
    let avant = ''
    let n = 0
    for (let a = m.trajetDuJour(m.getState()); a; a = m.trajetDuJour(m.getState())) {
      expect(m.estOuvert(m.getState(), a)).toBe(true)
      const restantes = LIGNES.filter((l) => m.prochain(m.getState(), l)).length
      if (restantes > 1) expect(a.lignes[0]).not.toBe(avant)
      avant = a.lignes[0]
      m.setState((s) => ({ ...s, stations: { ...s.stations, [a.id]: { at: ++n, good: 1, total: 1 } } }))
    }
    expect(n).toBe(STATIONS.length + LIGNES.length)
    expect(ARRETS.every((a) => m.estOuvert(m.getState(), a))).toBe(true)
  })

  it('ouvre une correspondance quand les deux lignes y sont', async () => {
    const m = await boot()
    const corr = ARRET_BY_ID['corr-sante']
    const fait = (ids: string[]) => m.setState((s) => ({ ...s, stations: Object.fromEntries(ids.map((id) => [id, { at: 1, good: 1, total: 1 }])) }))
    fait(['hopital'])
    expect(m.estOuvert(m.getState(), corr)).toBe(false)
    fait(['hopital', 'sport'])
    expect(m.estOuvert(m.getState(), corr)).toBe(true)
  })
})

describe('choix proposés', () => {
  it('propose quatre réponses sans ambiguïté pour chaque mot', async () => {
    const m = await boot()
    for (const a of STATIONS)
      for (const id of a.words) {
        const c = m.choixPour(WORD_BY_ID[id], a)
        expect(c, id).toHaveLength(4)
        expect(c.filter((w) => w.id === id)).toHaveLength(1)
        expect(new Set(c.map(m.sensCourt)).size, id).toBe(4)
      }
    expect(m.proches(WORD_BY_ID['常'], WORD_BY_ID['经常'])).toBe(true)
    expect(m.proches(WORD_BY_ID['街'], WORD_BY_ID['马路'])).toBe(true)
  })
})
