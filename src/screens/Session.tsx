// Session de révision : arrêt automatique au bout du temps choisi. Les mots nouveaux s'apprennent en station.
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { WORD_BY_ID } from '../data/hsk3'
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
import { dueItems, exercicePinyin, review, Rating, type Grade, type QueueItem } from '../lib/srs'
import { verificationsDuJour, verifier } from '../lib/niveau'
import { bumpDay, cardKey, FACET_INFO, getState, requestPersistence, useAppState } from '../lib/store'

const GRADE_NAMES: Record<number, string> = { [Rating.Again]: 'À revoir', [Rating.Hard]: 'Difficile', [Rating.Good]: 'Bien', [Rating.Easy]: 'Facile' }

/** Minutes gardées pour la station du jour. */
const MIN_STATION = 4
/** Au-delà de ce nombre de cartes en attente, on révise avant d'apprendre du nouveau. */
const BEAUCOUP = 60

/** `verif` : mot présumé connu à vérifier (test de niveau), sans carte de révision. */
type Item = QueueItem & { uid: number; verif?: boolean }
let uidSeq = 1
const tag = (q: QueueItem & { verif?: boolean }): Item => ({ ...q, uid: uidSeq++ })

export function Session({ onExit, onStation }: { onExit: () => void; onStation: (id: string) => void }) {
  // Les vérifications du jour d'abord : cinq mots au plus, vite faits
  const [queue, setQueue] = useState<Item[]>(() => {
    const s = getState()
    return [...verificationsDuJour(s).map((wordId) => tag({ wordId, facet: 'read', verif: true })), ...dueItems(s).map(tag)]
  })
  const [budget, setBudget] = useState(() => {
    const s = getState()
    return Math.max(3, s.settings.minutes - (stationAujourdhui(s) ? 0 : MIN_STATION)) * 60_000
  })
  const [elapsed, setElapsed] = useState(0)
  const [finished, setFinished] = useState(false)
  const [tally, setTally] = useState({ cards: 0, good: 0 })
  const startedAt = useRef(Date.now())
  const logged = useRef(0)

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
    if (current.verif) {
      logAction(`vérification ${g >= Rating.Good ? 'sue' : 'ratée'} (${current.wordId})`)
      verifier(current.wordId, g >= Rating.Good)
      setTally((t) => ({ cards: t.cards + 1, good: t.good + (g >= Rating.Good ? 1 : 0) }))
      advance(queue.slice(1))
      return
    }
    logAction(`note ${GRADE_NAMES[g]} (${current.wordId}, ${FACET_INFO[current.facet].label})`)
    const next = review(cardKey(current.wordId, current.facet), g)
    setTally((t) => ({ cards: t.cards + 1, good: t.good + (g >= Rating.Good ? 1 : 0) }))
    const rest = queue.slice(1)
    // Carte encore en apprentissage (revient dans moins de 20 min) : elle repasse dans cette session
    if (next.due - Date.now() < 20 * 60_000) {
      const at = Math.min(rest.length, g === Rating.Again ? 3 : 6)
      rest.splice(at, 0, tag({ wordId: current.wordId, facet: current.facet }))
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

  const progress = Math.min(1, elapsed / budget)
  const remaining = queue.length
  const ended = finished || !current

  useLayoutEffect(() => {
    window.scrollTo(0, 0) // accolades : certains navigateurs renvoient une promesse, que React refuse
  }, [ended, current?.uid])

  useEffect(() => {
    if (finished || !current) setPage('Fin de session', { state: { cartes: tally.cards, reussies: tally.good } })
    else
      setPage('Session', {
        word: current.wordId,
        exercise: FACET_INFO[current.facet].label,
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
        subtitle="Révisions terminées"
        stats={bilan(tally.cards, tally.good, 0, elapsed, 'carte').filter((x) => x.label !== 'nouveau')}
        learned={[]}
        primary={avant ? suite : finir}
        secondary={avant ? finir : suite}
      />
    )
  }

  const word = WORD_BY_ID[current.wordId]
  const key = cardKey(current.wordId, current.facet)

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
          <span className="dot" style={{ background: FACET_INFO[current.facet].color }} />
          {remaining}
        </div>
        <SilentButton />
        <FeedbackButton />
      </header>
      <main className="session-main" key={current.uid}>
        {current.facet === 'read' && <ReadCard word={word} cardKey={key} onGrade={onGrade} verif={current.verif} />}
        {current.facet === 'pinyin' &&
          (exercicePinyin(getState(), key) === 'tons' ? (
            <ToneCard word={word} cardKey={key} onGrade={onGrade} />
          ) : (
            <PinyinCard word={word} cardKey={key} onGrade={onGrade} />
          ))}
        {current.facet === 'trace' && <TraceCard word={word} cardKey={key} onGrade={onGrade} />}
        {current.facet === 'speak' && (
          <SpeakCard word={word} cardKey={key} onGrade={onGrade} onSkip={skipSpeaking} />
        )}
      </main>
    </div>
  )
}
