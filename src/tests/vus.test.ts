import { describe, expect, it } from 'vitest'
import { couper, motsPasVus } from '../lib/vus'

describe('mots déjà vus', () => {
  it('à Pékin, après la ligne 1, chaque phrase n’emploie que des mots déjà appris ou ceux de la station', () => {
    const fautes = motsPasVus('pekin').flatMap((st) => st.phrases.filter((p) => p.pasVus.length).map((p) => `${st.id} ${p.zh} → ${p.pasVus.join(' ')}`))
    expect(fautes).toEqual([])
  })

  it('repère un mot pas encore vu, même caché derrière des caractères connus', () => {
    expect(couper('不好意思', new Set(['不好意思']))).toEqual(['不好意思'])
    expect(couper('很有意思', new Set(['很', '有', '不好意思']))).toContain('有意思')
  })
})
