// Ce que le programme officiel du HSK 3 demande : quels mots apprendre, quels caractères écrire.
import type { Word } from '../data/hsk3'
import { ARRETS, type VilleId } from '../data/metro'
import { A_ECRIRE_NIVEAU2, A_ECRIRE_NIVEAU3 } from '../data/officiel'

/** Les 250 caractères à savoir écrire à la main pour le HSK 3 (niveaux 2 et 3). */
export const A_ECRIRE = new Set([...A_ECRIRE_NIVEAU2, ...A_ECRIRE_NIVEAU3])

/** Positions des caractères du mot à tracer (seulement ceux du programme d'écriture). */
export function tracePositions(word: Word): number[] {
  return [...word.hanzi].flatMap((c, i) => (A_ECRIRE.has(c) ? [i] : []))
}

/** Ville où chaque mot s'apprend dans une station. */
const VILLE_DU_MOT: Record<string, VilleId> = Object.fromEntries(
  ARRETS.filter((a) => a.type === 'station').flatMap((a) => a.words.map((id) => [id, a.ville])),
)
export const villeDuMot = (id: string): VilleId | undefined => VILLE_DU_MOT[id]

/**
 * Mot du programme du HSK 3, appris dans une station de Chengdu : tout le niveau 3 du HSK 3.0, plus 40 mots des
 * niveaux 1 et 2. Les autres mots des niveaux 1 et 2 s'apprennent à Pékin (voir enStation).
 * Les mots hors programme restent dans le Lexique et dans les révisions s'ils ont déjà été appris.
 */
export function inProgram(word: Word): boolean {
  return word.level === '3' || VILLE_DU_MOT[word.id] === 'chengdu'
}

/** Mot appris dans une station, à Pékin ou à Chengdu : ce que compte l'accueil. */
export function enStation(word: Word): boolean {
  return word.id in VILLE_DU_MOT
}

/** Mot appris dans une station de Pékin : les mots des niveaux 1 et 2. */
export function aPekin(word: Word): boolean {
  return VILLE_DU_MOT[word.id] === 'pekin'
}

/** Mot des niveaux 1 et 2 : le HSK 3 le suppose connu. */
export function acquis(word: Word): boolean {
  return word.level === '1' || word.level === '2'
}
