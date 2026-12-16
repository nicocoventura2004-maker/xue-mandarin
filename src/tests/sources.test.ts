import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { csvSources, lignesSources } from '../lib/sources'

describe('tableau des sources', () => {
  it('est à jour (sinon : npm run sources)', () => {
    expect(readFileSync('sources.csv', 'utf8')).toBe(csvSources())
  })
  it('donne une source et un statut à chaque ligne, sans « à relire »', () => {
    for (const l of lignesSources()) {
      expect(l[2], l.join(' | ')).toBeTruthy()
      expect(l[5], l.join(' | ')).toBeTruthy()
      expect(['sourcé', 'relu', 'douteux']).toContain(l[6])
    }
  })
})
