import { beforeEach, describe, expect, it, vi } from 'vitest'
import { GRAMMAIRE } from '../data/grammaire'
import { WORD_BY_ID, WORDS } from '../data/hsk3'
import { ARRET_BY_ID, ARRETS, LIGNES } from '../data/metro'
import { A_LIRE, A_LIRE_NIVEAU12, OFFICIEL_NIVEAU1, OFFICIEL_NIVEAU2 } from '../data/officiel'
import { aPekin, enStation, inProgram } from '../lib/programme'

const STATIONS = ARRETS.filter((a) => a.type === 'station')

describe('contenu du métro', () => {
  it('place chaque mot du programme une seule fois', () => {
    const places = STATIONS.flatMap((a) => a.words)
    expect(places.filter((id) => !WORD_BY_ID[id])).toEqual([])
    expect(places.filter((id, i) => places.indexOf(id) !== i)).toEqual([])
    expect([...places].sort()).toEqual(WORDS.filter(enStation).map((w) => w.id).sort())
    expect(WORDS.filter(inProgram).filter((w) => !places.includes(w.id))).toEqual([])
    // Tout le niveau 3, et seulement des mots des niveaux 1 à 3
    expect(WORDS.filter((w) => w.level === '3' && !places.includes(w.id)).map((w) => w.id)).toEqual([])
    expect(places.filter((id) => !['1', '2', '3'].includes(WORD_BY_ID[id].level))).toEqual([])
  })

  it('apprend à Pékin tous les autres mots des niveaux 1 et 2, et seulement eux', () => {
    const pekin = STATIONS.filter((a) => a.ville === 'pekin').flatMap((a) => a.words)
    expect(pekin.filter((id) => !['1', '2'].includes(WORD_BY_ID[id].level))).toEqual([])
    expect(WORDS.filter((w) => (w.level === '1' || w.level === '2') && !inProgram(w) && !aPekin(w)).map((w) => w.id)).toEqual([])
    // Les 500 mots officiels des niveaux 1 et 2 sont tous dans une station : 40 à Chengdu, les autres à Pékin.
    // Quelques-uns ont un autre identifiant dans l'app, ou une seule fiche pour deux sens.
    expect(OFFICIEL_NIVEAU1.length + OFFICIEL_NIVEAU2.length).toBe(500)
    const autreId: Record<string, string> = { 还: '还1', 长: '长1', 只: '只1', 花1: '花', 花2: '花', 站1: '站', 过去1: '过去' }
    const places = new Set(STATIONS.flatMap((a) => a.words))
    expect([...OFFICIEL_NIVEAU1, ...OFFICIEL_NIVEAU2].map((o) => autreId[o.mot] ?? o.mot).filter((id) => !places.has(id))).toEqual([])
  })

  it('place chaque point de grammaire une seule fois, au plus un par station (deux parfois à Pékin)', () => {
    expect(STATIONS.flatMap((a) => a.grammaire).sort((a, b) => a - b)).toEqual(GRAMMAIRE.map((p) => p.n).sort((a, b) => a - b))
    expect(STATIONS.filter((a) => a.grammaire.length > (a.ville === 'pekin' ? 2 : 1)).map((a) => a.id)).toEqual([])
    // Chaque ville apprend sa grammaire : niveaux 1 et 2 à Pékin (numéros 1001 et plus), niveau 3 à Chengdu
    expect(STATIONS.filter((a) => a.grammaire.some((n) => n > 1000 !== (a.ville === 'pekin'))).map((a) => a.id)).toEqual([])
  })

  it('donne à chaque station trois ou quatre mots et un dialogue de quatre répliques traduites qui les contient tous', () => {
    for (const a of STATIONS) {
      expect(a.words.length, a.id).toBeGreaterThanOrEqual(3)
      expect(a.words.length, a.id).toBeLessThanOrEqual(4)
      expect(a.dialogue, a.id).toHaveLength(4)
      for (const r of a.dialogue) {
        expect(r.zh, a.id).toMatch(/^[\p{Script=Han}，。！？：、]+[。！？]$/u)
        expect(r.fr, a.id).toMatch(/[.!?]$/)
        expect(r.fr, a.id).not.toMatch(/—|–/)
      }
      const texte = a.dialogue.map((r) => r.zh).join('')
      // Un mot séparable peut être coupé : 洗个澡 pour 洗澡
      for (const id of a.words) expect(texte, `${a.id} ${id}`).toMatch(new RegExp([...WORD_BY_ID[id].hanzi].join('.?')))
    }
  })

  it('met un trou de grammaire et une phrase à remettre dans l’ordre dans chaque dialogue', () => {
    for (const a of STATIONS) {
      const trous = a.dialogue.filter((r) => r.trou)
      expect(trous, a.id).toHaveLength(a.grammaire.length)
      for (const { trou } of trous) expect(new Set(trou!.choix).size, a.id).toBe(3)
      const blocs = a.dialogue.filter((r) => r.blocs)
      expect(blocs, a.id).toHaveLength(1)
      expect(blocs[0].blocs!.length, a.id).toBeGreaterThanOrEqual(3)
      expect(blocs[0].blocs!.length, a.id).toBeLessThanOrEqual(6)
      expect(blocs[0].trou, a.id).toBeUndefined()
    }
  })

  it('n’utilise dans les dialogues que des caractères des niveaux 1 à 3', () => {
    const lisible = new Set([...A_LIRE, '王', '李'])
    const hors = STATIONS.flatMap((a) => a.dialogue.flatMap((r) => [...r.zh].filter((c) => /\p{Script=Han}/u.test(c) && !lisible.has(c)).map((c) => `${a.id} ${c}`)))
    expect(hors).toEqual([])
  })

  it('n’utilise à Pékin que des caractères des niveaux 1 et 2, plus ceux des mots de la station', () => {
    const hors = STATIONS.filter((a) => a.ville === 'pekin').flatMap((a) => {
      const lisible = new Set([...A_LIRE_NIVEAU12, ...a.words.flatMap((id) => [...WORD_BY_ID[id].hanzi])])
      return a.dialogue.flatMap((r) => [...r.zh].filter((c) => /\p{Script=Han}/u.test(c) && !lisible.has(c)).map((c) => `${a.id} ${c}`))
    })
    expect(hors).toEqual([])
  })

  it('donne aux mots de Pékin des exemples en caractères des niveaux 1 et 2, plus ceux du mot', () => {
    const hors = STATIONS.filter((a) => a.ville === 'pekin').flatMap((a) =>
      a.words.flatMap((id) => {
        const w = WORD_BY_ID[id]
        const lisible = new Set([...A_LIRE_NIVEAU12, ...w.hanzi])
        return [...w.ex].filter((c) => /\p{Script=Han}/u.test(c) && !lisible.has(c)).map((c) => `${id} ${c}`)
      }),
    )
    expect(hors).toEqual([])
  })

  it('garde des identifiants uniques et simples', () => {
    expect(new Set(ARRETS.map((a) => a.id)).size).toBe(ARRETS.length)
    expect(ARRETS.filter((a) => !/^[a-z0-9-]+$/.test(a.id))).toEqual([])
    // Pékin : « pk- » devant chaque station, pour ne jamais croiser un identifiant de Chengdu
    expect(STATIONS.filter((a) => a.id.startsWith('pk-') !== (a.ville === 'pekin')).map((a) => a.id)).toEqual([])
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
  it('suit l’ordre : aperçu, scène, mots, caractères à écrire, grammaire, questions, tracés, phrase à remettre, phrase à dire, scène', async () => {
    const m = await boot()
    const a = ARRET_BY_ID['matin']
    expect(a.words).toEqual(['起来', '洗澡', '刷', '牙'])
    expect(m.etapes(m.getState(), a)).toEqual([
      'apercu',
      'scene',
      'mot:起来',
      'mot:洗澡',
      'mot:刷',
      'mot:牙',
      'ecrire:牙',
      'grammaire:5',
      'ecoute:起来',
      'pinyin:洗澡',
      'retrouver:刷',
      'pinyin:牙',
      'trace:牙',
      'ordre:2',
      `dire:${m.repliqueADire(a)}`,
      'fin',
    ])
    // La réplique à dire contient un mot de la station
    expect(a.words.some((id) => a.dialogue[m.repliqueADire(a)].zh.includes(WORD_BY_ID[id].hanzi))).toBe(true)
  })

  it('fait dire à voix haute, dans chaque station, une réplique courte avec un mot de la station', async () => {
    const m = await boot()
    for (const a of STATIONS) {
      const i = m.repliqueADire(a)
      const zh = a.dialogue[i].zh
      expect(m.etapes(m.getState(), a)).toContain(`dire:${i}`)
      expect([a.id, a.words.some((id) => zh.includes(WORD_BY_ID[id].hanzi))]).toEqual([a.id, true])
      expect(m.lireEtape(`dire:${i}`)).toEqual({ encore: false, kind: 'dire', ligne: i })
    }
  })

  it('fait écrire chaque caractère des 250 présent dans les stations une seule fois', async () => {
    const m = await boot()
    const { A_ECRIRE } = await import('../lib/programme')
    const appris = STATIONS.flatMap((a) => m.caracteresAEcrire(a))
    const presents = new Set(STATIONS.flatMap((a) => a.words.flatMap((id) => [...WORD_BY_ID[id].hanzi].filter((c) => A_ECRIRE.has(c)))))
    expect(appris.length).toBe(new Set(appris).size)
    expect(new Set(appris)).toEqual(presents)
    expect(STATIONS.filter((a) => m.caracteresAEcrire(a).length > 3)).toEqual([])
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

  it('valide une station connue après la vérification rapide, sans toucher aux mots déjà vus', async () => {
    const m = await boot()
    m.introduce('起来')
    const avant = m.getState().cards[m.cardKey('起来', 'read')]
    m.ouvrir('matin')
    m.passer()
    const steps = m.getState().lesson!.steps
    // Une question par mot (sens ou caractères), puis la grammaire
    expect(steps).toHaveLength(5)
    expect(steps.slice(0, 4).map((k) => k.split(':')[1]).sort()).toEqual(['刷', '洗澡', '牙', '起来'])
    expect(steps.slice(0, 4).every((k) => /^\?(sens|retrouver):/.test(k))).toBe(true)
    expect(steps.at(-1)).toBe('?exercice:5')
    for (const k of steps) expect(m.lireEtape(k)?.verif, k).toBe(true)
    let fin = null
    for (let i = 0; i < 5; i++) fin = m.avancer(0, true)
    expect(fin).toMatchObject({ good: 5, asked: 5, reussi: true, connue: true, learned: [] })
    const s = m.getState()
    expect(m.estFait(s, 'matin')).toBe(true)
    expect(s.lesson).toBeNull()
    expect(s.introduced['洗澡']).toBeTruthy()
    expect(s.cards[m.cardKey('洗澡', 'read')].due).toBeGreaterThan(Date.now() + 86_400_000)
    expect(s.cards[m.cardKey('起来', 'read')]).toEqual(avant)
  })

  it('fait la station en entier après une erreur pendant la vérification rapide', async () => {
    const m = await boot()
    m.ouvrir('matin')
    m.passer()
    m.avancer(0, true)
    expect(m.avancer(0, false)).toBeNull()
    const l = m.getState().lesson!
    expect(l.steps.slice(0, 3)).toEqual(['rate', 'scene', 'mot:起来'])
    expect(l.steps).not.toContain('apercu')
    expect(l.steps.some((k) => k.startsWith('?'))).toBe(false)
    expect(l).toMatchObject({ good: 0, asked: 0 })
    expect(m.estFait(m.getState(), 'matin')).toBe(false)
    expect(m.getState().introduced['洗澡']).toBeUndefined()
  })

  it('garde le meilleur score quand on refait une station', async () => {
    const m = await boot()
    m.setState((s) => ({ ...s, stations: { matin: { at: 1, good: 6, total: 6 } }, lesson: { station: 'matin', steps: ['!sens:刷'], done: 5, good: 2, asked: 6, learned: [], ms: 0 } }))
    m.avancer(0, true)
    expect(m.getState().stations['matin']).toMatchObject({ good: 6, total: 6 })
  })
})

describe('trajet du jour', () => {
  it('parcourt tout le réseau sans jamais proposer une station fermée : Pékin ligne après ligne, Chengdu en changeant de ligne', async () => {
    const m = await boot()
    let avant = ''
    let n = 0
    for (let a = m.trajetDuJour(m.getState()); a; a = m.trajetDuJour(m.getState())) {
      expect(m.estOuvert(m.getState(), a)).toBe(true)
      const restantes = LIGNES.filter((l) => l.ville === a.ville && m.prochain(m.getState(), l))
      if (m.ORDRE_FIXE.includes(a.ville)) expect(a.lignes[0]).toBe(restantes[0].id)
      else if (restantes.length > 1) expect(a.lignes[0]).not.toBe(avant)
      avant = a.lignes[0]
      m.setState((s) => ({ ...s, stations: { ...s.stations, [a.id]: { at: ++n, good: 1, total: 1 } } }))
    }
    expect(n).toBe(STATIONS.length + LIGNES.length)
    expect(ARRETS.every((a) => m.estOuvert(m.getState(), a))).toBe(true)
  })

  it('à Pékin, ouvre une ligne quand la précédente est finie', async () => {
    const m = await boot()
    const [p1, p2] = LIGNES.filter((l) => l.ville === 'pekin')
    const premiere = ARRET_BY_ID[p2.arrets[0]]
    expect(m.estOuvert(m.getState(), premiere)).toBe(false)
    expect(m.ligneAvant(m.getState(), p2)?.id).toBe(p1.id)
    m.setState((s) => ({ ...s, stations: Object.fromEntries(p1.arrets.map((id) => [id, { at: 1, good: 1, total: 1 }])) }))
    expect(m.ligneAvant(m.getState(), p2)).toBeNull()
    expect(m.estOuvert(m.getState(), premiere)).toBe(true)
  })

  it('ouvre une correspondance quand les deux lignes y sont', async () => {
    const m = await boot()
    const corr = ARRET_BY_ID['corr-sante']
    const fait = (ids: string[]) => m.setState((s) => ({ ...s, stations: Object.fromEntries(ids.map((id) => [id, { at: 1, good: 1, total: 1 }])) }))
    fait(['hopital-2'])
    expect(m.estOuvert(m.getState(), corr)).toBe(false)
    fait(['hopital-2', 'sport-2'])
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

describe('dessins du plan', () => {
  it('ne donne un dessin qu’à des stations qui existent, et pas à deux stations qui se suivent', async () => {
    const { DESSIN_STATION } = await import('../components/Dessins')
    for (const id of Object.keys(DESSIN_STATION)) expect(ARRET_BY_ID[id]?.type, id).toBe('station')
    for (const l of LIGNES)
      l.arrets.forEach((id, i) => {
        const suivant = l.arrets[i + 1]
        if (DESSIN_STATION[id] && suivant) expect(DESSIN_STATION[suivant], `${id} puis ${suivant}`).not.toBe(DESSIN_STATION[id])
      })
  })
})
