// Une station : dialogue, mots nouveaux, grammaire, questions. Chaque étape est enregistrée.
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { bilan, EndScreen } from '../components/EndScreen'
import { FeedbackButton } from '../components/Feedback'
import { Icon } from '../components/icons'
import { SilentButton } from '../components/SilentButton'
import { AvecPinyin, Brush, Phrase } from '../components/ui'
import { POINT_BY_N } from '../data/grammaire'
import { WORD_BY_ID } from '../data/hsk3'
import { ARRET_BY_ID, LIGNE_BY_ID, type Arret } from '../data/metro'
import { GapChoice, TrouChoice, WordChoice } from '../exercises/ChoiceCard'
import { Apercu, DireCard, EcrireCard, FinScene, OrdreCard, Rate, Scene } from '../exercises/StationCards'
import { IntroCard } from '../exercises/IntroCard'
import { PinyinCard } from '../exercises/PinyinCard'
import { TraceCard } from '../exercises/TraceCard'
import { logAction, setPage, useFeedbackOpen } from '../lib/feedback'
import { avancer, lireEtape, passer, retirerMot, SEUIL, trajetDuJour, type Fin } from '../lib/metro'
import { joinSyllables } from '../lib/pinyin'
import { preparerSons } from '../lib/fete'
import { voixReplique } from '../lib/audio'
import { autoSpeak } from '../lib/speech'
import { introduce, markKnown, Rating, review, type Grade } from '../lib/srs'
import { cardKey, getState, requestPersistence, useAppState } from '../lib/store'

/** Au-delà, le téléphone a sans doute été posé : le temps ne compte plus. */
const MAX_ETAPE = 3 * 60_000

/** Phrases en rouge : seulement les mots de la station. */
const motsDe = (a: Arret) => a.words.map((id) => WORD_BY_ID[id].hanzi)

export function Lesson({ onExit, onStation }: { onExit: () => void; onStation: (id: string) => void }) {
  const { lesson } = useAppState()
  const [fin, setFin] = useState<Fin | null>(null)
  const depuis = useRef(Date.now())
  const cle = lesson?.steps[0]
  const uid = `${lesson?.station}-${lesson?.done}-${cle}`

  useEffect(() => requestPersistence(), [])
  useEffect(() => preparerSons(), [])

  useLayoutEffect(() => {
    depuis.current = Date.now()
    window.scrollTo(0, 0) // accolades : certains navigateurs renvoient une promesse, que React refuse
  }, [uid])

  // Feedback ouvert : le temps passé ne compte pas
  const feedbackOpen = useFeedbackOpen()
  useEffect(() => {
    if (!feedbackOpen) return
    const pause = Date.now()
    return () => {
      depuis.current += Date.now() - pause
    }
  }, [feedbackOpen])

  useEffect(() => {
    if (fin) setPage('Fin de station', { state: { station: fin.station, bonnes: fin.good, questions: fin.asked } })
    else if (lesson && cle) {
      const e = lireEtape(cle)
      setPage('Station', { word: e && 'word' in e ? e.word.id : undefined, exercise: cle.split(':')[0].replace('!', ''), state: { station: lesson.station, etape: cle } })
    }
  }, [uid, fin])

  function suite(ok?: boolean, appris?: string) {
    if (ok !== undefined) logAction(`${ok ? 'juste' : 'faux'} (${cle})`)
    setFin(avancer(Math.min(Date.now() - depuis.current, MAX_ETAPE), ok, appris))
  }

  if (fin) return <Arrivee fin={fin} onExit={onExit} onStation={onStation} />
  const etape = cle ? lireEtape(cle) : null
  if (!lesson || !etape) return null

  const arret = ARRET_BY_ID[lesson.station]
  const note = (facet: 'pinyin' | 'trace', id: string) => (g: Grade) => {
    review(cardKey(id, facet), g)
    suite(g !== Rating.Again)
  }

  return (
    <div className="session">
      <header className="session-top">
        <button className="icon-btn" onClick={onExit} aria-label="Quitter, la leçon reprendra ici">
          <Icon name="close" size={22} />
        </button>
        <div className="session-bar">
          <div className="session-bar-fill step" style={{ width: `${(lesson.done / (lesson.done + lesson.steps.length)) * 100}%` }} />
        </div>
        <SilentButton />
        <FeedbackButton />
      </header>
      <main className="session-main" key={uid}>
        {etape.kind === 'dialogue' && <Dialogue arret={arret} onNext={() => suite()} />}
        {etape.kind === 'apercu' && (
          <Apercu
            arret={arret}
            onStart={() => suite()}
            onSkip={() => {
              logAction('je connais déjà la station')
              passer()
            }}
          />
        )}
        {etape.kind === 'rate' && <Rate onNext={() => suite()} />}
        {etape.kind === 'scene' && <Scene arret={arret} onNext={() => suite()} />}
        {etape.kind === 'ecrire' && <EcrireCard char={etape.char} arret={arret} onDone={() => suite()} />}
        {etape.kind === 'ordre' && <OrdreCard arret={arret} ligne={etape.ligne} onDone={suite} />}
        {etape.kind === 'dire' && <DireCard arret={arret} ligne={etape.ligne} onDone={() => suite()} />}
        {etape.kind === 'fin' && <FinScene arret={arret} onNext={() => suite()} />}
        {etape.kind === 'mot' && (
          <IntroCard
            word={etape.word}
            exemple={arret.type === 'station' ? dansLaScene(arret, etape.word.hanzi) : undefined}
            onLearn={() => {
              introduce(etape.word.id)
              suite(undefined, etape.word.id)
            }}
            onKnown={() => {
              markKnown(etape.word.id)
              retirerMot(etape.word.id)
              suite()
            }}
          />
        )}
        {etape.kind === 'grammaire' && <Grammaire n={etape.n} arret={arret} onDone={suite} />}
        {etape.kind === 'exercice' && <GapChoice n={etape.n} onDone={suite} />}
        {etape.kind === 'question' &&
          (etape.type === 'pinyin' ? (
            <PinyinCard word={etape.word} cardKey={cardKey(etape.word.id, 'pinyin')} onGrade={note('pinyin', etape.word.id)} />
          ) : etape.type === 'trace' ? (
            <TraceCard word={etape.word} cardKey={cardKey(etape.word.id, 'trace')} onGrade={note('trace', etape.word.id)} memoire={arret.type === 'station'} />
          ) : (
            <WordChoice
              word={etape.word}
              arret={arret}
              type={etape.type}
              onDone={(ok) => {
                // Vérification rapide : rien dans les révisions, la fin de la vérification s'en charge
                if (!etape.verif) review(cardKey(etape.word.id, 'read'), ok ? Rating.Good : Rating.Again)
                suite(ok)
              }}
            />
          ))}
      </main>
    </div>
  )
}

function Dialogue({ arret, onNext }: { arret: Arret; onNext: () => void }) {
  const [open, setOpen] = useState(false)
  const nom = WORD_BY_ID[arret.words[0]]
  useEffect(() => {
    autoSpeak(arret.dialogue.map((r, i) => ({ texte: r.zh, voix: voixReplique(i) })))
  }, [arret])
  return (
    <div className="card station">
      <div className="station-head">
        <p className="muted small">
          Ligne {LIGNE_BY_ID[arret.lignes[0]].code} · {LIGNE_BY_ID[arret.lignes[0]].fr}
        </p>
        <Brush text={nom.hanzi} size={[...nom.hanzi].length > 3 ? 62 : 80} />
        <p className="station-py">{joinSyllables(nom.syl)}</p>
        <h1>{arret.titre}</h1>
      </div>
      <div className="dialogue">
        {arret.dialogue.map((r, i) => (
          <Phrase key={r.zh} zh={r.zh} fr={r.fr} marks={motsDe(arret)} open={open} voix={voixReplique(i)} />
        ))}
      </div>
      <button className="link-btn" onClick={() => setOpen((o) => !o)}>
        {open ? 'Cacher la traduction' : 'Voir le pinyin et la traduction'}
      </button>
      <div className="spacer" />
      <button className="btn btn-primary btn-block" onClick={onNext}>
        Continuer
      </button>
    </div>
  )
}

/** Première réplique de la scène qui contient le mot, même coupé en deux (洗个澡 pour 洗澡). */
function dansLaScene(arret: Arret, hanzi: string) {
  const coupe = new RegExp([...hanzi].join('.?'))
  const i = arret.dialogue.findIndex((r) => coupe.test(r.zh))
  return i < 0 ? undefined : { zh: arret.dialogue[i].zh, fr: arret.dialogue[i].fr, voix: voixReplique(i) }
}

function Grammaire({ n, arret, onDone }: { n: number; arret: Arret; onDone: (ok: boolean) => void }) {
  const [exercice, setExercice] = useState(false)
  const p = POINT_BY_N[n]
  // Nouveau déroulé : la règle se voit d'abord dans la scène, et l'exercice est la réplique à trou.
  // Deux points dans la station (quelques-unes à Pékin) : le premier trou pour le premier point, le second pour le second.
  const trous = arret.dialogue.flatMap((r, k) => (r.trou ? [k] : []))
  const i = trous[Math.max(0, arret.grammaire.indexOf(n))] ?? -1
  const r = arret.dialogue[i]
  useEffect(() => {
    if (exercice) window.scrollTo(0, 0)
  }, [exercice])
  if (exercice)
    return r?.trou ? (
      <TrouChoice n={n} {...r.trou} fr={r.fr} titre={p.titre} voix={voixReplique(i)} onDone={onDone} />
    ) : (
      <GapChoice n={n} onDone={onDone} />
    )
  return (
    <div className="card gram">
      <div className="intro-badge">Grammaire</div>
      <h1>
        <AvecPinyin texte={p.titre} />
      </h1>
      {r && (
        <>
          <div className="section-label">Dans la scène</div>
          <Phrase zh={r.zh} fr={r.fr} marks={r.trou ? [r.trou.choix[0]] : []} voix={voixReplique(i)} />
        </>
      )}
      <p className="gram-txt">
        <AvecPinyin texte={p.explication} />
      </p>
      {p.exemples.map((e) => (
        <Phrase key={e.zh} zh={e.zh} fr={e.fr} />
      ))}
      <div className="spacer" />
      <button className="btn btn-primary btn-block" onClick={() => setExercice(true)}>
        À toi
      </button>
    </div>
  )
}

function Arrivee({ fin, onExit, onStation }: { fin: Fin; onExit: () => void; onStation: (id: string) => void }) {
  const arret = ARRET_BY_ID[fin.station]
  const next = trajetDuJour(getState())
  const sousTitre = !fin.reussi
    ? `${fin.good} sur ${fin.asked} : il en faut ${Math.ceil(fin.asked * SEUIL)} pour passer`
    : arret.type === 'terminus'
      ? `Ligne terminée : ${LIGNE_BY_ID[arret.lignes[0]].fr}`
      : fin.connue
        ? `Station validée : ${arret.titre}. Ses mots passent en révision.`
        : `Station terminée : ${arret.titre}`
  return (
    <EndScreen
      hanzi={fin.reussi ? '到站了' : '加油'}
      title={fin.reussi ? 'Dào zhàn le !' : 'Jiā yóu !'}
      subtitle={sousTitre}
      mood={fin.reussi ? 'content' : 'ruse'}
      stats={bilan(fin.asked, fin.good, fin.learned.length, fin.ms, 'question')}
      learned={fin.learned}
      fete={fin.reussi}
      primary={{ label: 'Terminer', onClick: onExit }}
      secondary={
        fin.reussi ? next ? { label: `Station suivante : ${next.titre}`, onClick: () => onStation(next.id) } : undefined : { label: 'Réessayer', onClick: () => onStation(fin.station) }
      }
    />
  )
}
