// Découverte d'un nouveau mot : sens, son, ordre des traits, exemple.
import { useEffect, useState } from 'react'
import type { Word } from '../data/hsk3'
import { AudioButton, Example, Hanzi, Phrase, Pinyin } from '../components/ui'
import { StrokeWriter } from '../components/StrokeWriter'
import { autoSpeak } from '../lib/speech'
import { useStrokes } from '../lib/strokes'
import { toneOf, TONE_NAMES } from '../lib/pinyin'
import { Icon } from '../components/icons'

/** `exemple` : la réplique de la scène où le mot apparaît, à la place de l'exemple du lexique. */
export function IntroCard({ word, onLearn, onKnown, exemple }: { word: Word; onLearn: () => void; onKnown?: () => void; exemple?: { zh: string; fr: string; voix: string } }) {
  const chars = [...word.hanzi]
  const [replay, setReplay] = useState(0)
  const strokes = useStrokes()
  const hasRadical = chars.some((c) => strokes?.[c]?.radStrokes?.length)

  useEffect(() => {
    autoSpeak(word.tts ?? word.hanzi)
  }, [word])

  const strokeSize = chars.length === 1 ? 168 : chars.length === 2 ? 132 : chars.length === 3 ? 96 : 74

  return (
    <div className="card intro">
      <div className="intro-badge">Nouveau mot</div>
      <div className="intro-top">
        <Hanzi word={word} size={chars.length > 3 ? 76 : chars.length > 2 ? 96 : chars.length > 1 ? 124 : 170} radical />
        <div className="intro-py">
          <Pinyin syl={word.syl} size={26} />
          <AudioButton text={word.tts ?? word.hanzi} size={44} />
        </div>
        <div className="intro-fr">{word.fr}</div>
        {hasRadical && <p className="muted small rad-note">En rouge : la clé, la partie qui classe le caractère</p>}
      </div>

      <div className="section-label">
        Ordre des traits
        <button className="link-btn small" onClick={() => setReplay((n) => n + 1)}>
          <Icon name="replay" size={14} /> Rejouer
        </button>
      </div>
      <div className="stroke-row" key={replay}>
        {chars.map((c, i) => (
          <div key={c + i} className="stroke-col">
            <StrokeWriter char={c} size={strokeSize} mode="animate" radical />
            <span className={`stroke-py t${toneOf(word.syl[i])}`}>{word.syl[i]}</span>
          </div>
        ))}
      </div>

      <div className="tone-hints">
        {word.syl.map((s, i) => (
          <span key={i} className={`tone-hint t${toneOf(s)}`}>
            {chars[i]} {s} · {TONE_NAMES[toneOf(s)]}
          </span>
        ))}
      </div>

      <div className="section-label">{exemple ? 'Dans la scène' : 'Exemple'}</div>
      {exemple ? <Phrase zh={exemple.zh} fr={exemple.fr} marks={[word.hanzi]} voix={exemple.voix} /> : <Example word={word} open />}

      <div className="intro-actions">
        {onKnown && (
          <button className="btn btn-ghost" onClick={onKnown}>
            Je le connais déjà
          </button>
        )}
        <button className="btn btn-primary" onClick={onLearn}>
          C'est noté, on pratique
        </button>
      </div>
    </div>
  )
}
