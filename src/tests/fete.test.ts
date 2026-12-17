import { describe, expect, it } from 'vitest'
import { choisirFete } from '../lib/fete'
import { calculerSon, enWav } from '../lib/sons'

describe('fête de fin', () => {
  it('jamais deux fois la même danse de suite', () => {
    let avant = choisirFete()
    for (let i = 0; i < 50; i++) {
      const f = choisirFete()
      expect(f).not.toBe(avant)
      avant = f
    }
  })

  it('sons propres : pas de valeur cassée, volume raisonnable, toujours le même', () => {
    for (const q of ['fin', 'serie', 'palier'] as const) {
      const [g, d] = calculerSon(q)
      expect(g.length).toBe(d.length)
      expect(g.length / 44100).toBeLessThan(4.5)
      let crete = 0, casses = 0
      for (let i = 0; i < g.length; i++) {
        if (!Number.isFinite(g[i]) || !Number.isFinite(d[i])) casses++
        crete = Math.max(crete, Math.abs(g[i]), Math.abs(d[i]))
      }
      expect(casses).toBe(0)
      expect(crete).toBeGreaterThan(0.3)
      expect(crete).toBeLessThanOrEqual(0.43)
      // fondu final : la dernière valeur est silencieuse
      expect(Math.abs(g[g.length - 1])).toBeLessThan(0.001)
      expect(calculerSon(q)[0][5000]).toBe(g[5000])
      expect(enWav([g, d]).byteLength).toBe(44 + g.length * 4)
    }
  })
})
