// Écran de fin, commun aux révisions et aux stations.
import { WORD_BY_ID } from '../data/hsk3'
import { FeedbackButton } from './Feedback'
import { SummaryScenery } from './Scenery'
import { Tiger, type Mood } from './Tiger'
import { Brush, Hanzi } from './ui'

type Action = { label: string; onClick: () => void }

export function EndScreen({
  hanzi,
  title,
  subtitle,
  mood = 'content',
  stats,
  learned,
  primary,
  secondary,
}: {
  hanzi: string
  title: string
  subtitle: string
  mood?: Mood
  stats: { value: string | number; label: string }[]
  learned: string[]
  primary: Action
  secondary?: Action
}) {
  return (
    <div className="summary">
      <div className="summary-head">
        <Brush text={hanzi} size={64} />
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      <div className="summary-scene">
        <div className="summary-circle" />
        <SummaryScenery />
        <div className="summary-tiger">
          <Tiger mood={mood} size={222} />
        </div>
      </div>
      <div className="summary-foot">
        <div className="summary-stats">
          {stats.map((s) => (
            <div key={s.label}>
              <b>{s.value}</b>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
        {learned.length > 0 && (
          <div className="summary-words">
            {learned.map((id) => (
              <span key={id} className="chip">
                <Hanzi word={WORD_BY_ID[id]} size={22} /> <span className="chip-fr">{WORD_BY_ID[id].fr.split(/[;,]/)[0]}</span>
              </span>
            ))}
          </div>
        )}
        <div className="summary-actions">
          <button className="btn btn-primary btn-block" onClick={primary.onClick}>
            {primary.label}
          </button>
          {secondary && (
            <button className="btn btn-ghost btn-block" onClick={secondary.onClick}>
              {secondary.label}
            </button>
          )}
        </div>
      </div>
      <FeedbackButton floating />
    </div>
  )
}

/** Chiffres de fin : réponses, réussite, mots nouveaux, minutes. */
export function bilan(n: number, good: number, learned: number, ms: number, nom: string) {
  return [
    { value: n, label: nom + (n > 1 ? 's' : '') },
    { value: n ? `${Math.round((good / n) * 100)}%` : '–', label: 'réussite' },
    { value: learned, label: learned > 1 ? 'nouveaux' : 'nouveau' },
    { value: Math.max(1, Math.round(ms / 60_000)), label: 'min' },
  ]
}
