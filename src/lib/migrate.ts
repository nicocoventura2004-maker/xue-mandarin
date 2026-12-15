// Lecture d'une sauvegarde (stockage du téléphone ou fichier importé), quelle que soit sa version.
// v1 : identifiants w001, w002… selon la position du mot. v2 : identifiants stables (le mot).
import { LEGACY_IDS } from '../data/legacy-ids'
import { ARRET_BY_ID } from '../data/metro'
import type { AppState, SCard } from './store'

const isObject = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x)

/** Renvoie un état v2, ou lève une erreur si ce n'est pas une sauvegarde de l'app. */
export function migrate(data: unknown, defaults: AppState): AppState {
  if (!isObject(data) || !isObject(data.cards)) throw new Error('Fichier invalide')
  if (data.version !== 1 && data.version !== 2) throw new Error('Version de sauvegarde inconnue')

  const saved = data as unknown as Partial<AppState>
  let cards = saved.cards ?? {}
  let introduced = saved.introduced ?? {}

  if (data.version === 1) {
    const oldCards = cards
    cards = {}
    for (const [key, card] of Object.entries(oldCards) as [string, SCard][]) {
      const [id, facet] = key.split(':')
      cards[`${LEGACY_IDS[id] ?? id}:${facet}`] = card
    }
    introduced = Object.fromEntries(Object.entries(introduced).map(([id, day]) => [LEGACY_IDS[id] ?? id, day]))
  }

  return {
    ...defaults,
    ...saved,
    version: 2,
    cards,
    introduced,
    days: saved.days ?? {},
    stations: isObject(saved.stations) ? saved.stations : {},
    // Une leçon en cours dont la station n'existe plus (ancienne démo) est oubliée
    lesson: isObject(saved.lesson) && Array.isArray(saved.lesson.steps) && typeof saved.lesson.station === 'string' && saved.lesson.station in ARRET_BY_ID ? saved.lesson : null,
    settings: {
      ...defaults.settings,
      ...saved.settings,
      facets: { ...defaults.settings.facets, ...saved.settings?.facets },
    },
  }
}
