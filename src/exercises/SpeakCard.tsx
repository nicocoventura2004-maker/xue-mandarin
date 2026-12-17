// Oral : lire le mot à voix haute. Azure note la prononciation (sinon la reconnaissance du téléphone) ; on peut se réécouter.
import { useEffect, useState } from 'react'
import type { Word } from '../data/hsk3'
import { Hanzi, Pinyin } from '../components/ui'
import { Icon } from '../components/icons'
import { judgeSpeech, speak } from '../lib/speech'
import { tonNeutreSeul, verdictOral } from '../lib/prononciation'
import { NotesOral, classeMicro, libelleMicro, useOral } from './Oral'
import { FACET_INFO } from '../lib/store'
import { Rating, type Grade } from '../lib/srs'
import { GradeBar, Prompt, ResultPanel, type Verdict } from './common'
import { noteState } from '../lib/feedback'

export function SpeakCard({ word, cardKey, onGrade, onSkip }: { word: Word; cardKey: string; onGrade: (g: Grade) => void; onSkip: () => void }) {
  const oral = useOral(word.hanzi)
  const { mode, phase, error, note, myAudio, resultat } = oral
  // Écouter le modèle avant de parler aide : la note maximale devient « Difficile »
  const [peeked, setPeeked] = useState(false)
  const [tries, setTries] = useState(0)

  useEffect(() => {
    if (resultat && resultat.mode !== 'enreg') setTries((n) => n + 1)
  }, [resultat])

  const neutre = tonNeutreSeul(word.syl)
  const { verdict, heard } = juger()
  function juger(): { verdict: Verdict | null; heard: string } {
    if (!resultat || resultat.mode === 'enreg') return { verdict: null, heard: '' }
    const premier = tries <= 1 && !peeked
    const bien: Verdict = { tone: 'good', title: 'Bien prononcé !', grade: premier ? Rating.Good : Rating.Hard, detail: peeked ? 'Avec le modèle écouté avant.' : undefined }
    if (resultat.mode === 'azure') {
      const v = neutre ? (resultat.e.entendu.includes(word.hanzi) ? 'bien' : 'faux') : verdictOral(resultat.e)
      const verdict: Verdict =
        v === 'bien' ? bien : v === 'presque' ? { tone: 'mid', title: 'Presque !', detail: 'Réécoute le modèle et redis-le.', grade: Rating.Hard } : { tone: 'bad', title: 'Pas encore', detail: 'Écoute le modèle, puis réessaie.', grade: Rating.Again }
      return { verdict, heard: resultat.e.entendu }
    }
    const v = judgeSpeech(resultat.alts, word.hanzi, word.syl)
    const verdict: Verdict =
      v.status === 'correct'
        ? bien
        : v.status === 'tone'
          ? { tone: 'mid', title: 'Syllabes reconnues, tons à travailler', detail: 'Réécoute le modèle et redis-le.', grade: Rating.Hard }
          : { tone: 'bad', title: 'Ce n’est pas ce que j’ai compris', detail: 'Écoute le modèle, puis réessaie.', grade: Rating.Again }
    return { verdict, heard: v.heard ? `${v.heard} (${v.heardPinyin})` : '' }
  }

  useEffect(
    () => noteState({ mode, etape: phase, entendu: heard, essais: tries, erreur: error || null, resultat: verdict?.title ?? null, note: resultat?.mode === 'azure' ? resultat.e.note : null }),
    [mode, phase, heard, tries, error, verdict?.title],
  )

  return (
    <div className="card exercise speak-ex">
      <Prompt facet={FACET_INFO.speak.label} color={FACET_INFO.speak.color}>
        Lis ce mot à voix haute
      </Prompt>
      <div className="big-hanzi">
        <Hanzi word={word} size={[...word.hanzi].length > 2 ? 76 : 112} radical={phase === 'done'} />
      </div>

      {phase === 'done' ? (
        <div className="fade-in">
          <div className="answer-py center">
            <Pinyin syl={word.syl} size={28} />
          </div>
          <div className="answer-fr center">{word.fr}</div>
          {resultat?.mode === 'azure' && !neutre && <NotesOral e={resultat.e} />}
          {heard && <div className="heard">J’ai entendu : {heard}</div>}
          {note && <p className="muted small center">{note}</p>}
          <div className="compare">
            <button className="compare-btn" onClick={() => speak(word.tts ?? word.hanzi)}>
              <Icon name="speaker" size={18} /> Modèle
            </button>
            {myAudio && (
              <button className="compare-btn mine" onClick={() => new Audio(myAudio).play()}>
                <Icon name="play" size={18} /> Ma voix
              </button>
            )}
            {mode !== 'enreg' && (
              <button className="compare-btn" onClick={oral.start}>
                <Icon name="replay" size={18} /> Réessayer
              </button>
            )}
          </div>
          {verdict ? (
            <ResultPanel verdict={verdict} cardKey={cardKey} onGrade={onGrade} />
          ) : (
            <>
              <p className="muted center small">Compare les deux, puis note-toi.</p>
              <GradeBar cardKey={cardKey} onGrade={onGrade} />
            </>
          )}
        </div>
      ) : (
        <div className="mic-zone">
          <button
            className={classeMicro(phase, oral.pret)}
            onClick={() => (phase === 'listening' ? oral.stop() : phase === 'idle' && oral.start())}
            disabled={phase === 'thinking'}
            aria-label={phase === 'listening' ? 'Arrêter' : 'Parler'}
          >
            <Icon name="mic" size={38} />
          </button>
          <div className="mic-label">{libelleMicro(phase, 'Appuie et prononce le mot', oral.pret)}</div>
          {mode === 'enreg' && (
            <p className="muted small center">
              La reconnaissance vocale ne marche pas ici : appuie sur le micro, dis le mot, appuie encore, compare avec le modèle et note-toi.
            </p>
          )}
          {error && <p className="error small center">{error}</p>}
          <div className="speak-alt">
            <button className="link-btn" onClick={() => { setPeeked(true); speak(word.tts ?? word.hanzi) }}>
              <Icon name="speaker" size={14} /> Écouter d’abord
            </button>
            <button className="link-btn" onClick={onSkip}>
              <Icon name="skip" size={14} /> Je ne peux pas parler maintenant
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
