// Ce que le programme officiel du HSK 3 demande : quels mots apprendre, quels caractères écrire.
import type { Word } from '../data/hsk3'
import { A_ECRIRE_NIVEAU2, A_ECRIRE_NIVEAU3 } from '../data/officiel'

/** Les 250 caractères à savoir écrire à la main pour le HSK 3 (niveaux 2 et 3). */
export const A_ECRIRE = new Set([...A_ECRIRE_NIVEAU2, ...A_ECRIRE_NIVEAU3])

/** Positions des caractères du mot à tracer (seulement ceux du programme d'écriture). */
export function tracePositions(word: Word): number[] {
  return [...word.hanzi].flatMap((c, i) => (A_ECRIRE.has(c) ? [i] : []))
}

/**
 * Mot du programme : niveaux 1 à 3 du HSK 3.0 (les niveaux 1 et 2 sont acquis au HSK 3).
 * Les autres restent dans le Lexique et dans les révisions s'ils ont déjà été appris,
 * mais ne sont plus proposés comme mots nouveaux.
 */
export function inProgram(word: Word): boolean {
  return word.level === '1' || word.level === '2' || word.level === '3'
}
