// Lecture d'une sauvegarde (stockage du téléphone ou fichier importé), quelle que soit sa version.
// v1 : identifiants w001, w002… selon la position du mot. v2 : identifiants stables (le mot).
import { LEGACY_IDS } from '../data/legacy-ids'
import { ARRET_BY_ID } from '../data/metro'
import type { AppState, Niveau, Revision, SCard } from './store'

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
    niveau: lireNiveau(saved.niveau),
    // Avant Pékin, il n'y avait que Chengdu : on y reste si elle y a déjà fait une station
    ville: saved.ville === 'pekin' || saved.ville === 'chengdu' ? saved.ville : dejaAChengdu(saved.stations) ? 'chengdu' : 'pekin',
    // Écran de série : absent avant la fête de fin (décembre 2026)
    serieVue: typeof saved.serieVue === 'string' ? saved.serieVue : '',
    settings: {
      ...defaults.settings,
      ...saved.settings,
      facets: { ...defaults.settings.facets, ...saved.settings?.facets },
      // Choix de révision : absent avant décembre 2026
      revision: lireRevision(saved.settings?.revision, defaults.settings.revision),
    },
  }
}

function dejaAChengdu(stations: unknown): boolean {
  return isObject(stations) && Object.keys(stations).some((id) => ARRET_BY_ID[id]?.ville === 'chengdu')
}

/** Test de niveau : gardé s'il est lisible, sinon oublié (il peut être refait). Absent avant décembre 2026. */
function lireNiveau(x: unknown): Niveau | null {
  if (!isObject(x) || !isObject(x.connus) || !Array.isArray(x.aApprendre) || typeof x.date !== 'string') return null
  return {
    date: x.date,
    scores: isObject(x.scores) ? (x.scores as Niveau['scores']) : null,
    connus: x.connus as Record<string, string>,
    aApprendre: x.aApprendre.filter((id): id is string => typeof id === 'string'),
    ajoutJour: typeof x.ajoutJour === 'string' ? x.ajoutJour : '',
    verifs: isObject(x.verifs) && typeof x.verifs.jour === 'string' && typeof x.verifs.n === 'number' ? { jour: x.verifs.jour, n: x.verifs.n } : { jour: '', n: 0 },
  }
}

/** Choix de révision : chaque champ illisible reprend sa valeur par défaut. */
function lireRevision(x: unknown, def: Revision): Revision {
  if (!isObject(x)) return { ...def, quoi: { ...def.quoi } }
  const quoi = { ...def.quoi }
  if (isObject(x.quoi)) for (const k of Object.keys(quoi) as (keyof Revision['quoi'])[]) if (typeof x.quoi[k] === 'boolean') quoi[k] = x.quoi[k] as boolean
  return {
    minutes: typeof x.minutes === 'number' && x.minutes >= 0 ? x.minutes : def.minutes,
    quoi: Object.values(quoi).some(Boolean) ? quoi : { ...def.quoi },
    ou: typeof x.ou === 'string' ? x.ou : def.ou,
  }
}
