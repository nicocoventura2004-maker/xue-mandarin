// Écran de fin, commun aux révisions et aux stations. Réussi : fête (le tigre danse, confettis, son).
// Première fin de la journée : le bouton suivant passe d'abord par l'écran « Série du jour gagnée ».
import { useEffect, useState } from 'react'
import { WORD_BY_ID } from '../data/hsk3'
import { sauvegarderApresSession } from '../lib/enLigne'
import { choisirFete, sonFete } from '../lib/fete'
import { serieAMontrer } from '../lib/serie'
import { getState } from '../lib/store'
import { FeedbackButton } from './Feedback'
import { Compte, Confettis, DecorFete, useVraiToucher } from './Fete'
import { SummaryScenery } from './Scenery'
import { SerieScreen } from './SerieScreen'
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
  fete = false,
}: {
  hanzi: string
  title: string
  subtitle: string
  mood?: Mood
  stats: { value: string | number; label: string }[]
  learned: string[]
  primary: Action
  secondary?: Action
  /** réussi : on fait la fête */
  fete?: boolean
}) {
  const [anim] = useState(() => (fete ? choisirFete() : undefined))
  const [serie] = useState(() => serieAMontrer(getState()))
  const [apres, setApres] = useState<Action | null>(null)
  useEffect(() => {
    if (fete) sonFete('fin')
    sauvegarderApresSession()
  }, [fete])
  // Le dernier « Continuer » d'une carte est au même endroit que ces boutons : un double toucher ne doit pas passer
  const toucher = useVraiToucher(400)
  const agir = (a: Action) => (e: { detail: number }) => {
    if (!toucher.accepte(e)) return
    if (serie !== null) setApres(a)
    else a.onClick()
  }

  if (apres && serie !== null) return <SerieScreen n={serie} onContinue={apres.onClick} />

  return (
    <div className={'summary' + (anim ? ' summary-fete' : '')} onPointerDown={toucher.surPose}>
      {anim && <Confettis />}
      <div className="summary-head">
        <Brush text={hanzi} size={64} />
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      <div className="summary-scene">
        <div className="summary-circle" />
        <SummaryScenery />
        {anim && <DecorFete fete={anim} />}
        <div className="summary-tiger">
          <Tiger mood={mood} size={222} fete={anim} />
        </div>
      </div>
      <div className="summary-foot">
        <div className="summary-stats">
          {stats.map((s, i) => (
            <div key={s.label} className="summary-stat" style={{ animationDelay: `${0.3 + i * 0.15}s` }}>
              <b>
                <Compte valeur={s.value} delai={0.4 + i * 0.15} />
              </b>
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
          <button className="btn btn-primary btn-block" onClick={agir(primary)}>
            {primary.label}
          </button>
          {secondary && (
            <button className="btn btn-ghost btn-block" onClick={agir(secondary)}>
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
