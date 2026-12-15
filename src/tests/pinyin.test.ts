import { describe, expect, it } from 'vitest'
import { applyTone, checkPinyin, joinSyllables, toneOf } from '../lib/pinyin'

describe('pinyin', () => {
  it('reconnaît les tons', () => {
    expect(['mā', 'má', 'mǎ', 'mà', 'ma', 'lǜ'].map(toneOf)).toEqual([1, 2, 3, 4, 5, 4])
  })

  it('place le ton sur la bonne voyelle', () => {
    expect([applyTone('hao', 3), applyTone('gou', 3), applyTone('jiu', 4), applyTone('gui', 4), applyTone('lü', 4)]).toEqual([
      'hǎo',
      'gǒu',
      'jiù',
      'guì',
      'lǜ',
    ])
  })

  it('sépare les syllabes ambiguës par une apostrophe', () => {
    expect(joinSyllables(['nǚ', 'ér'])).toBe("nǚ'ér")
  })

  it('distingue bon, mauvais ton, ton neutre et mauvaise syllabe', () => {
    expect(checkPinyin('lín jū', ['lín', 'jū'], '邻居').status).toBe('correct')
    expect(checkPinyin('línjú', ['lín', 'jū'], '邻居')).toEqual({ status: 'tone', perSyl: [true, false] })
    expect(checkPinyin('nǎinǎi', ['nǎi', 'nai'], '奶奶').status).toBe('neutral')
    expect(checkPinyin('lín gū', ['lín', 'jū'], '邻居').status).toBe('wrong')
  })

  it('accepte la forme de dictionnaire de 一', () => {
    expect(checkPinyin('yīdìng', ['yí', 'dìng'], '一定').status).toBe('correct')
  })
})
