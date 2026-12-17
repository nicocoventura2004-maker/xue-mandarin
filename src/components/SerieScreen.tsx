// Écran « Série du jour gagnée », après la fin de la première station ou révision du jour.
// La flamme grandit, le nombre de jours tourne, le jour s'allume dans la semaine, la barre avance vers le prochain palier.
// À un palier : feu d'artifice, le tigre danse, puis la barre se remplit et annonce le palier suivant.
import { useEffect, useState, type CSSProperties } from 'react'
import { FeedbackButton } from './Feedback'
import { FeuArtifice, useVraiToucher } from './Fete'
import { logAction } from '../lib/feedback'
import { Tiger } from './Tiger'
import { getState } from '../lib/store'
import { avancee, estPalier, marquerSerieVue, motPalier, palierPrecedent, prochainPalier, semaine } from '../lib/serie'
import { animationsReduites, sonFete } from '../lib/fete'

export function SerieScreen({ n, onContinue }: { n: number; onContinue: () => void }) {
  const palier = estPalier(n)
  const [jours] = useState(() => semaine(getState()))
  const toucher = useVraiToucher(700)
  useEffect(() => {
    logAction(`série du jour montrée (${n} jour${n > 1 ? 's' : ''})`)
    marquerSerieVue()
    sonFete(palier ? 'palier' : 'serie')
  }, [palier])

  return (
    <div className={'serie' + (palier ? ' serie-palier' : '')} onPointerDown={toucher.surPose}>
      {palier && <FeuArtifice />}
      <p className="serie-titre">{palier ? `Palier : ${n} jours !` : 'Série du jour gagnée !'}</p>
      <div className="serie-flamme">
        <span className="serie-halo" />
        <Flamme />
        {palier && (
          <span className="serie-tigre">
            <Tiger mood="content" size={92} fete="danse" />
          </span>
        )}
      </div>
      <div className="serie-nombre" aria-label={`${n} jour${n > 1 ? 's' : ''}`}>
        <span className="sn-avant">{n - 1}</span>
        <span className="sn-apres">{n}</span>
      </div>
      <p className="serie-label">{n > 1 ? 'jours d’affilée' : 'jour d’affilée'}</p>
      <p className="serie-mot">{palier ? motPalier(n) : n === 1 ? 'Premier jour ! Reviens demain pour commencer ta série.' : `Reviens demain pour passer à ${n + 1}.`}</p>
      <div className="serie-semaine">
        {jours.map((j, i) => (
          <span key={i} className={'sj' + (j.fait ? ' fait' : '') + (j.aujourdhui ? ' auj' : '') + (j.futur ? ' futur' : '')} style={{ '--i': i } as CSSProperties}>
            <i>{j.fait && <PetiteFlamme />}</i>
            {j.lettre}
          </span>
        ))}
      </div>
      <BarrePalier n={n} palier={palier} />
      <button
        className="btn btn-primary btn-block serie-continuer"
        onClick={(e) => {
          if (!toucher.accepte(e)) return logAction('toucher ignoré sur « Continuer » (arrivé trop tôt)')
          logAction('série : Continuer')
          onContinue()
        }}
      >
        Continuer
      </button>
      <FeedbackButton floating />
    </div>
  )
}

/**
 * Barre vers le prochain palier. Un jour ordinaire, elle avance d'un cran.
 * Un jour de palier, elle se remplit jusqu'au bout, puis repart à zéro vers le palier suivant.
 */
function BarrePalier({ n, palier }: { n: number; palier: boolean }) {
  const [suite, setSuite] = useState(!palier || animationsReduites())
  useEffect(() => {
    if (suite) return
    const t = setTimeout(() => setSuite(true), 4400)
    return () => clearTimeout(t)
  }, [suite])

  let de: number, a: number, cible: number
  if (!suite) {
    // le palier qu'on vient d'atteindre : la barre se termine
    const avant = palierPrecedent(n - 1)
    de = (n - 1 - avant) / (n - avant)
    a = 1
    cible = n
  } else {
    de = palier ? 0 : avancee(n - 1)
    a = avancee(n)
    cible = prochainPalier(n)
  }
  const reste = cible - n
  return (
    <div key={String(suite)} className={'serie-barre' + (palier && suite ? ' sb-suite' : '')}>
      <div className="sb-txt">
        <span>
          {suite ? 'Prochain palier : ' : 'Palier : '}
          <b>{cible} jours</b>
        </span>
        <span className="sb-reste">{suite ? `encore ${reste} jour${reste > 1 ? 's' : ''}` : 'atteint !'}</span>
      </div>
      <div className="sb-piste">
        <div className="sb-rempli" style={{ '--de': de, '--a': a } as CSSProperties} />
        <span className={'sb-lanterne' + (!suite ? ' sb-gagne' : '')}>
          <svg viewBox="0 0 40 52" width="34" height="44" aria-hidden="true">
            <path d="M20 0v6M20 46v6" stroke="#f3eee2" strokeWidth="2.4" strokeLinecap="round" />
            <rect x="12" y="4" width="16" height="5" rx="1.5" fill="#f5b921" />
            <rect x="12" y="43" width="16" height="5" rx="1.5" fill="#f5b921" />
            <ellipse cx="20" cy="26" rx="17" ry="18" fill="#e3261f" />
          </svg>
          <b>{cible}</b>
        </span>
      </div>
    </div>
  )
}

function Flamme() {
  return (
    <svg className="flamme" viewBox="0 0 120 150" aria-hidden="true">
      <g className="flamme-feu">
        <path d="M60 146C22 140 8 104 22 70c6 14 16 16 18 6-4-24 8-52 30-70-2 24 14 34 22 52 4-12 2-20 0-28 22 24 26 62 12 88-8 16-24 28-44 28z" fill="#f5b921" />
        <path d="M60 140c-20-4-26-24-18-42 6 10 14 8 14-2 0-12 6-22 16-30 0 16 12 26 12 44 0 18-10 30-24 30z" fill="#ef7d16" />
        <path d="M60 136c-10-2-13-12-9-21 4 5 8 3 8-2 0-6 3-11 8-15 0 8 6 13 6 22s-5 16-13 16z" fill="#fff3cf" />
      </g>
    </svg>
  )
}

const PetiteFlamme = () => (
  <svg viewBox="0 0 120 150" width="14" height="18" aria-hidden="true">
    <path d="M60 146C22 140 8 104 22 70c6 14 16 16 18 6-4-24 8-52 30-70-2 24 14 34 22 52 4-12 2-20 0-28 22 24 26 62 12 88-8 16-24 28-44 28z" fill="#131211" />
  </svg>
)
