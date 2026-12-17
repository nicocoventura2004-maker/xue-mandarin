// Session de révision : arrêt automatique au bout du temps choisi. Les mots nouveaux s'apprennent en station.
// Avec `choix` (écran Réviser) : la durée, les exercices et l'endroit choisis. `entrainer` : rien n'est noté.
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { WORD_BY_ID } from '../data/hsk3'
import { POINT_BY_N } from '../data/grammaire'
import { ARRET_BY_ID } from '../data/metro'
import { AvecPinyin } from '../components/ui'
import { GapChoice, TrouChoice } from '../exercises/ChoiceCard'
import { preparerSons } from '../lib/fete'
import { voixReplique } from '../lib/audio'
import { Icon } from '../components/icons'
import { FeedbackButton } from '../components/Feedback'
import { logAction, setPage, useFeedbackOpen } from '../lib/feedback'
import { bilan, EndScreen } from '../components/EndScreen'
import { SilentButton } from '../components/SilentButton'
import { ReadCard } from '../exercises/ReadCard'
import { PinyinCard } from '../exercises/PinyinCard'
import { TraceCard } from '../exercises/TraceCard'
import { SpeakCard } from '../exercises/SpeakCard'
import { ToneCard } from '../exercises/ToneCard'
import { stationAujourdhui, trajetDuJour } from '../lib/metro'
import { cleDe, dueItems, exercicePinyin, itemsEntrainement, review, setEntrainement, STATION_DU_POINT, Rating, type Grade, type QueueItem } from '../lib/srs'
import { verificationsDuJour, verifier } from '../lib/niveau'
import { bumpDay, getState, QUOI_INFO, requestPersistence, useAppState, type Revision } from '../lib/store'

const GRADE_NAMES: Record<number, string> = { [Rating.Again]: 'À revoir', [Rating.Hard]: 'Difficile', [Rating.Good]: 'Bien', [Rating.Easy]: 'Facile' }

/** Minutes gardées pour la station du jour. */
const MIN_STATION = 4
/** Au-delà de ce nombre de cartes en attente, on révise avant d'apprendre du nouveau. */
const BEAUCOUP = 60

/** `verif` : mot présumé connu à vérifier (test de niveau), sans carte de révision. */
type Item = QueueItem & { uid: number; verif?: boolean }
let uidSeq = 1
const tag = (q: QueueItem & { verif?: boolean }): Item => ({ ...q, uid: uidSeq++ })

export function Session({ onExit, onStation, choix, entrainer = false }: { onExit: () => void; onStation: (id: string) => void; choix?: Revision; entrainer?: boolean }) {
  const [queue, setQueue] = useState<Item[]>(() => {
    const s = getState()
    if (entrainer && choix) return itemsEntrainement(s, choix).map(tag)
    if (choix) return dueItems(s, Date.now(), choix).map(tag)
    // Les vérifications du jour d'abord : cinq mots au plus, vite faits
    return [...verificationsDuJour(s).map((wordId) => tag({ wordId, facet: 'read', verif: true })), ...dueItems(s).map(tag)]
  })
  // Durée choisie (0 : jusqu'à la dernière carte), sinon celle des réglages moins le temps de la station
  const [budget, setBudget] = useState(() => {
    const s = getState()
    if (choix) return choix.minutes ? choix.minutes * 60_000 : Infinity
    return Math.max(3, s.settings.minutes - (stationAujourdhui(s) ? 0 : MIN_STATION)) * 60_000
  })
  const [elapsed, setElapsed] = useState(0)
  const [finished, setFinished] = useState(false)
  const [tally, setTally] = useState({ cards: 0, good: 0 })
  const startedAt = useRef(Date.now())
  const logged = useRef(0)

  // Entraînement : les intervalles ne s'affichent pas sous les notes
  useEffect(() => {
    setEntrainement(entrainer)
    return () => setEntrainement(false)
  }, [entrainer])

  useEffect(() => {
    requestPersistence()
    const t = setInterval(() => setElapsed(Date.now() - startedAt.current), 1000)
    return () => clearInterval(t)
  }, [])

  // Enregistre le temps passé (à la fin ou en quittant)
  const logTime = () => {
    const ms = Date.now() - startedAt.current
    bumpDay({ ms: ms - logged.current })
    logged.current = ms
  }
  useEffect(() => () => logTime(), [])
  useEffect(() => preparerSons(), [])

  // Panneau feedback ouvert : la session est en pause, le temps passé ne compte pas
  const feedbackOpen = useFeedbackOpen()
  useEffect(() => {
    if (!feedbackOpen) return
    const pausedAt = Date.now()
    return () => {
      startedAt.current += Date.now() - pausedAt
      setElapsed(Date.now() - startedAt.current)
    }
  }, [feedbackOpen])

  const current = queue[0]

  function advance(nextQueue: Item[]) {
    const timeUp = Date.now() - startedAt.current >= budget
    if (!nextQueue.length || timeUp) {
      setQueue(nextQueue)
      setFinished(true)
      logTime()
    } else {
      setQueue(nextQueue)
    }
  }

  function onGrade(g: Grade) {
    if (!current) return
    if (current.verif && current.wordId) {
      logAction(`vérification ${g >= Rating.Good ? 'sue' : 'ratée'} (${current.wordId})`)
      verifier(current.wordId, g >= Rating.Good)
      setTally((t) => ({ cards: t.cards + 1, good: t.good + (g >= Rating.Good ? 1 : 0) }))
      advance(queue.slice(1))
      return
    }
    logAction(`${entrainer ? 'entraînement' : 'note'} ${GRADE_NAMES[g]} (${current.wordId ?? 'grammaire ' + current.gram}, ${QUOI_INFO[current.facet].label})`)
    setTally((t) => ({ cards: t.cards + 1, good: t.good + (g >= Rating.Good ? 1 : 0) }))
    const rest = queue.slice(1)
    const { uid: _uid, verif: _verif, ...item } = current
    if (entrainer) {
      // Rien n'est noté : la carte ratée repasse un peu plus loin, une fois
      bumpDay({ reviews: 1, correct: g >= Rating.Good ? 1 : 0 })
      if (g === Rating.Again && !queue.slice(1).some((q) => cleDe(q) === cleDe(item))) rest.splice(Math.min(rest.length, 3), 0, tag(item))
      advance(rest)
      return
    }
    const next = review(cleDe(item), g)
    // Carte encore en apprentissage (revient dans moins de 20 min) : elle repasse dans cette session
    if (next.due - Date.now() < 20 * 60_000) {
      const at = Math.min(rest.length, g === Rating.Again ? 3 : 6)
      rest.splice(at, 0, tag(item))
    }
    advance(rest)
  }

  function skipSpeaking() {
    // On retire l'oral pour le reste de la session
    advance(queue.slice(1).filter((q) => q.facet !== 'speak'))
  }

  // Mode silencieux activé en route : l'oral attendra
  const { silent } = useAppState().settings
  useEffect(() => {
    if (silent) setQueue((q) => q.filter((x) => x.facet !== 'speak'))
  }, [silent])

  function keepGoing(minutes: number) {
    setBudget(Math.max(budget, Date.now() - startedAt.current) + minutes * 60_000)
    setFinished(false)
  }

  // La barre suit les cartes faites. Avec une durée, elle avance aussi avec le temps : la plus avancée des deux
  // (peu de cartes : les cartes ; beaucoup de cartes : la session s'arrêtera à la fin du temps)
  const parCartes = tally.cards / Math.max(1, tally.cards + queue.length)
  const progress = budget === Infinity ? parCartes : Math.min(1, Math.max(parCartes, elapsed / budget))
  const remaining = queue.length
  const ended = finished || !current

  useLayoutEffect(() => {
    window.scrollTo(0, 0) // accolades : certains navigateurs renvoient une promesse, que React refuse
  }, [ended, current?.uid])

  useEffect(() => {
    if (finished || !current) setPage('Fin de session', { state: { cartes: tally.cards, reussies: tally.good } })
    else
      setPage('Session', {
        word: current.wordId ?? `grammaire ${current.gram}`,
        exercise: QUOI_INFO[current.facet].label,
        state: { cartesRestantes: remaining },
      })
  }, [ended, current?.uid])

  if (ended) {
    const s = getState()
    const next = trajetDuJour(s)
    // Après les révisions, la station du jour ; s'il reste beaucoup de cartes, elles passent avant
    const station = next && (!stationAujourdhui(s) || !remaining) && remaining <= BEAUCOUP
    const suite = station
      ? { label: `Station : ${next.titre}`, onClick: () => onStation(next.id) }
      : remaining > 0
        ? { label: 'Continuer 5 minutes', onClick: () => keepGoing(5) }
        : undefined
    const finir = { label: 'Terminer', onClick: onExit }
    const avant = suite && !stationAujourdhui(s)
    return (
      <EndScreen
        hanzi="太棒了"
        title="Tài bàng le !"
        subtitle={entrainer ? 'Entraînement terminé' : 'Révisions terminées'}
        stats={bilan(tally.cards, tally.good, 0, elapsed, 'carte').filter((x) => x.label !== 'nouveau')}
        learned={[]}
        fete
        primary={avant ? suite : finir}
        secondary={avant ? finir : suite}
      />
    )
  }

  const word = current.wordId ? WORD_BY_ID[current.wordId] : undefined
  const key = cleDe(current)

  return (
    <div className="session">
      <header className="session-top">
        <button className="icon-btn" onClick={onExit} aria-label="Quitter la session">
          <Icon name="close" size={22} />
        </button>
        <div className="session-bar">
          <div className="session-bar-fill" style={{ width: `${progress * 100}%` }} />
        </div>
        <div className="session-meta">
          <span className="dot" style={{ background: QUOI_INFO[current.facet].color }} />
          {remaining}
        </div>
        <SilentButton />
        <FeedbackButton />
      </header>
      <main className="session-main" key={current.uid}>
        {current.gram !== undefined && <GrammaireRevue n={current.gram} reps={getState().cards[key]?.reps ?? 0} onGrade={onGrade} />}
        {word && current.facet === 'read' && <ReadCard word={word} cardKey={key} onGrade={onGrade} verif={current.verif} />}
        {word && current.facet === 'pinyin' &&
          (exercicePinyin(getState(), key) === 'tons' ? (
            <ToneCard word={word} cardKey={key} onGrade={onGrade} />
          ) : (
            <PinyinCard word={word} cardKey={key} onGrade={onGrade} />
          ))}
        {word && current.facet === 'trace' && <TraceCard word={word} cardKey={key} onGrade={onGrade} />}
        {word && current.facet === 'speak' && (
          <SpeakCard word={word} cardKey={key} onGrade={onGrade} onSkip={skipSpeaking} />
        )}
      </main>
    </div>
  )
}

/**
 * Révision d'un point de grammaire : une fois la phrase à trou de sa fiche, une fois la réplique à trou
 * de sa station. La règle se relit sous l'exercice.
 */
function GrammaireRevue({ n, reps, onGrade }: { n: number; reps: number; onGrade: (g: Grade) => void }) {
  const p = POINT_BY_N[n]
  const arret = ARRET_BY_ID[STATION_DU_POINT[n]]
  const trous = arret ? arret.dialogue.flatMap((r, k) => (r.trou ? [k] : [])) : []
  const i = arret ? (trous[Math.max(0, arret.grammaire.indexOf(n))] ?? -1) : -1
  const r = arret?.dialogue[i]
  const fini = (ok: boolean) => onGrade(ok ? Rating.Good : Rating.Again)
  return (
    <>
      {reps % 2 === 1 && r?.trou ? (
        <TrouChoice n={n} {...r.trou} fr={r.fr} titre={p.titre} voix={voixReplique(i)} onDone={fini} />
      ) : (
        <GapChoice n={n} onDone={fini} />
      )}
      <details className="regle">
        <summary>Revoir la règle</summary>
        <b>
          <AvecPinyin texte={p.titre} />
        </b>
        <p>
          <AvecPinyin texte={p.explication} />
        </p>
      </details>
    </>
  )
}
