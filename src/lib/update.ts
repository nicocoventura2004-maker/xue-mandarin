// Mises à jour de l'app : cherchées au lancement, au retour dans l'app et au retour du réseau,
// puis appliquées toutes seules, mais jamais au milieu d'une session ou d'un feedback.
import { registerSW } from 'virtual:pwa-register'

const MIN_GAP = 30_000

let busy = false
let ready = false
let lastCheck = 0
let registration: ServiceWorkerRegistration | undefined

function applyIfFree() {
  if (!ready || busy) return
  ready = false
  window.location.reload()
}

/** À appeler quand une session ou le panneau feedback s'ouvre (true) ou se ferme (false). */
export function setUpdateBusy(v: boolean) {
  busy = v
  applyIfFree()
}

function check() {
  if (!registration || document.visibilityState !== 'visible' || Date.now() - lastCheck < MIN_GAP) return
  lastCheck = Date.now()
  // Hors ligne, la recherche échoue : on réessaiera au prochain retour
  registration.update().catch(() => {
    lastCheck = 0
  })
}

export function startUpdates() {
  registerSW({
    immediate: true,
    onRegisteredSW(_url, r) {
      // Le navigateur vient déjà de chercher une mise à jour en s'enregistrant
      registration = r
      lastCheck = Date.now()
    },
    onNeedReload() {
      ready = true
      applyIfFree()
    },
  })
  // iOS garde l'app en mémoire : la rouvrir ne recharge pas la page
  document.addEventListener('visibilitychange', check)
  window.addEventListener('pageshow', check)
  window.addEventListener('online', check)
}
