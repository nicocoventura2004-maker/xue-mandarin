// Répétition espacée (FSRS, l'algorithme d'Anki) + cartes à revoir.
import { createEmptyCard, fsrs, Rating, State, type Card, type Grade } from 'ts-fsrs'
import { WORDS, WORD_BY_ID } from '../data/hsk3'
import { enStation, tracePositions } from './programme'
import {
  FACETS,
  bumpDay,
  cardKey,
  dayKey,
  endOfStudyDay,
  getState,
  setState,
  type AppState,
  type Facet,
  type SCard,
} from './store'

export { Rating }
export type { Grade }

const scheduler = fsrs({ request_retention: 0.9, enable_fuzz: true, maximum_interval: 365 })

function toCard(c: SCard): Card {
  return { ...c, due: new Date(c.due), last_review: c.last_review ? new Date(c.last_review) : undefined } as Card
}

function fromCard(c: Card): SCard {
  return {
    due: c.due.getTime(),
    stability: c.stability,
    difficulty: c.difficulty,
    scheduled_days: c.scheduled_days,
    learning_steps: c.learning_steps,
    reps: c.reps,
    lapses: c.lapses,
    state: c.state,
    last_review: c.last_review ? new Date(c.last_review).getTime() : undefined,
  }
}

function emptyCard(): SCard {
  return fromCard(createEmptyCard(new Date()))
}

/** Intervalle prévu pour chaque note, pour l'afficher sous les boutons. */
export function previewIntervals(key: string): Record<Grade, string> {
  const c = getState().cards[key] ?? emptyCard()
  const now = new Date()
  const preview = scheduler.repeat(toCard(c), now)
  const out = {} as Record<Grade, string>
  for (const g of [Rating.Again, Rating.Hard, Rating.Good, Rating.Easy] as Grade[]) {
    out[g] = formatInterval(preview[g].card.due.getTime() - now.getTime())
  }
  return out
}

export function formatInterval(ms: number): string {
  const min = Math.max(1, Math.round(ms / 60000))
  if (min < 60) return `${min} min`
  const h = Math.round(min / 60)
  if (h < 24) return `${h} h`
  const d = Math.round(h / 24)
  if (d < 31) return `${d} j`
  const mo = Math.round(d / 30)
  if (mo < 12) return `${mo} mois`
  return `${(d / 365).toFixed(1).replace('.', ',')} an`
}

/** Enregistre une réponse et renvoie la carte mise à jour. */
export function review(key: string, grade: Grade): SCard {
  const s = getState()
  const c = s.cards[key] ?? emptyCard()
  const next = fromCard(scheduler.next(toCard(c), new Date(), grade).card)
  setState((st) => ({ ...st, cards: { ...st.cards, [key]: next } }))
  // Une carte déjà sue (pas en apprentissage) compte dans la limite du jour
  bumpDay({ reviews: 1, correct: grade >= Rating.Good ? 1 : 0, revues: c.state === State.Review ? 1 : 0 })
  return next
}

/** Marque un mot comme découvert et crée ses cartes. */
export function introduce(wordId: string) {
  const s = getState()
  if (s.introduced[wordId]) return
  const cards = { ...s.cards }
  for (const f of FACETS) cards[cardKey(wordId, f)] ??= emptyCard()
  setState((st) => ({ ...st, cards, introduced: { ...st.introduced, [wordId]: dayKey() } }))
  bumpDay({ newWords: 1 })
}

/** Marque un mot comme déjà connu : ses cartes partent directement en révision espacée. */
export function markKnown(wordId: string) {
  const now = new Date()
  const s = getState()
  const cards = { ...s.cards }
  for (const f of FACETS) {
    const r = scheduler.next(createEmptyCard(now), now, Rating.Easy)
    cards[cardKey(wordId, f)] = fromCard(r.card)
  }
  setState((st) => ({ ...st, cards, introduced: { ...st.introduced, [wordId]: st.introduced[wordId] ?? dayKey() } }))
}

// ——— Session ———

export type QueueItem = { wordId: string; facet: Facet }

export function isDue(c: SCard, now = Date.now()): boolean {
  if (c.state === State.New) return true
  if (c.state === State.Learning || c.state === State.Relearning) return c.due <= now + 60_000
  return c.due <= endOfStudyDay(now)
}

export function enabledFacets(s: AppState): Facet[] {
  return FACETS.filter((f) => s.settings.facets[f])
}

/** Exercices d'un mot : le tracé seulement s'il contient un des 250 caractères à écrire. */
export function wordFacets(s: AppState, wordId: string): Facet[] {
  const w = WORD_BY_ID[wordId]
  return enabledFacets(s).filter((f) => f !== 'trace' || (w && tracePositions(w).length > 0))
}

/** Mots découverts qui existent encore dans le contenu (un mot retiré garde ses cartes, sans être proposé). */
function knownWords(s: AppState): string[] {
  return Object.keys(s.introduced).filter((id) => WORD_BY_ID[id])
}

/** Révisions par jour, au plus : après une pause, la pile attend le lendemain au lieu de décourager. */
export const LIMITE_JOUR = 60

/**
 * Cartes à revoir. Les mots découverts aujourd'hui reviennent demain : la station les a déjà fait
 * pratiquer. En mode silencieux, l'oral est gardé pour plus tard.
 */
export function dueItems(s: AppState, now = Date.now()): QueueItem[] {
  const today = dayKey(now)
  const items: { item: QueueItem; due: number; learning: boolean }[] = []
  for (const wordId of knownWords(s)) {
    if (s.introduced[wordId] === today) continue
    for (const facet of wordFacets(s, wordId)) {
      if (facet === 'speak' && s.settings.silent) continue
      const c = s.cards[cardKey(wordId, facet)]
      if (c && isDue(c, now)) {
        items.push({ item: { wordId, facet }, due: c.due, learning: c.state !== State.Review })
      }
    }
  }
  // Les cartes en apprentissage d'abord, puis les révisions les plus en retard
  items.sort((a, b) => Number(b.learning) - Number(a.learning) || a.due - b.due)
  // Les cartes en cours d'apprentissage passent toujours ; les autres, 60 par jour, les plus en retard d'abord
  let reste = Math.max(0, LIMITE_JOUR - (s.days[today]?.revues ?? 0))
  const retenus = items.filter((i) => i.learning || reste-- > 0)
  // Produire avant de reconnaître : la carte de lecture montre le pinyin, elle passe après
  retenus.sort((a, b) => Number(b.learning) - Number(a.learning) || ORDRE[a.item.facet] - ORDRE[b.item.facet])
  return spreadWords(retenus.map((i) => i.item))
}

/** Ordre des exercices dans une session : tracer, écrire le pinyin, dire, puis lire. */
const ORDRE: Record<Facet, number> = { trace: 0, pinyin: 1, speak: 2, read: 3 }

/** La carte pinyin alterne deux exercices : écrire le pinyin, puis retrouver les tons à l'oreille. */
export function exercicePinyin(s: AppState, key: string): 'pinyin' | 'tons' {
  return (s.cards[key]?.reps ?? 0) % 2 === 1 ? 'tons' : 'pinyin'
}

/** Évite d'enchaîner deux cartes du même mot. */
function spreadWords(items: QueueItem[]): QueueItem[] {
  const out: QueueItem[] = []
  const rest = [...items]
  while (rest.length) {
    const last = out[out.length - 1]
    let idx = rest.findIndex((it) => !last || it.wordId !== last.wordId)
    if (idx < 0) idx = 0
    out.push(rest.splice(idx, 1)[0])
  }
  return out
}

// ——— Statistiques ———

export type Progress = { introduced: number; mature: number; total: number; dueNow: number }

export function progress(s: AppState): Progress {
  let mature = 0
  const known = knownWords(s).filter((id) => WORD_BY_ID[id] && enStation(WORD_BY_ID[id]))
  for (const id of known) {
    const ok = wordFacets(s, id).every((f) => {
      const c = s.cards[cardKey(id, f)]
      return c && c.state === State.Review && c.scheduled_days >= 7
    })
    if (ok) mature++
  }
  return {
    introduced: known.length,
    mature,
    total: WORDS.filter(enStation).length,
    dueNow: dueItems(s).length,
  }
}

/** Niveau d'un mot : 0 nouveau, 1 en apprentissage, 2 jeune, 3 solide */
export function wordLevel(s: AppState, wordId: string): 0 | 1 | 2 | 3 {
  if (!s.introduced[wordId]) return 0
  const days = wordFacets(s, wordId).map((f) => s.cards[cardKey(wordId, f)]?.scheduled_days ?? 0)
  if (!days.length) return 1
  const min = Math.min(...days)
  if (min >= 21) return 3
  if (min >= 3) return 2
  return 1
}
