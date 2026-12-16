// Règle « mots déjà vus » : dans une ville à ordre fixe, chaque phrase d'une station (répliques,
// exemples de grammaire, exercice, chinois des fiches de grammaire, exemples des mots) n'emploie que des mots des stations d'avant
// et de la station elle-même. Seule la première station de Pékin en est exemptée. À Chengdu, les mots des
// niveaux 1 et 2 sont supposés connus.
import { POINT_BY_N } from '../data/grammaire'
import { WORD_BY_ID, WORDS } from '../data/hsk3'
import { ARRET_BY_ID, LIGNES, type VilleId } from '../data/metro'

/** Noms propres des dialogues : ils ne s'apprennent pas comme des mots. */
export const NOMS = ['小红', '小明', '小王', '小李', '小高', '老王', '老李', '老张', '高老师', '王老师', '李老师', '张老师', '北京', '成都', '上海', '春节']
/** Stations où tout est permis : la toute première, quand on ne connaît encore rien. */
export const STATIONS_LIBRES = ['pk-bonjour']

const dico = new Set([...WORDS.map((w) => w.hanzi), ...NOMS])
const LONGUEUR = Math.max(...[...dico].map((d) => d.length))

/**
 * Coupe une phrase en mots du lexique. Parmi les découpages possibles, garde celui qui a le moins de mots
 * pas encore vus (puis le moins de morceaux) : 有时间 se lit 有 + 时间 si 有时 n'est pas encore appris.
 * Un caractère hors du lexique reste seul.
 */
export function couper(zh: string, vus?: Set<string>, seuls?: Set<string>): string[] {
  const han = [...zh].filter((c) => /\p{Script=Han}/u.test(c))
  const n = han.length
  // Un mot pas vu coûte cher ; un caractère seul hors du lexique (杯 dans 一杯) aussi, pour qu'un mot du
  // lexique pas encore vu ne se cache pas derrière ses caractères (有意思 après 不好意思, 天气 après 不客气).
  // Sauf s'il a été appris seul, par un titre de grammaire (没 dans « 不, 没 et 不要 ») : 没有 se lit alors 没 + 有
  const cout = (m: string) => (!vus ? 0 : !vus.has(m) || (m.length === 1 && !dico.has(m) && !seuls?.has(m)) ? 100 : 0) + 1
  const best: { c: number; prev: number }[] = [{ c: 0, prev: -1 }]
  for (let j = 1; j <= n; j++) {
    best[j] = { c: Infinity, prev: -1 }
    for (let i = Math.max(0, j - LONGUEUR); i < j; i++) {
      const m = han.slice(i, j).join('')
      if (j - i > 1 && !dico.has(m)) continue
      const c = best[i].c + cout(m)
      if (c < best[j].c) best[j] = { c, prev: i }
    }
  }
  const mots: string[] = []
  for (let j = n; j > 0; j = best[j].prev) mots.unshift(han.slice(best[j].prev, j).join(''))
  return mots
}

/** Les morceaux de chinois d'un texte en français. */
const hanDe = (texte: string) => texte.replace(/\{[^}]*\}/g, '').match(/\p{Script=Han}+/gu) ?? []

type Phrase = { quoi: string; zh: string; pasVus: string[] }
export type Bilan = { id: string; ligne: string; mots: string[]; phrases: Phrase[]; vus: Set<string> }

/** Pour chaque station de la ville, dans l'ordre des lignes : les phrases et leurs mots pas encore vus. */
export function motsPasVus(ville: VilleId): Bilan[] {
  const vus = new Set(NOMS)
  // Caractères hors du lexique appris seuls, par un titre de grammaire
  const seuls = new Set<string>()
  // À Chengdu, les niveaux 1 et 2 sont supposés connus
  if (ville === 'chengdu')
    for (const w of WORDS)
      if (w.level === '1' || w.level === '2') {
        vus.add(w.hanzi)
        for (const c of w.hanzi) if (!dico.has(c)) vus.add(c)
      }
  const bilans: Bilan[] = []
  for (const l of LIGNES.filter((x) => x.ville === ville))
    for (const id of l.arrets) {
      const a = ARRET_BY_ID[id]
      if (a.type !== 'station') continue
      // Un point de grammaire présente ses propres petits mots : ceux de son titre (« 常 et 经常 », pas une phrase) et la bonne
      // réponse de son exercice si elle est courte (别, 最)
      const cles = a.grammaire.flatMap((n) => {
        const p = POINT_BY_N[n]
        return [...(p.titre.match(/\p{Script=Han}+/gu) ?? []).filter((x) => x.length <= 2), ...(p.exercice.choix[0].length <= 2 ? [p.exercice.choix[0]] : [])].flatMap((x) => couper(x))
      })
      const mots = [...a.words.map((w) => WORD_BY_ID[w].hanzi), ...cles]
      // 儿 après un mot (早点儿, 一会儿) : l'erhua, pas un mot nouveau
      const ok = new Set([...vus, ...mots, ...mots.flatMap((m) => [...m].filter((c) => !dico.has(c))), '儿'])
      const libre = STATIONS_LIBRES.includes(id)
      const phrases = [
        ...a.dialogue.map((r) => ['réplique', r.zh]),
        ...a.grammaire.flatMap((n) => [...POINT_BY_N[n].exemples.map((e) => ['grammaire', e.zh]), ['exercice', POINT_BY_N[n].exercice.phrase.replace('＿', POINT_BY_N[n].exercice.choix[0])]]),
        ...a.words.map((w) => ['ex ' + WORD_BY_ID[w].hanzi, WORD_BY_ID[w].ex]),
        // Le chinois des fiches de grammaire aussi : titre et explication (sans le pinyin entre accolades)
        ...a.grammaire.flatMap((n) => hanDe(POINT_BY_N[n].titre + ' ' + POINT_BY_N[n].explication).map((zh) => ['explication ' + n, zh])),
      ].map(([quoi, zh]) => ({ quoi, zh, pasVus: libre ? [] : [...new Set(couper(zh, ok, seuls).filter((m) => !ok.has(m)))] }))
      bilans.push({ id, ligne: l.id, mots: a.words.map((w) => WORD_BY_ID[w].hanzi), phrases, vus: ok })
      for (const m of cles) if (m.length === 1 && !dico.has(m)) seuls.add(m)
      for (const m of mots) {
        vus.add(m)
        // Un caractère qui n'est pas un mot à lui seul est connu avec le mot appris : 杯 avec 杯子
        for (const c of m) if (!dico.has(c)) vus.add(c)
      }
    }
  return bilans
}
