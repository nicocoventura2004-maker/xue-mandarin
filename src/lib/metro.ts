// Leçons : ordre des stations, trajet du jour, déroulé d'une station et score.
import { POINT_BY_N } from '../data/grammaire'
import { WORD_BY_ID, WORDS, type Word } from '../data/hsk3'
import { ARRET_BY_ID, ARRETS, LIGNES, VILLES, type Arret, type Ligne, type VilleId } from '../data/metro'
import { A_ECRIRE, villeDuMot } from './programme'
import { markKnown, wordFacets } from './srs'
import { bumpDay, dayKey, getState, setState, type AppState, type Lesson } from './store'

/** Part de bonnes réponses pour réussir un terminus. */
export const SEUIL = 0.7
const TEST_CORRESPONDANCE = 8
const TEST_TERMINUS = { mots: 7, grammaire: 3 }

// ——— Plan ———

/**
 * Station de Pékin « connue » : tous ses mots sont présumés connus d'après le test de niveau.
 * Rien n'est enregistré : si une vérification échoue, la station redevient à faire.
 */
export function estConnue(s: AppState, id: string): boolean {
  const a = ARRET_BY_ID[id]
  const connus = s.niveau?.connus
  return !!a && !!connus && a.ville === 'pekin' && a.words.length > 0 && a.words.every((w) => w in connus)
}

/** Faite, ou connue d'après le test de niveau : le trajet passe à la suivante. */
export const estFait = (s: AppState, id: string) => !!s.stations[id] || estConnue(s, id)

/** Arrêts dans l'ordre obligatoire : les correspondances sont facultatives. */
const obligatoires = (l: Ligne) => l.arrets.filter((id) => ARRET_BY_ID[id].type !== 'correspondance')

/** Prochain arrêt de la ligne, ou null si elle est terminée. */
export function prochain(s: AppState, l: Ligne): Arret | null {
  const id = obligatoires(l).find((x) => !estFait(s, x))
  return id ? ARRET_BY_ID[id] : null
}

/**
 * Villes dont les lignes se font dans l'ordre : la ligne 2 ouvre quand la ligne 1 est finie.
 * Chaque phrase n'y emploie que des mots déjà vus dans les stations d'avant (testé).
 */
export const ORDRE_FIXE: VilleId[] = ['pekin', 'chengdu']

/** Mode admin, seulement en local (npm run dev) : adresse avec ?admin, toutes les stations et lignes ouvertes. */
export const ADMIN = import.meta.env.DEV && typeof location !== 'undefined' && new URLSearchParams(location.search).has('admin')

/** Ligne d'avant pas encore finie, qui garde celle-ci fermée (villes à ordre fixe), sinon null. */
export function ligneAvant(s: AppState, l: Ligne): Ligne | null {
  if (ADMIN || !ORDRE_FIXE.includes(l.ville)) return null
  const lignes = LIGNES.filter((x) => x.ville === l.ville)
  return lignes.slice(0, lignes.findIndex((x) => x.id === l.id)).find((x) => prochain(s, x)) ?? null
}

export function estOuvert(s: AppState, arret: Arret): boolean {
  if (ADMIN || estFait(s, arret.id)) return true
  const lignes = LIGNES.filter((l) => arret.lignes.includes(l.id))
  if (arret.type !== 'correspondance') return !ligneAvant(s, lignes[0]) && prochain(s, lignes[0])?.id === arret.id
  // Une correspondance ouvre quand la station qui la précède est faite sur les deux lignes
  return lignes.every((l) => estFait(s, l.arrets[l.arrets.indexOf(arret.id) - 1]))
}

export function avancement(s: AppState, l: Ligne): { faits: number; total: number } {
  const ids = obligatoires(l)
  return { faits: ids.filter((id) => estFait(s, id)).length, total: ids.length }
}

/** Ville du trajet du jour : celle choisie sur le plan, ou l'autre si elle est finie. */
export function villeDuJour(s: AppState): VilleId {
  const reste = (v: VilleId) => LIGNES.some((l) => l.ville === v && prochain(s, l))
  return reste(s.ville) ? s.ville : (VILLES.find((v) => reste(v.id))?.id ?? s.ville)
}

/**
 * Trajet du jour : la leçon en cours, sinon, dans la ville choisie, la première ligne pas finie
 * (villes à ordre fixe), ou la ligne la moins avancée en changeant de ligne à chaque fois.
 */
export function trajetDuJour(s: AppState): Arret | null {
  if (s.lesson && ARRET_BY_ID[s.lesson.station]) return ARRET_BY_ID[s.lesson.station]
  const derniere = Object.entries(s.stations).sort((a, b) => b[1].at - a[1].at)[0]?.[0]
  const ville = villeDuJour(s)
  const restantes = LIGNES.filter((l) => l.ville === ville && prochain(s, l))
  if (ORDRE_FIXE.includes(ville)) return restantes.length ? prochain(s, restantes[0]) : null
  const autres = restantes.filter((l) => !ARRET_BY_ID[derniere]?.lignes.includes(l.id))
  const part = (l: Ligne) => avancement(s, l).faits / avancement(s, l).total
  const choix = (autres.length ? autres : restantes).sort((a, b) => part(a) - part(b))
  return choix.length ? prochain(s, choix[0]) : null
}

export function stationAujourdhui(s: AppState): boolean {
  const today = dayKey()
  return Object.values(s.stations).some((x) => dayKey(x.at) === today)
}

// ——— Étapes ———

export type Question = 'sens' | 'ecoute' | 'pinyin' | 'retrouver' | 'trace'
const QUESTIONS: Question[] = ['sens', 'ecoute', 'pinyin', 'retrouver', 'trace']

/**
 * `encore` : étape déjà ratée une fois, elle ne compte plus dans le score.
 * `verif` : question de la vérification rapide d'une station qu'elle dit connaître (clé qui commence par « ? »).
 */
export type Etape = { encore: boolean; verif?: boolean } & (
  | { kind: 'dialogue' }
  | { kind: 'mot'; word: Word }
  | { kind: 'grammaire'; n: number }
  | { kind: 'exercice'; n: number }
  | { kind: 'question'; type: Question; word: Word }
  // Déroulé d'une station
  | { kind: 'apercu' }
  | { kind: 'rate' }
  | { kind: 'scene' }
  | { kind: 'ecrire'; char: string }
  | { kind: 'ordre'; ligne: number }
  | { kind: 'dire'; ligne: number }
  | { kind: 'fin' }
)

/** Étape écrite dans la sauvegarde : « dialogue », « mot:阿姨 », « grammaire:27 », « sens:阿姨 », « !sens:阿姨 ». */
export function lireEtape(cle: string): Etape | null {
  if (cle.startsWith('?')) {
    const e = lireEtape(cle.slice(1))
    return e && { ...e, verif: true }
  }
  const encore = cle.startsWith('!')
  const [kind, id] = cle.slice(encore ? 1 : 0).split(':')
  if (kind === 'dialogue' || kind === 'scene' || kind === 'fin' || kind === 'apercu' || kind === 'rate') return { encore, kind }
  if (kind === 'ecrire') return id && A_ECRIRE.has(id) ? { encore, kind, char: id } : null
  if (kind === 'ordre' || kind === 'dire') return Number.isInteger(Number(id)) ? { encore, kind, ligne: Number(id) } : null
  if (kind === 'grammaire' || kind === 'exercice') return POINT_BY_N[Number(id)] ? { encore, kind, n: Number(id) } : null
  const word = WORD_BY_ID[id]
  if (!word) return null
  if (kind === 'mot') return { encore, kind, word }
  return QUESTIONS.includes(kind as Question) ? { encore, kind: 'question', type: kind as Question, word } : null
}

export function melange<T>(list: T[]): T[] {
  const out = [...list]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

/** Une question par mot, en variant les types ; pinyin et tracé suivent les réglages du mot. */
function questions(s: AppState, ids: string[]): string[] {
  return ids.map((id, i) => {
    const facets = wordFacets(s, id)
    for (let k = 0; k < QUESTIONS.length; k++) {
      const type = QUESTIONS[(i + k) % QUESTIONS.length]
      if ((type === 'pinyin' || type === 'trace') && !facets.includes(type)) continue
      return `${type}:${id}`
    }
    return `sens:${id}`
  })
}

const ecrivables = (arret: Arret) => [...new Set(arret.words.flatMap((id) => [...WORD_BY_ID[id].hanzi].filter((c) => A_ECRIRE.has(c))))]

/**
 * Chaque caractère des 250 présent dans les stations s'apprend à écrire une seule fois, deux par station (rarement trois).
 * Les caractères présents dans peu de stations sont placés d'abord, dans la station la moins chargée.
 * Chengdu d'abord, comme avant l'arrivée de Pékin : Pékin reçoit les caractères qui n'ont pas de place à Chengdu.
 */
const A_ECRIRE_PAR_STATION: Record<string, string[]> = (() => {
  const chengdu = repartir(ARRETS.filter((a) => a.type === 'station' && a.ville === 'chengdu'), new Set())
  const places = new Set(Object.values(chengdu).flat())
  return { ...chengdu, ...repartir(ARRETS.filter((a) => a.type === 'station' && a.ville === 'pekin'), places) }
})()

function repartir(stations: Arret[], dejaPlaces: Set<string>): Record<string, string[]> {
  const out: Record<string, string[]> = Object.fromEntries(stations.map((a) => [a.id, []]))
  const ou = new Map<string, string[]>()
  for (const a of stations) for (const c of ecrivables(a)) if (!dejaPlaces.has(c)) ou.set(c, [...(ou.get(c) ?? []), a.id])
  const chars = [...ou.keys()].sort((x, y) => ou.get(x)!.length - ou.get(y)!.length)
  for (const c of chars) {
    // Deux par station ; trois seulement si le caractère n'a plus d'autre place
    const libre = ou.get(c)!.sort((x, y) => out[x].length - out[y].length)[0]
    if (out[libre].length < 3) out[libre].push(c)
  }
  // Dans l'ordre des mots de la station
  for (const a of stations) out[a.id].sort((x, y) => ecrivables(a).indexOf(x) - ecrivables(a).indexOf(y))
  return out
}

/** Caractères à écrire d'une station : ceux des 250 qui lui reviennent. */
export function caracteresAEcrire(arret: Arret): string[] {
  return A_ECRIRE_PAR_STATION[arret.id] ?? ecrivables(arret).slice(0, 2)
}

/** Réplique à dire à voix haute : la plus courte qui contient un mot de la station (au moins 4 caractères si possible). */
export function repliqueADire(arret: Arret): number {
  const mots = arret.words.map((id) => WORD_BY_ID[id].hanzi)
  const long = (i: number) => arret.dialogue[i].zh.replace(/[，。！？、,.!?：:]/g, '').length
  const tous = arret.dialogue.map((_, i) => i)
  const avecMot = tous.filter((i) => mots.some((m) => arret.dialogue[i].zh.includes(m)))
  const candidats = avecMot.length ? avecMot : tous
  const assez = candidats.filter((i) => long(i) >= 4)
  return (assez.length ? assez : candidats).sort((a, b) => long(a) - long(b))[0] ?? 0
}

/** Ordre fixe des questions d'une station : comprendre, puis produire. */
const QUESTIONS_V2: Question[] = ['ecoute', 'pinyin', 'retrouver', 'pinyin']

/**
 * Une station : écouter la scène, découvrir les mots, écrire 1 ou 2 caractères,
 * la grammaire vue dans la scène, des questions dans un ordre fixe, le tracé de mémoire,
 * remettre une réplique dans l'ordre, en dire une à voix haute, et réécouter la scène.
 */
function etapesStation(s: AppState, arret: Arret): string[] {
  const ecrire = caracteresAEcrire(arret)
  const motsAEcrire = arret.words.filter((id) => ecrire.some((c) => WORD_BY_ID[id].hanzi.includes(c)))
  const ordre = arret.dialogue.findIndex((r) => r.blocs)
  return [
    'apercu',
    'scene',
    ...arret.words.filter((id) => !s.introduced[id]).map((id) => `mot:${id}`),
    ...ecrire.map((c) => `ecrire:${c}`),
    ...arret.grammaire.map((n) => `grammaire:${n}`),
    ...arret.words.map((id, i) => {
      const type = QUESTIONS_V2[i % QUESTIONS_V2.length]
      return type === 'pinyin' && !wordFacets(s, id).includes('pinyin') ? `sens:${id}` : `${type}:${id}`
    }),
    ...motsAEcrire.map((id) => `trace:${id}`),
    ...(ordre >= 0 ? [`ordre:${ordre}`] : []),
    `dire:${repliqueADire(arret)}`,
    'fin',
  ]
}

export function etapes(s: AppState, arret: Arret): string[] {
  if (arret.type === 'correspondance') return questions(s, melange(arret.words).slice(0, TEST_CORRESPONDANCE))
  if (arret.type === 'terminus')
    return melange([
      ...questions(s, melange(arret.words).slice(0, TEST_TERMINUS.mots)),
      ...melange(arret.grammaire).slice(0, TEST_TERMINUS.grammaire).map((n) => `exercice:${n}`),
    ])
  return etapesStation(s, arret)
}

/** Vérification rapide d'une station qu'elle dit connaître : le sens ou les caractères de chaque mot, et la grammaire. */
export function etapesVerif(arret: Arret): string[] {
  const types: Question[] = ['sens', 'retrouver']
  return [...melange(arret.words).map((id, i) => `?${types[i % 2]}:${id}`), ...arret.grammaire.map((n) => `?exercice:${n}`)]
}

// ——— Leçon en cours ———

/** Ouvre une station, ou reprend la leçon en cours si c'est la même. */
export function ouvrir(id: string): Lesson {
  const s = getState()
  const cours = s.lesson?.station === id ? s.lesson : null
  // Une étape dont le contenu a disparu avec une mise à jour est ignorée
  const steps = cours?.steps.filter(lireEtape) ?? []
  const lesson: Lesson =
    cours && steps.length ? { ...cours, steps } : { station: id, steps: etapes(s, ARRET_BY_ID[id]), done: 0, good: 0, asked: 0, learned: [], ms: 0 }
  setState((st) => ({ ...st, lesson }))
  return lesson
}

/** `connue` : station validée par la vérification rapide, sans faire la leçon. */
export type Fin = { station: string; good: number; asked: number; learned: string[]; ms: number; reussi: boolean; connue?: boolean }

/** « Je connais déjà » sur l'aperçu : la leçon est remplacée par la vérification rapide. */
export function passer() {
  setState((s) => (s.lesson ? { ...s, lesson: { ...s.lesson, steps: etapesVerif(ARRET_BY_ID[s.lesson.station]), done: s.lesson.done + 1 } } : s))
}

/**
 * Passe à l'étape suivante et enregistre. `ok` : réponse juste ou fausse, rien si l'étape n'est pas notée.
 * Une question ratée revient à la fin de la leçon, sauf au terminus. Renvoie le bilan à la dernière étape.
 */
export function avancer(ms: number, ok?: boolean, appris?: string): Fin | null {
  const l = getState().lesson
  if (!l?.steps.length) return null
  const [cle, ...reste] = l.steps
  const arret = ARRET_BY_ID[l.station]
  const encore = cle.startsWith('!')
  const verif = cle.startsWith('?')
  // Une erreur pendant la vérification rapide : on fait la station en entier
  if (verif && ok === false) {
    const steps = ['rate', ...etapesStation(getState(), arret).filter((k) => k !== 'apercu')]
    bumpDay({ ms })
    setState((s) => ({ ...s, lesson: { ...l, steps, done: l.done + 1, good: 0, asked: 0, ms: l.ms + ms } }))
    return null
  }
  const compte = ok !== undefined && !encore
  // Une seule seconde chance, pour ne jamais rester coincé : les révisions ramèneront le mot
  // Une question ratée revient une fois, avant la scène finale s'il y en a une
  if (ok === false && !encore && arret.type !== 'terminus') reste.splice(reste.at(-1) === 'fin' ? -1 : reste.length, 0, '!' + cle.replace('grammaire:', 'exercice:'))
  const next: Lesson = {
    ...l,
    steps: reste,
    done: l.done + 1,
    asked: l.asked + (compte ? 1 : 0),
    good: l.good + (compte && ok ? 1 : 0),
    learned: appris ? [...l.learned, appris] : l.learned,
    ms: l.ms + ms,
  }
  bumpDay({ ms })
  if (reste.length) {
    setState((s) => ({ ...s, lesson: next }))
    return null
  }
  const { good, asked } = next
  // Vérification réussie : les mots pas encore vus partent directement en révision espacée
  if (verif) for (const id of arret.words) if (!getState().introduced[id]) markKnown(id)
  const reussi = arret.type !== 'terminus' || good / asked >= SEUIL
  setState((s) => {
    if (!reussi) return { ...s, lesson: null }
    const old = s.stations[arret.id]
    const garde = old && old.good / Math.max(1, old.total) > good / Math.max(1, asked)
    return { ...s, lesson: null, stations: { ...s.stations, [arret.id]: garde ? { ...old, at: Date.now() } : { at: Date.now(), good, total: asked } } }
  })
  return { station: arret.id, good, asked, learned: next.learned, ms: next.ms, reussi, connue: verif }
}

/** Mot déjà connu : ses questions n'ont plus lieu d'être. */
export function retirerMot(id: string) {
  setState((s) => (s.lesson ? { ...s, lesson: { ...s.lesson, steps: s.lesson.steps.filter((k, i) => i === 0 || !k.endsWith(`:${id}`)) } } : s))
}

// ——— Choix proposés ———

const VIDES = new Set(['dans', 'avec', 'pour', 'quelque', 'chose', 'quelqu', 'classificateur', 'être', 'avoir', 'faire', 'une', 'les', 'des'])

function termes(w: Word): Set<string> {
  return new Set((w.fr.toLowerCase().match(/\p{L}{3,}/gu) ?? []).filter((t) => !VIDES.has(t)))
}

/** Deux mots qu'on pourrait confondre de bonne foi : caractère, son ou mot français en commun. */
export function proches(a: Word, b: Word): boolean {
  if ([...a.hanzi].some((c) => b.hanzi.includes(c))) return true
  if (a.syl.join('') === b.syl.join('')) return true
  const ta = termes(a)
  return [...termes(b)].some((t) => ta.has(t))
}

/** Sens court, pour un bouton de réponse. */
export function sensCourt(w: Word): string {
  return w.fr.split(' ; ')[0]
}

/** Quatre réponses dans le désordre, sans deux réponses défendables. Les mots de la station passent d'abord. */
export function choixPour(word: Word, arret: Arret): Word[] {
  // Puis les mots de la même ville, pour rester au niveau
  const reserve = [...melange(arret.words.map((id) => WORD_BY_ID[id])), ...melange(WORDS.filter((w) => villeDuMot(w.id) === arret.ville))]
  const out = [word]
  for (const w of reserve) {
    if (out.length === 4) break
    if (!out.some((x) => x.id === w.id || proches(x, w))) out.push(w)
  }
  return melange(out)
}
