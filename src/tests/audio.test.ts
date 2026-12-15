import { readdirSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { fichierAudio, PHRASE_ESSAI, sonsAudio, VOIX, VOIX_2, voixReplique } from '../lib/audio'
import { ARRETS } from '../data/metro'

const sons = sonsAudio()
const voulus = sons.map((s) => fichierAudio(s.texte, s.voix))
const fichiers = new Set(readdirSync('public/audio').filter((f) => f.endsWith('.mp3')))

describe('sons enregistrés', () => {
  it('deux sons n’ont jamais le même fichier', () => {
    expect(new Set(voulus).size).toBe(sons.length)
  })

  it('le nom dépend de la voix et du texte, pas des espaces autour', () => {
    expect(fichierAudio(' 你好 ')).toBe(fichierAudio('你好', VOIX))
    expect(fichierAudio('你好')).not.toBe(fichierAudio('您好'))
    expect(fichierAudio('你好', VOIX)).not.toBe(fichierAudio('你好', VOIX_2))
    expect(sons).toContainEqual({ texte: PHRASE_ESSAI, voix: VOIX })
  })

  it('dans un dialogue, les deux répliques ont chacune leur voix', () => {
    const [a, b] = ARRETS[0].dialogue
    expect(sons).toContainEqual({ texte: a.zh, voix: voixReplique(0) })
    expect(sons).toContainEqual({ texte: b.zh, voix: voixReplique(1) })
    expect(voixReplique(0)).not.toBe(voixReplique(1))
  })

  it('chaque texte lu a son son (sinon : npm run voix)', () => {
    const manquants = sons.filter((s, i) => !fichiers.has(voulus[i])).map((s) => s.texte)
    expect(manquants.slice(0, 10), `${manquants.length} sons manquants`).toEqual([])
  })

  it('aucun son inutile dans public/audio (sinon : npm run voix)', () => {
    const v = new Set(voulus)
    expect([...fichiers].filter((f) => !v.has(f))).toEqual([])
  })
})
