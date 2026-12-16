// État persistant de l'app (localStorage) + petit store réactif.
import { useSyncExternalStore } from 'react'
import type { VilleId } from '../data/metro'
import { migrate } from './migrate'

export type Facet = 'read' | 'pinyin' | 'trace' | 'speak'
export const FACETS: Facet[] = ['read', 'pinyin', 'trace', 'speak']

export const FACET_INFO: Record<Facet, { label: string; short: string; color: string; hint: string }> = {
  read: { label: 'Lecture', short: 'Lire', color: 'var(--c-read)', hint: 'Reconnaître le mot écrit' },
  pinyin: { label: 'Pinyin', short: 'Pinyin', color: 'var(--c-pinyin)', hint: 'Écrire le pinyin avec les tons' },
  trace: { label: 'Tracé', short: 'Tracer', color: 'var(--c-trace)', hint: 'Tracer de mémoire les 250 caractères du programme' },
  speak: { label: 'Oral', short: 'Dire', color: 'var(--c-speak)', hint: 'Prononcer le mot' },
}

/** Carte FSRS sérialisée (dates en millisecondes). */
export type SCard = {
  due: number
  stability: number
  difficulty: number
  scheduled_days: number
  learning_steps: number
  reps: number
  lapses: number
  state: number
  last_review?: number
}

export type DayStat = {
  reviews: number
  correct: number
  ms: number
  newWords: number
  /** cartes déjà sues revues dans « Réviser » ce jour-là (absent dans les anciennes sauvegardes : 0) */
  revues?: number
}

export type Settings = {
  minutes: number
  newPerDay: number
  facets: Record<Facet, boolean>
  rate: number
  autoAudio: boolean
  /** mode silencieux : aucun son automatique, pas d'exercice oral */
  silent: boolean
}

/** Station terminée : date et meilleur score. */
export type StationDone = { at: number; good: number; total: number }

/** Leçon en cours, enregistrée à chaque étape pour reprendre au même endroit (voir lib/metro.ts). */
export type Lesson = {
  station: string
  steps: string[]
  done: number
  good: number
  asked: number
  learned: string[]
  ms: number
}

/** Test de niveau (voir lib/niveau.ts). Les mots présumés connus ne sont pas dans `introduced`. */
export type Niveau = {
  /** date du test, vide s'il a été remis à plus tard */
  date: string
  scores: { mots1: number; mots2: number; ecriture: number; ecritureTotal: number } | null
  /** mot présumé connu -> date de sa vérification, vide tant qu'il n'est pas vérifié */
  connus: Record<string, string>
  /** mots à apprendre, ajoutés aux révisions quelques-uns par jour */
  aApprendre: string[]
  /** dernier jour d'ajout de mots à apprendre */
  ajoutJour: string
  /** vérifications faites ce jour-là */
  verifs: { jour: string; n: number }
}

export type AppState = {
  version: 2
  cards: Record<string, SCard>
  /** mot -> date (AAAA-MM-JJ) de sa découverte */
  introduced: Record<string, string>
  days: Record<string, DayStat>
  settings: Settings
  stations: Record<string, StationDone>
  lesson: Lesson | null
  niveau: Niveau | null
  /** ville choisie sur le plan : le trajet du jour s'y fait (absente avant Pékin, voir migrate.ts) */
  ville: VilleId
}

const KEY = 'xue:v2'
/** Sauvegarde de la première version : lue une fois pour la conversion, jamais effacée. */
const OLD_KEY = 'xue:v1'
/** Copie d'une sauvegarde illisible, pour pouvoir la récupérer à la main. */
const BROKEN_KEY = 'xue:illisible'

export const DEFAULT_SETTINGS: Settings = {
  minutes: 10,
  newPerDay: 5,
  facets: { read: true, pinyin: true, trace: true, speak: true },
  rate: 0.8,
  autoAudio: true,
  silent: false,
}

function fresh(): AppState {
  return { version: 2, cards: {}, introduced: {}, days: {}, settings: { ...DEFAULT_SETTINGS }, stations: {}, lesson: null, niveau: null, ville: 'pekin' }
}

function load(): AppState {
  let raw: string | null = null
  try {
    raw = localStorage.getItem(KEY) ?? localStorage.getItem(OLD_KEY)
    return raw ? migrate(JSON.parse(raw), fresh()) : fresh()
  } catch {
    try {
      if (raw) localStorage.setItem(BROKEN_KEY, raw)
    } catch {
      /* stockage bloqué */
    }
    return fresh()
  }
}

let state: AppState = load()
const listeners = new Set<() => void>()

function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    /* stockage plein ou bloqué : on garde l'état en mémoire */
  }
}

export function getState() {
  return state
}

export function setState(update: (s: AppState) => AppState) {
  state = update(state)
  persist()
  listeners.forEach((l) => l())
}

export function useAppState(): AppState {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb)
      return () => listeners.delete(cb)
    },
    () => state,
  )
}

export function exportState(): string {
  return JSON.stringify(state)
}

export function importState(json: string) {
  const next = migrate(JSON.parse(json), fresh())
  setState(() => next)
}

export function resetState() {
  setState(() => fresh())
}

/** Demande au navigateur de ne pas effacer les données (utile sur iOS). */
export function requestPersistence() {
  try {
    navigator.storage?.persist?.()
  } catch {
    /* ignoré */
  }
}

// ——— Dates ———

/** Journée « d'étude » : elle bascule à 4 h du matin, comme Anki. */
export function dayKey(t = Date.now()): string {
  const d = new Date(t - 4 * 3600_000)
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${m}-${day}`
}

export function endOfStudyDay(t = Date.now()): number {
  const d = new Date(t - 4 * 3600_000)
  d.setHours(0, 0, 0, 0)
  return d.getTime() + 28 * 3600_000
}

export function cardKey(wordId: string, facet: Facet) {
  return `${wordId}:${facet}`
}

export function bumpDay(patch: Partial<DayStat>) {
  const k = dayKey()
  setState((s) => {
    const cur = s.days[k] ?? { reviews: 0, correct: 0, ms: 0, newWords: 0 }
    return {
      ...s,
      days: {
        ...s.days,
        [k]: {
          reviews: cur.reviews + (patch.reviews ?? 0),
          correct: cur.correct + (patch.correct ?? 0),
          ms: cur.ms + (patch.ms ?? 0),
          newWords: cur.newWords + (patch.newWords ?? 0),
          revues: (cur.revues ?? 0) + (patch.revues ?? 0),
        },
      },
    }
  })
}

/** Nombre de jours consécutifs avec au moins une révision (aujourd'hui ou hier inclus). */
export function streak(s: AppState): number {
  let n = 0
  let t = Date.now()
  if (!s.days[dayKey(t)]?.reviews) t -= 86400_000
  while (s.days[dayKey(t)]?.reviews) {
    n++
    t -= 86400_000
  }
  return n
}
