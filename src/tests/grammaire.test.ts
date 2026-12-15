import { describe, expect, it } from 'vitest'
import { GRAMMAIRE, TROU } from '../data/grammaire'
import { GRAMMAIRE_NIVEAU3 } from '../data/officiel'
import { STATUSES, WORDS } from '../data/hsk3'

const CHINOIS = /[一-鿿]/

describe('grammaire', () => {
  it('couvre les 96 points du programme, une fois chacun', () => {
    expect(GRAMMAIRE.map((p) => p.n).sort((a, b) => a - b)).toEqual(GRAMMAIRE_NIVEAU3.map((p) => p.n))
    expect(GRAMMAIRE_NIVEAU3).toHaveLength(96)
  })

  it('donne un titre, une explication et deux exemples traduits', () => {
    for (const p of GRAMMAIRE) {
      expect(p.titre && p.explication, `point ${p.n}`).toBeTruthy()
      expect(p.exemples, `point ${p.n}`).toHaveLength(2)
      for (const e of p.exemples) {
        expect(CHINOIS.test(e.zh) && e.fr.length > 0, `point ${p.n} : ${e.zh}`).toBe(true)
        expect(/[。！？”]$/.test(e.zh), `ponctuation finale, point ${p.n}`).toBe(true)
      }
    }
  })

  it('a des exercices avec un seul trou et des choix distincts', () => {
    for (const p of GRAMMAIRE) {
      const { phrase, choix, fr } = p.exercice
      expect(phrase.split(TROU).length - 1, `point ${p.n}`).toBe(1)
      expect(choix.length, `point ${p.n}`).toBeGreaterThanOrEqual(3)
      expect(new Set(choix).size, `point ${p.n}`).toBe(choix.length)
      expect(fr.length, `point ${p.n}`).toBeGreaterThan(0)
    }
  })

  it('indique des sources et un statut valides', () => {
    for (const p of GRAMMAIRE) {
      expect(STATUSES).toContain(p.status)
      expect(p.sources.length).toBeGreaterThan(0)
    }
    expect(GRAMMAIRE.filter((p) => p.status === 'à relire').map((p) => p.n)).toEqual([])
  })
})

describe('textes français', () => {
  it('n’utilisent jamais de tiret cadratin', () => {
    const textes = [
      ...WORDS.flatMap((w) => [w.fr, w.exFr]),
      ...GRAMMAIRE.flatMap((p) => [p.titre, p.explication, p.exercice.fr, ...p.exemples.map((e) => e.fr)]),
    ]
    expect(textes.filter((t) => t.includes('—'))).toEqual([])
  })
})
