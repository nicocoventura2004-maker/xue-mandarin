import { describe, expect, it } from 'vitest'
import { judgePhrase } from '../lib/speech'

describe('oral : réplique dite à voix haute', () => {
  const statut = (entendu: string[]) => judgePhrase(entendu, '我是小明。').status
  it('accepte la phrase, même écrite avec un caractère homophone', () => {
    expect(statut(['我是小明'])).toBe('correct')
    expect(statut(['我是小名'])).toBe('correct')
    expect(statut(['我是小明。'])).toBe('correct')
  })
  it('dit « presque » quand un ton ou une syllabe manque', () => {
    expect(statut(['我四小明'])).toBe('tone')
    expect(statut(['是小明'])).toBe('tone')
  })
  it('refuse une autre phrase, et repère le silence', () => {
    expect(statut(['今天天气'])).toBe('wrong')
    expect(statut([])).toBe('silence')
  })
  it('garde la meilleure des transcriptions proposées', () => {
    expect(judgePhrase(['今天', '我是小明'], '我是小明。')).toMatchObject({ status: 'correct', heard: '我是小明' })
  })
})
