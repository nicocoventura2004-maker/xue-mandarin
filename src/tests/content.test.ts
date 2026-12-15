import { describe, expect, it } from 'vitest'
import { LEGACY_IDS } from '../data/legacy-ids'
import { LESSONS, STATUSES, WORD_BY_ID, WORDS } from '../data/hsk3'
import { OFFICIEL_NIVEAU3 } from '../data/officiel'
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

  it('indique un niveau, des sources et un statut valides', () => {
    const bad = WORDS.filter(
      (w) =>
        !/^(|[1-6]|7-9)$/.test(w.level) ||
        !w.sources.length ||
        w.sources.some((x) => !/^(cfdict|ia|tatoeba:\d+)$/.test(x)) ||
        !STATUSES.includes(w.status),
    )
    expect(bad.map((w) => `${w.id} ${w.level}|${w.sources}|${w.status}`)).toEqual([])
  })

  it('a fait relire chaque fiche', () => {
    expect(WORDS.filter((w) => w.status === 'à relire').map((w) => w.id)).toEqual([])
  })

  it('marque « sourcé » seulement ce qui vient de sources écrites', () => {
    const bad = WORDS.filter((w) => w.status === 'sourcé' && w.sources.includes('ia'))
    expect(bad.map((w) => w.id)).toEqual([])
  })
})

describe('programme officiel HSK 3', () => {
  const toneless = (s: string) => stripTones(s.normalize('NFC')).replace(/[\s'’-]/g, '').toLowerCase()

  it('contient les 500 mots du niveau 3', () => {
    expect(OFFICIEL_NIVEAU3).toHaveLength(500)
    const missing = OFFICIEL_NIVEAU3.filter(
      (o) => {
        // 聊天儿 (officiel) = 聊天 (app) : même mot, avec ou sans le 儿 de Pékin
        const mot = o.mot.replace(/\d+$/, '')
        const forms = [[mot, toneless(o.pinyin)], [mot.replace(/儿$/, ''), toneless(o.pinyin).replace(/r$/, '')]]
        return !WORDS.some((w) => w.level === '3' && forms.some(([h, p]) => w.hanzi === h && toneless(w.syl.join('')) === p))
      },
    )
    expect(missing.map((o) => `${o.mot} ${o.pinyin}`)).toEqual([])
  })

  it('ne marque niveau 3 que des mots du programme', () => {
    const extra = WORDS.filter(
      (w) => w.level === '3' && !OFFICIEL_NIVEAU3.some((o) => [w.hanzi, w.hanzi + '儿'].includes(o.mot.replace(/\d+$/, ''))),
    )
    expect(extra.map((w) => w.id)).toEqual([])
  })
})
