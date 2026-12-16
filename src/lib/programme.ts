// Ce que le programme officiel du HSK 3 demande : quels mots apprendre, quels caractères écrire.
import type { Word } from '../data/hsk3'
import { ARRETS } from '../data/metro'
import { A_ECRIRE_NIVEAU2, A_ECRIRE_NIVEAU3 } from '../data/officiel'

/** Les 250 caractères à savoir écrire à la main pour le HSK 3 (niveaux 2 et 3). */
export const A_ECRIRE = new Set([...A_ECRIRE_NIVEAU2, ...A_ECRIRE_NIVEAU3])

/** Positions des caractères du mot à tracer (seulement ceux du programme d'écriture). */
export function tracePositions(word: Word): number[] {
  return [...word.hanzi].flatMap((c, i) => (A_ECRIRE.has(c) ? [i] : []))
}

const EN_STATION = new Set(ARRETS.filter((a) => a.type === 'station').flatMap((a) => a.words))

/**
 * Mot du programme, appris dans une station : tout le niveau 3 du HSK 3.0, plus les mots des niveaux 1 et 2
 * placés dans une station. Les autres mots des niveaux 1 et 2 sont supposés connus : le test de niveau les vérifie.
 * Les mots hors programme restent dans le Lexique et dans les révisions s'ils ont déjà été appris.
 */
export function inProgram(word: Word): boolean {
  return word.level === '3' || EN_STATION.has(word.id)
}

/** Mot des niveaux 1 et 2 : le HSK 3 le suppose connu. */
export function acquis(word: Word): boolean {
  return word.level === '1' || word.level === '2'
}
