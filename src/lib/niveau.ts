// Test de niveau : ce qu'elle sait déjà des niveaux 1 et 2 du HSK 3.0, que le HSK 3 suppose connus.
// Les mots ratés vont dans les révisions, 5 par jour, sans station. Les mots présumés connus sont
// vérifiés discrètement, 5 par jour, dans les révisions.
import { WORD_BY_ID, WORDS, type Word } from '../data/hsk3'
import { ARRETS } from '../data/metro'
import { melange, proches, sensCourt } from './metro'
import { A_ECRIRE, inProgram, tracePositions } from './programme'
import { introduce } from './srs'
import { dayKey, getState, setState, type AppState, type Niveau } from './store'

export type NiveauHSK = '1' | '2'
export const NIVEAUX: NiveauHSK[] = ['1', '2']

/** Mots posés par niveau, et seuils sur 20 : à partir de 18, le reste du niveau est présumé connu ; de 12 à 17, elle trie. */
export const MOTS_PAR_NIVEAU = 20
export const SEUIL_CONNU = 18
export const SEUIL_TRI = 12
/** Mots à tracer de mémoire, et seuil au-delà duquel les autres caractères sont présumés sus. */
export const MOTS_ECRITURE = 8
export const SEUIL_ECRITURE = 6
/** Mots à apprendre ajoutés aux révisions chaque jour, et mots présumés connus vérifiés chaque jour. */
export const AJOUTS_PAR_JOUR = 5
export const VERIFS_PAR_JOUR = 5

/** Mots d'un niveau que le test peut poser : hors stations (elles les apprennent déjà), pas encore découverts. */
export function candidats(s: AppState, niveau: NiveauHSK): Word[] {
  return WORDS.filter((w) => w.level === niveau && !inProgram(w) && !s.introduced[w.id])
}

/** Caractères à écrire qu'aucune station ne fait tracer. */
const EN_STATION = new Set(ARRETS.filter((a) => a.type === 'station').flatMap((a) => a.words.flatMap((id) => [...WORD_BY_ID[id].hanzi])))
export const ECRITURE_HORS_STATION = [...A_ECRIRE].filter((c) => !EN_STATION.has(c))

/** Mots des niveaux 1 et 2 qui font tracer un de ces caractères (les mots d'un caractère d'abord). */
export function motsEcriture(s: AppState): Word[] {
  const vus = new Set<string>()
  const out: Word[] = []
  const mots = [...NIVEAUX.flatMap((n) => candidats(s, n))].sort((a, b) => [...a.hanzi].length - [...b.hanzi].length)
  for (const w of mots) {
    const nouveaux = tracePositions(w)
      .map((i) => [...w.hanzi][i])
      .filter((c) => ECRITURE_HORS_STATION.includes(c) && !vus.has(c))
    if (!nouveaux.length) continue
    nouveaux.forEach((c) => vus.add(c))
    out.push(w)
  }
  return out
}

export type Question = { word: Word; choix: Word[] }

/** Les questions du test : 20 mots du niveau 1, puis 20 du niveau 2, chacun avec trois autres sens du même niveau. */
export function tirerTest(s: AppState): { questions: Question[]; ecriture: Word[] } {
  const questions = NIVEAUX.flatMap((n) => {
    const pool = candidats(s, n)
    const tous = WORDS.filter((w) => w.level === n)
    return melange(pool)
      .slice(0, MOTS_PAR_NIVEAU)
      .map((word) => {
        const choix = [word]
        for (const w of melange(tous)) {
          if (choix.length === 4) break
          if (!choix.some((x) => x.id === w.id || proches(x, w) || sensCourt(x) === sensCourt(w))) choix.push(w)
        }
        return { word, choix: melange(choix) }
      })
  })
  return { questions, ecriture: melange(motsEcriture(s)).slice(0, MOTS_ECRITURE) }
}

/** Score d'un niveau, sur le nombre de mots posés. */
export function score(reponses: Record<string, boolean>, niveau: NiveauHSK): { ok: number; total: number } {
  const ids = Object.keys(reponses).filter((id) => WORD_BY_ID[id]?.level === niveau)
  return { ok: ids.filter((id) => reponses[id]).length, total: ids.length }
}

/** Ce que fait l'app d'un score (ramené sur 20) : tout présumé connu, trier, ou tout à apprendre. */
export function suite(ok: number, total = MOTS_PAR_NIVEAU): 'connu' | 'tri' | 'apprendre' {
  const sur20 = total ? (ok * MOTS_PAR_NIVEAU) / total : MOTS_PAR_NIVEAU
  return sur20 >= SEUIL_CONNU ? 'connu' : sur20 >= SEUIL_TRI ? 'tri' : 'apprendre'
}

/** Mots d'un niveau à trier (ou à classer) : ceux qui n'ont pas été posés. */
export function restants(s: AppState, niveau: NiveauHSK, reponses: Record<string, boolean>): Word[] {
  return candidats(s, niveau).filter((w) => !(w.id in reponses))
}

export type Resultat = {
  /** mot posé -> bien répondu */
  mots: Record<string, boolean>
  /** niveau trié -> mots qu'elle a marqués « à apprendre » */
  tri: Partial<Record<NiveauHSK, string[]>>
  /** mot tracé -> bien tracé */
  ecriture: Record<string, boolean>
}

/** Range chaque mot des niveaux 1 et 2 : présumé connu, ou à apprendre. Les mots ratés passent en premier. */
export function classer(s: AppState, r: Resultat): Niveau {
  const rates: string[] = []
  const aApprendre: string[] = []
  const connus: string[] = []
  for (const n of NIVEAUX) {
    for (const w of candidats(s, n)) {
      if (w.id in r.mots) (r.mots[w.id] ? connus : rates).push(w.id)
    }
    const { ok, total } = score(r.mots, n)
    const reste = restants(s, n, r.mots).map((w) => w.id)
    const tri = new Set(r.tri[n] ?? [])
    const decision = suite(ok, total)
    for (const id of reste) {
      const connu = decision === 'connu' || (decision === 'tri' && !tri.has(id))
      ;(connu ? connus : aApprendre).push(id)
    }
  }
  // Écriture : un mot mal tracé est à apprendre ; sous le seuil, tous les mots de la liste d'écriture le sont
  const traces = Object.values(r.ecriture)
  const ecritureOk = traces.filter(Boolean).length
  const aTracer = new Set(
    traces.length && ecritureOk < SEUIL_ECRITURE
      ? motsEcriture(s).filter((w) => !r.ecriture[w.id]).map((w) => w.id)
      : Object.keys(r.ecriture).filter((id) => !r.ecriture[id]),
  )
  const ordre = [...new Set([...rates, ...aTracer, ...aApprendre])]
  const scores = { mots1: score(r.mots, '1').ok, mots2: score(r.mots, '2').ok, ecriture: ecritureOk, ecritureTotal: traces.length }
  return {
    date: dayKey(),
    scores,
    connus: Object.fromEntries(connus.filter((id) => !aTracer.has(id)).map((id) => [id, ''])),
    aApprendre: ordre,
    ajoutJour: '',
    verifs: { jour: '', n: 0 },
  }
}

/** Enregistre le résultat du test (un test refait remplace le précédent). */
export function enregistrerTest(r: Resultat) {
  setState((s) => ({ ...s, niveau: classer(s, r) }))
  ajouterMotsDuJour()
}

/** « Plus tard » : le test reste proposé dans les Réglages. */
export function reporterTest() {
  setState((s) => ({ ...s, niveau: s.niveau ?? vide() }))
}

function vide(): Niveau {
  return { date: '', scores: null, connus: {}, aApprendre: [], ajoutJour: '', verifs: { jour: '', n: 0 } }
}

/** Une fois par jour, les 5 prochains mots à apprendre entrent dans les révisions (dès le lendemain). */
export function ajouterMotsDuJour() {
  const s = getState()
  const n = s.niveau
  const today = dayKey()
  if (!n || n.ajoutJour === today || !n.aApprendre.length) return
  const lot = n.aApprendre.filter((id) => WORD_BY_ID[id] && !s.introduced[id]).slice(0, AJOUTS_PAR_JOUR)
  lot.forEach((id) => introduce(id))
  setState((st) => ({
    ...st,
    niveau: st.niveau && { ...st.niveau, ajoutJour: today, aApprendre: st.niveau.aApprendre.filter((id) => !st.introduced[id]) },
  }))
}

/** Mots présumés connus à vérifier aujourd'hui, 5 au plus. */
export function verificationsDuJour(s: AppState): string[] {
  const n = s.niveau
  if (!n) return []
  const faits = n.verifs.jour === dayKey() ? n.verifs.n : 0
  return Object.keys(n.connus)
    .filter((id) => n.connus[id] === '' && WORD_BY_ID[id] && !s.introduced[id])
    .slice(0, Math.max(0, VERIFS_PAR_JOUR - faits))
}

/** Résultat d'une vérification : su, il est confirmé ; raté, il devient le prochain mot à apprendre. */
export function verifier(id: string, su: boolean) {
  const today = dayKey()
  setState((s) => {
    const n = s.niveau
    if (!n) return s
    const connus = { ...n.connus }
    if (su) connus[id] = today
    else delete connus[id]
    const verifs = { jour: today, n: (n.verifs.jour === today ? n.verifs.n : 0) + 1 }
    const aApprendre = su ? n.aApprendre : [id, ...n.aApprendre.filter((x) => x !== id)]
    return { ...s, niveau: { ...n, connus, aApprendre, verifs } }
  })
}

/** Où en sont les niveaux 1 et 2, pour les Réglages. */
export function bilanNiveau(s: AppState): { connus: number; verifies: number; aApprendre: number } | null {
  const n = s.niveau
  if (!n?.scores) return null
  const ids = Object.keys(n.connus)
  return { connus: ids.length, verifies: ids.filter((id) => n.connus[id]).length, aApprendre: n.aApprendre.length }
}
