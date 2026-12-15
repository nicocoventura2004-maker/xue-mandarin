import { describe, expect, it } from 'vitest'
import { LEGACY_IDS } from '../data/legacy-ids'
import { LESSONS, WORD_BY_ID, WORDS } from '../data/hsk3'
import { stripTones } from '../lib/pinyin'

describe('contenu', () => {
  it('a des identifiants uniques', () => {
    const ids = WORDS.map((w) => w.id)
    expect(ids.filter((id, i) => ids.indexOf(id) !== i)).toEqual([])
  })

  it('remplit tous les champs de chaque mot', () => {
    const incomplete = WORDS.filter((w) => !w.hanzi || !w.fr || !w.ex || !w.exFr)
    expect(incomplete.map((w) => w.id)).toEqual([])
  })

  it('n’a que des caractères chinois dans les mots', () => {
    expect(WORDS.filter((w) => !/^\p{Script=Han}+$/u.test(w.hanzi)).map((w) => w.id)).toEqual([])
  })

  it('a une syllabe pinyin valide par caractère', () => {
    const bad = WORDS.filter(
      (w) => w.syl.length !== [...w.hanzi].length || w.syl.some((s) => !/^[a-zü]+$/.test(stripTones(s).toLowerCase())),
    )
    expect(bad.map((w) => `${w.id} ${w.syl.join(' ')}`)).toEqual([])
  })

  it('emploie chaque mot dans sa phrase d’exemple', () => {
    // Mots séparables (帮忙 → 帮我一个忙) : chaque caractère doit au moins apparaître
    const bad = WORDS.filter((w) => ![...w.hanzi].every((c) => w.ex.includes(c)))
    expect(bad.map((w) => `${w.id} : ${w.ex}`)).toEqual([])
  })

  it('range chaque mot dans une seule leçon', () => {
    expect(LESSONS.flatMap((l) => l.wordIds)).toEqual(WORDS.map((w) => w.id))
  })

  it('garde tous les mots déjà publiés', () => {
    const old = Object.values(LEGACY_IDS)
    expect(old).toHaveLength(301)
    expect(old.filter((id) => !WORD_BY_ID[id])).toEqual([])
  })
})
