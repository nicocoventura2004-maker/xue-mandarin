// Étapes du nouveau déroulé de station : la scène, écrire un caractère, remettre une réplique dans l'ordre, la fin.
import { useEffect, useMemo, useRef, useState } from 'react'
import { Icon } from '../components/icons'
import { StrokeWriter, type QuizResult } from '../components/StrokeWriter'
import { Tiger } from '../components/Tiger'
import { AvecPinyin, Brush, Phrase } from '../components/ui'
import { POINT_BY_N } from '../data/grammaire'
import { WORD_BY_ID, WORDS } from '../data/hsk3'
import { LIGNE_BY_ID, type Arret } from '../data/metro'
import { voixReplique } from '../lib/audio'
import { noteState } from '../lib/feedback'
import { caracteresAEcrire, melange, sensCourt } from '../lib/metro'
import { joinSyllables, toneOf } from '../lib/pinyin'
import { autoSpeak, canRecognize, canSpeak, judgePhrase, listen, speakAll, startRecording, stopSpeaking, type Listening, type Recording } from '../lib/speech'
import { Rating } from '../lib/srs'
import { FACET_INFO, useAppState } from '../lib/store'
import { Prompt, ResultPanel, type Verdict } from './common'

const motsDe = (a: Arret) => a.words.map((id) => WORD_BY_ID[id].hanzi)
const sonsDe = (a: Arret) => a.dialogue.map((r, i) => ({ texte: r.zh, voix: voixReplique(i) }))

/** Les répliques, en bulles ; `open` montre pinyin et traduction. */
function Repliques({ arret, open }: { arret: Arret; open: boolean }) {
  return (
    <div className="dialogue">
      {arret.dialogue.map((r, i) => (
        <Phrase key={r.zh} zh={r.zh} fr={r.fr} marks={motsDe(arret)} open={open} voix={voixReplique(i)} />
      ))}
    </div>
  )
}

/** 0. Ce que la station apprend, et « Je connais déjà » pour la passer après une vérification rapide. */
export function Apercu({ arret, onStart, onSkip }: { arret: Arret; onStart: () => void; onSkip: () => void }) {
  const { introduced } = useAppState()
  const ecrire = caracteresAEcrire(arret)
  const ligne = LIGNE_BY_ID[arret.lignes[0]]
  return (
    <div className="card station apercu">
      <div className="station-head">
        <p className="muted small">
          Ligne {ligne.code} · {ligne.fr}
        </p>
        <h1>{arret.titre}</h1>
      </div>
      <div className="section-label">Dans cette station</div>
      <ul className="apercu-mots">
        {arret.words.map((id) => {
          const w = WORD_BY_ID[id]
          return (
            <li key={id}>
              <span className="apercu-hz">{w.hanzi}</span>
              <span className="apercu-py">{joinSyllables(w.syl)}</span>
              <span className="apercu-fr">{sensCourt(w)}</span>
              {introduced[id] && <span className="apercu-vu">déjà vu</span>}
            </li>
          )
        })}
      </ul>
      {arret.grammaire.length > 0 && (
        <p className="apercu-ligne">
          <strong>Grammaire :</strong> <AvecPinyin texte={arret.grammaire.map((n) => POINT_BY_N[n].titre).join(' ; ')} />
        </p>
      )}
      {ecrire.length > 0 && (
        <p className="apercu-ligne">
          <strong>À écrire :</strong> <span className="apercu-ecrire">{ecrire.join(' ')}</span>
        </p>
      )}
      <div className="spacer" />
      <div className="apercu-actions">
        <button className="btn btn-primary btn-block" onClick={onStart}>
          Commencer
        </button>
        <button className="btn btn-ghost btn-block" onClick={onSkip}>
          Je connais déjà
        </button>
        <p className="muted small">Une question par mot{arret.grammaire.length ? ' et une de grammaire' : ''}. Tout juste : la station est validée. Une erreur : on la fait ensemble.</p>
      </div>
    </div>
  )
}

/** Après une erreur pendant la vérification rapide. */
export function Rate({ onNext }: { onNext: () => void }) {
  return (
    <div className="card station">
      <div className="rate-hero">
        <Tiger mood="curieux" size={120} />
      </div>
      <h1>On la fait ensemble</h1>
      <p className="muted center">Pas tout à fait connue : on reprend la station depuis le début. Ça prend environ 3 minutes.</p>
      <div className="spacer" />
      <button className="btn btn-primary btn-block" onClick={onNext}>
        Continuer
      </button>
    </div>
  )
}

/** 1. La scène : d'abord l'écouter sans texte, puis la lire. */
export function Scene({ arret, onNext }: { arret: Arret; onNext: () => void }) {
  const { silent } = useAppState().settings
  const sonore = canSpeak() && !silent
  const [texte, setTexte] = useState(!sonore)
  const [open, setOpen] = useState(false)
  const nom = WORD_BY_ID[arret.words[0]]
  useEffect(() => noteState({ scene: texte ? 'texte' : 'écoute' }), [texte])
  useEffect(() => {
    if (sonore) autoSpeak(sonsDe(arret))
    return () => stopSpeaking()
  }, [arret, sonore])

  return (
    <div className="card station">
      <div className="station-head">
        <p className="muted small">
          Ligne {LIGNE_BY_ID[arret.lignes[0]].code} · {LIGNE_BY_ID[arret.lignes[0]].fr}
        </p>
        <Brush text={nom.hanzi} size={[...nom.hanzi].length > 3 ? 62 : 80} />
        <h1>{arret.titre}</h1>
      </div>
      {texte ? (
        <>
          <Repliques arret={arret} open={open} />
          <button className="link-btn" onClick={() => setOpen((o) => !o)}>
            {open ? 'Cacher le pinyin et la traduction' : 'Voir le pinyin et la traduction'}
          </button>
        </>
      ) : (
        <div className="scene-ecoute">
          <p className="scene-consigne">Écoute la scène. Que se passe-t-il ?</p>
          <button className="scene-play" onClick={() => speakAll(sonsDe(arret))} aria-label="Réécouter la scène">
            <Icon name="speaker" size={44} />
          </button>
          <div className="scene-bulles" aria-hidden>
            {arret.dialogue.map((r, i) => (
              <span key={r.zh} className={'scene-bulle' + (i % 2 ? ' b' : '')} />
            ))}
          </div>
        </div>
      )}
      <div className="spacer" />
      {texte ? (
        <button className="btn btn-primary btn-block" onClick={onNext}>
          Découvrir les mots
        </button>
      ) : (
        <button className="btn btn-primary btn-block" onClick={() => setTexte(true)}>
          Voir le texte
        </button>
      )}
    </div>
  )
}

type Phase = 'regarde' | 'guide' | 'memoire' | 'fait'

/** 3. Écrire un caractère : le regarder se tracer, le tracer sur le modèle, puis de mémoire. */
export function EcrireCard({ char, arret, onDone }: { char: string; arret: Arret; onDone: () => void }) {
  const mot = WORD_BY_ID[arret.words.find((id) => WORD_BY_ID[id].hanzi.includes(char)) ?? ''] ?? WORDS.find((w) => w.hanzi === char)
  const i = mot ? [...mot.hanzi].indexOf(char) : -1
  const py = mot && i >= 0 ? mot.syl[i] : ''
  const [phase, setPhase] = useState<Phase>('regarde')
  const [rejouer, setRejouer] = useState(0)
  const [indice, setIndice] = useState(0)
  const [erreurs, setErreurs] = useState(0)
  useEffect(() => noteState({ caractere: char, phase, erreurs }), [char, phase, erreurs])
  const size = Math.min(240, Math.round((Math.min(window.innerWidth, 480) - 64) * 0.75))

  const fini = (r: QuizResult) => {
    setErreurs((e) => e + r.mistakes)
    setTimeout(() => setPhase(phase === 'guide' ? 'memoire' : 'fait'), 500)
  }
  const consigne = {
    regarde: 'Regarde l’ordre des traits',
    guide: 'Trace-le sur le modèle',
    memoire: 'Maintenant, de mémoire',
    fait: 'Bien écrit !',
  }[phase]

  return (
    <div className="card exercise trace-ex">
      <Prompt facet="Écrire" color="var(--c-trace)">
        {consigne}
      </Prompt>
      <div className="ecrire-tete">
        <span className={`ecrire-py t${toneOf(py)}`}>{py}</span>
        {mot && (
          <span className="muted">
            dans {mot.hanzi} · {mot.fr.split(' ; ')[0]}
          </span>
        )}
      </div>
      <div className="ecrire-etapes" aria-hidden>
        {(['regarde', 'guide', 'memoire'] as Phase[]).map((p, k) => (
          <span key={p} className={'ecrire-etape' + (p === phase ? ' on' : (['regarde', 'guide', 'memoire', 'fait'] as Phase[]).indexOf(phase) > k ? ' fait' : '')} />
        ))}
      </div>
      <div className="trace-area">
        <StrokeWriter
          key={`${char}-${phase}-${rejouer}`}
          char={char}
          size={size}
          mode={phase === 'regarde' ? 'animate' : phase === 'fait' ? 'static' : 'quiz'}
          outline={phase === 'guide'}
          radical
          hintSignal={indice}
          onQuizDone={fini}
        />
      </div>
      {phase === 'regarde' ? (
        <>
          <button className="link-btn" onClick={() => setRejouer((n) => n + 1)}>
            <Icon name="replay" size={14} /> Revoir
          </button>
          <div className="spacer" />
          <button className="btn btn-primary btn-block" onClick={() => setPhase('guide')}>
            À moi de tracer
          </button>
        </>
      ) : phase === 'fait' ? (
        <>
          <p className="muted center">{erreurs ? `${erreurs} trait${erreurs > 1 ? 's' : ''} à reprendre : il reviendra dans les révisions.` : 'Aucune erreur.'}</p>
          <div className="spacer" />
          <button className="btn btn-primary btn-block" onClick={onDone}>
            Continuer
          </button>
        </>
      ) : (
        <div className="trace-tools" style={{ gridTemplateColumns: '1fr 1fr' }}>
          <button className="tool-btn" onClick={() => setIndice((n) => n + 1)}>
            <Icon name="bulb" size={18} />
            Indice
          </button>
          <button className="tool-btn" onClick={() => setPhase('regarde')}>
            <Icon name="play" size={18} />
            Revoir l'ordre
          </button>
        </div>
      )}
    </div>
  )
}

/** Remettre une réplique dans l'ordre, à partir de sa traduction. */
export function OrdreCard({ arret, ligne, onDone }: { arret: Arret; ligne: number; onDone: (ok: boolean) => void }) {
  const r = arret.dialogue[ligne]
  const blocs = r.blocs ?? [r.zh]
  // Indices des blocs : le même bloc peut revenir deux fois dans une phrase
  const [pioche] = useState(() => {
    let m = melange(blocs.map((_, i) => i))
    while (blocs.length > 1 && m.every((x, i) => blocs[x] === blocs[i])) m = melange(m)
    return m
  })
  const [pris, setPris] = useState<number[]>([])
  const [verdict, setVerdict] = useState<Verdict | null>(null)
  const reponse = pris.map((i) => blocs[i]).join('')
  useEffect(() => noteState({ phrase: r.zh, reponse }), [r.zh, reponse])
  const voix = voixReplique(ligne)

  const verifier = () => {
    const ok = reponse === blocs.join('')
    autoSpeak([{ texte: r.zh, voix }])
    setVerdict(ok ? { tone: 'good', title: 'Bien remis !', grade: Rating.Good } : { tone: 'bad', title: 'Pas tout à fait', detail: r.zh, grade: Rating.Again })
  }

  return (
    <div className="card exercise">
      <Prompt facet="Phrase" color="var(--c-pinyin)">
        Remets la réplique dans l'ordre
      </Prompt>
      <p className="ordre-fr">{r.fr}</p>
      <div className={'ordre-ligne' + (verdict ? (verdict.tone === 'good' ? ' ok' : ' ko') : '')} lang="zh">
        {pris.map((i, k) => (
          <button key={k} className="ordre-bloc" disabled={!!verdict} onClick={() => setPris(pris.filter((_, j) => j !== k))}>
            {blocs[i]}
          </button>
        ))}
        {!pris.length && <span className="muted small">Touche les blocs dans l’ordre</span>}
      </div>
      {verdict ? (
        <Phrase zh={r.zh} fr={r.fr} marks={motsDe(arret)} voix={voix} />
      ) : (
        <div className="ordre-pioche" lang="zh">
          {pioche.map((i) => (
            <button key={i} className="ordre-bloc" disabled={pris.includes(i)} onClick={() => setPris([...pris, i])}>
              {blocs[i]}
            </button>
          ))}
        </div>
      )}
      <div className="spacer" />
      {verdict ? (
        <ResultPanel verdict={verdict} onGrade={() => onDone(verdict.tone === 'good')} />
      ) : (
        <button className="btn btn-primary btn-block" disabled={pris.length < blocs.length} onClick={verifier}>
          Vérifier
        </button>
      )}
    </div>
  )
}

/** Dernière étape : réécouter la scène, sans traduction. */
export function FinScene({ arret, onNext }: { arret: Arret; onNext: () => void }) {
  const [open, setOpen] = useState(false)
  const mots = useMemo(() => arret.words.map((id) => WORD_BY_ID[id]), [arret])
  useEffect(() => {
    autoSpeak(sonsDe(arret))
    return () => stopSpeaking()
  }, [arret])
  return (
    <div className="card station">
      <div className="fin-tete">
        <Tiger mood="content" size={64} />
        <div>
          <h1>Réécoute la scène</h1>
          <p className="muted">Tu la comprends maintenant, sans traduction ?</p>
        </div>
        <button className="audio-btn" style={{ width: 44, height: 44 }} onClick={() => speakAll(sonsDe(arret))} aria-label="Réécouter la scène">
          <Icon name="speaker" size={22} />
        </button>
      </div>
      <Repliques arret={arret} open={open} />
      <button className="link-btn" onClick={() => setOpen((o) => !o)}>
        {open ? 'Cacher la traduction' : 'Vérifier avec la traduction'}
      </button>
      <div className="fin-mots">
        {mots.map((w) => (
          <span key={w.id} className="fin-mot">
            <b lang="zh">{w.hanzi}</b> {joinSyllables(w.syl)}
          </span>
        ))}
      </div>
      <div className="spacer" />
      <button className="btn btn-primary btn-block" onClick={onNext}>
        J’ai compris
      </button>
    </div>
  )
}

/**
 * Dire une réplique de la scène : écouter le modèle, appuyer sur le micro, répéter.
 * La reconnaissance vocale juge ; sans elle, on s'enregistre et on compare. Pas compté dans le score :
 * la reconnaissance se trompe parfois, et parler doit rester un plaisir.
 */
export function DireCard({ arret, ligne, onDone }: { arret: Arret; ligne: number; onDone: () => void }) {
  const r = arret.dialogue[ligne]
  const voix = voixReplique(ligne)
  const silent = useAppState().settings.silent
  const [recognize, setRecognize] = useState(canRecognize)
  const [phase, setPhase] = useState<'idle' | 'listening' | 'done'>('idle')
  const [verdict, setVerdict] = useState<Verdict | null>(null)
  const [heard, setHeard] = useState('')
  const [myAudio, setMyAudio] = useState<string | null>(null)
  const [error, setError] = useState('')
  const listening = useRef<Listening | null>(null)
  const recording = useRef<Recording | null>(null)

  // Le modèle d'abord
  useEffect(() => {
    if (!silent) autoSpeak([{ texte: r.zh, voix }])
  }, [r.zh])
  useEffect(() => noteState({ reconnaissance: recognize, etape: phase, entendu: heard, erreur: error || null, resultat: verdict?.title ?? null }), [recognize, phase, heard, error, verdict])
  useEffect(
    () => () => {
      listening.current?.stop()
      recording.current?.stop()
    },
    [],
  )

  async function start() {
    setError('')
    setVerdict(null)
    stopSpeaking()
    // Sans reconnaissance : on s'enregistre, puis on compare avec le modèle
    if (!recognize) {
      setPhase('listening')
      recording.current = await startRecording()
      if (!recording.current) {
        setError('Micro indisponible. Autorise le micro dans les réglages du navigateur.')
        setPhase('idle')
      }
      return
    }
    // La reconnaissance démarre tout de suite, dans le toucher, sans enregistrer en même temps :
    // sur iPhone, les deux se disputent le micro et la reconnaissance n'entend rien
    const l = listen()
    listening.current = l
    setPhase('listening')
    try {
      const alts = await l.result
      const v = judgePhrase(alts, r.zh)
      setHeard(v.heard)
      if (v.status === 'silence') {
        const encore = canRecognize()
        setRecognize(encore)
        // Reconnaissance muette : le texte sous le micro explique l'enregistrement
        setError(encore ? 'Je n’ai rien entendu. Appuie, puis parle juste après.' : '')
        setPhase('idle')
        return
      }
      setVerdict(
        v.status === 'correct'
          ? { tone: 'good', title: 'Bien dit !', grade: Rating.Good }
          : v.status === 'tone'
            ? { tone: 'mid', title: 'Presque !', detail: 'Réécoute le modèle et redis-la.', grade: Rating.Good }
            : { tone: 'bad', title: 'Pas tout à fait', detail: 'Écoute le modèle, puis réessaie.', grade: Rating.Good },
      )
      setPhase('done')
    } catch (e) {
      const msg = (e as Error).message
      setError(msg === 'not-allowed' || msg === 'service-not-allowed' ? 'Accès au micro refusé. Autorise-le dans Réglages › Safari › Micro, et la reconnaissance vocale dans Réglages › Général › Clavier › Dictée.' : 'La reconnaissance vocale n’a pas marché. Réessaie.')
      setPhase('idle')
    }
  }

  async function stop() {
    if (recognize) return listening.current?.stop()
    const url = await recording.current?.stop()
    recording.current = null
    if (url) setMyAudio(url)
    setPhase('done')
  }

  return (
    <div className="card exercise speak-ex">
      <Prompt facet={FACET_INFO.speak.label} color={FACET_INFO.speak.color}>
        {silent ? 'Mode silencieux : l’oral attendra' : 'Répète cette réplique de la scène'}
      </Prompt>
      <Phrase zh={r.zh} fr={r.fr} marks={motsDe(arret)} voix={voix} />
      {silent ? (
        <>
          <div className="spacer" />
          <button className="btn btn-primary btn-block" onClick={onDone}>
            Continuer
          </button>
        </>
      ) : phase === 'done' ? (
        <div className="fade-in">
          {heard && <div className="heard">J’ai entendu : {heard}</div>}
          <div className="compare">
            <button className="compare-btn" onClick={() => autoSpeak([{ texte: r.zh, voix }])}>
              <Icon name="speaker" size={18} /> Modèle
            </button>
            {myAudio && (
              <button className="compare-btn mine" onClick={() => new Audio(myAudio).play()}>
                <Icon name="play" size={18} /> Ma voix
              </button>
            )}
            <button className="compare-btn" onClick={start}>
              <Icon name="replay" size={18} /> Réessayer
            </button>
          </div>
          {verdict ? (
            <ResultPanel verdict={verdict} onGrade={onDone} />
          ) : (
            <>
              <p className="muted center small">Compare les deux, puis continue.</p>
              <button className="btn btn-primary btn-block" onClick={onDone}>
                Continuer
              </button>
            </>
          )}
        </div>
      ) : (
        <div className="mic-zone">
          <button className={'mic' + (phase === 'listening' ? ' mic-on' : '')} onClick={() => (phase === 'listening' ? stop() : start())} aria-label={phase === 'listening' ? 'Arrêter' : 'Parler'}>
            <Icon name="mic" size={38} />
          </button>
          <div className="mic-label">{phase === 'listening' ? 'Je t’écoute…' : 'Appuie et répète la phrase'}</div>
          {!recognize && <p className="muted small center">La reconnaissance vocale ne marche pas ici : appuie sur le micro, dis la phrase, appuie encore, puis compare avec le modèle.</p>}
          {error && <p className="error small center">{error}</p>}
          <div className="speak-alt">
            <button className="link-btn" onClick={onDone}>
              <Icon name="skip" size={14} /> Je ne peux pas parler maintenant
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
