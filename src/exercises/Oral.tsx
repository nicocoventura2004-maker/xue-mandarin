// Oral commun aux cartes « Lis ce mot » et « Répète cette réplique ».
// Trois modes, du meilleur au plus simple :
// 1. azure : on s'enregistre, Azure note chaque caractère (il faut du réseau) ;
// 2. reco : la reconnaissance vocale du téléphone devine ce qui a été dit ;
// 3. enreg : on s'enregistre et on compare soi-même avec le modèle.
import { useEffect, useRef, useState } from 'react'
import { canRecognize, listen, startRecording, stopSpeaking, type Listening, type Recording } from '../lib/speech'
import { enregistrer, evaluer, niveauCaractere, peutNoter, type Enregistrement, type Evaluation } from '../lib/prononciation'
import { logError } from '../lib/feedback'

export type ResultatOral = { mode: 'azure'; e: Evaluation } | { mode: 'reco'; alts: string[] } | { mode: 'enreg' }
type Phase = 'idle' | 'listening' | 'thinking' | 'done'

const RIEN = 'Je n’ai rien entendu. Appuie, puis parle juste après.'
const REFUS = 'Accès au micro refusé. Autorise-le dans Réglages › Safari › Micro.'

export function useOral(attendu: string) {
  const [azure, setAzure] = useState(peutNoter)
  const [recognize, setRecognize] = useState(canRecognize)
  const mode: ResultatOral['mode'] = azure ? 'azure' : recognize ? 'reco' : 'enreg'
  const [phase, setPhase] = useState<Phase>('idle')
  // Le micro enregistre vraiment : on peut parler (l'iPhone met près d'une seconde à l'ouvrir)
  const [pret, setPret] = useState(false)
  const [error, setError] = useState('')
  const [note, setNote] = useState('') // pourquoi il n'y a pas de note
  const [myAudio, setMyAudio] = useState<string | null>(null)
  const [resultat, setResultat] = useState<ResultatOral | null>(null)
  const prise = useRef<Enregistrement | null>(null)
  const ecoute = useRef<Listening | null>(null)
  const simple = useRef<Recording | null>(null)

  useEffect(
    () => () => {
      prise.current?.stop()
      ecoute.current?.stop()
      void simple.current?.stop()
    },
    [],
  )

  function fini(r: ResultatOral) {
    setResultat(r)
    setPhase('done')
  }

  function start() {
    setError('')
    setNote('')
    setResultat(null)
    setPret(mode === 'reco')
    stopSpeaking()
    if (mode === 'azure') return demarrerAzure()
    if (mode === 'reco') return demarrerReco()
    return void demarrerSimple()
  }

  // Tout démarre dans le toucher, sans attendre : sur iPhone, le micro et le son doivent naître d'un geste
  function demarrerAzure() {
    const e = enregistrer(() => setPret(true))
    prise.current = e
    setPhase('listening')
    e.fini
      .then(async (p) => {
        prise.current = null
        if (!p) {
          setError(RIEN)
          return setPhase('idle')
        }
        setMyAudio(p.url)
        setPhase('thinking')
        try {
          const ev = await evaluer(p, attendu)
          if (!ev) {
            setError(RIEN)
            return setPhase('idle')
          }
          fini({ mode: 'azure', e: ev })
        } catch (err) {
          // Pas de réseau ou laissez-passer refusé : on compare soi-même, et la suite se fait sans Azure
          logError(`prononciation : ${(err as Error).message}`)
          setAzure(false)
          setNote('Pas de note cette fois (connexion ?) : compare ta voix avec le modèle.')
          fini({ mode: 'enreg' })
        }
      })
      .catch((err: Error) => {
        prise.current = null
        setError(err.name === 'NotAllowedError' ? REFUS : 'Micro indisponible. Réessaie.')
        setPhase('idle')
      })
  }

  function demarrerReco() {
    const l = listen()
    ecoute.current = l
    setPhase('listening')
    l.result
      .then((alts) => {
        if (!alts.length) {
          const encore = canRecognize()
          setRecognize(encore)
          // Reconnaissance muette : le texte sous le micro explique l'enregistrement
          setError(encore ? RIEN : '')
          return setPhase('idle')
        }
        fini({ mode: 'reco', alts })
      })
      .catch((err: Error) => {
        setError(err.message === 'not-allowed' || err.message === 'service-not-allowed' ? `${REFUS} Et la dictée dans Réglages › Général › Clavier.` : 'La reconnaissance vocale n’a pas marché. Réessaie.')
        setPhase('idle')
      })
  }

  async function demarrerSimple() {
    setPhase('listening')
    simple.current = await startRecording()
    setPret(!!simple.current)
    if (!simple.current) {
      setError('Micro indisponible. Autorise le micro dans les réglages du navigateur.')
      setPhase('idle')
    }
  }

  async function stop() {
    if (mode === 'azure') return prise.current?.stop()
    if (mode === 'reco') return ecoute.current?.stop()
    const url = await simple.current?.stop()
    simple.current = null
    if (url) setMyAudio(url)
    fini({ mode: 'enreg' })
  }

  function reset() {
    setResultat(null)
    setPhase('idle')
  }

  return { mode, phase, pret, error, note, myAudio, resultat, start, stop, reset }
}

/** Libellé sous le micro : « Attends… » le temps que le micro s'ouvre, puis « Parle ! ». */
export function libelleMicro(phase: Phase, consigne: string, pret: boolean) {
  if (phase === 'listening') return pret ? 'Parle ! (touche pour finir)' : 'Attends…'
  return phase === 'thinking' ? 'Je note…' : consigne
}

/** Classe du bouton micro : gris pendant l'ouverture, rouge qui bat quand il enregistre. */
export function classeMicro(phase: Phase, pret: boolean) {
  return 'mic' + (phase === 'listening' ? (pret ? ' mic-on' : ' mic-prep') : '')
}

/** Chaque caractère coloré selon sa note : vert, orange, rouge. */
export function NotesOral({ e }: { e: Evaluation }) {
  const faibles = e.caracteres.filter((c) => niveauCaractere(c) === 'faible')
  return (
    <div className="notes-oral">
      <div className="notes-car" lang="zh">
        {e.caracteres.map((c, i) => (
          <span key={i} className={'note-' + niveauCaractere(c)} title={`${c.note}/100`}>
            {c.zh}
          </span>
        ))}
      </div>
      <div className="muted small center">
        Note : {e.note}/100
        {faibles.length > 0 && ` · à retravailler : ${faibles.map((c) => c.zh).join(' ')}`}
      </div>
    </div>
  )
}
