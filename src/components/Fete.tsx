// Décor des fêtes de fin : confettis, notes de musique, étoiles, pétards, lanternes, et chiffres qui défilent.
// Tout est en CSS (fin de styles.css, partie « Fête ») ; rien ne s'affiche si le téléphone réduit les animations.
import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import type { Fete } from './Tiger'
import { animationsReduites } from '../lib/fete'

const COULEURS = ['#f5b921', '#f3eee2', '#55cf90', '#131211', '#ffffff', '#ef7d16']

/** Pluie de confettis à l'ouverture de l'écran, une seule fois. */
export function Confettis({ n = 36 }: { n?: number }) {
  const morceaux = useMemo(
    () =>
      Array.from({ length: n }, (_, i) => ({
        left: `${Math.random() * 100}%`,
        width: 6 + Math.random() * 5,
        height: 9 + Math.random() * 8,
        background: COULEURS[i % COULEURS.length],
        animationDelay: `${Math.random() * 0.7}s`,
        animationDuration: `${2.2 + Math.random() * 1.4}s`,
        '--dx': `${(Math.random() - 0.5) * 120}px`,
        '--r': `${360 + Math.random() * 720}deg`,
        borderRadius: i % 3 === 0 ? '50%' : '2px',
      })),
    [n],
  )
  return (
    <div className="confettis" aria-hidden="true">
      {morceaux.map((style, i) => (
        <span key={i} style={style as CSSProperties} />
      ))}
    </div>
  )
}

const Note = () => (
  <svg viewBox="0 0 24 30" width="24" height="30">
    <path d="M9 24V5l13-3v18" fill="none" stroke="#131211" strokeWidth="2.6" strokeLinejoin="round" />
    <ellipse cx="5.5" cy="24" rx="5" ry="4" fill="#131211" />
    <ellipse cx="18.5" cy="20" rx="5" ry="4" fill="#131211" />
  </svg>
)

const Etoile = () => (
  <svg viewBox="0 0 30 30" width="26" height="26">
    <path d="M15 1l3.5 10.5L29 15l-10.5 3.5L15 29l-3.5-10.5L1 15l10.5-3.5z" fill="#f5b921" />
  </svg>
)

const Choc = () => (
  <svg viewBox="0 0 60 60" width="60" height="60">
    <path d="M30 4v14M30 42v14M4 30h14M42 30h14M12 12l9 9M39 39l9 9M48 12l-9 9M21 39l-9 9" stroke="#131211" strokeWidth="4" strokeLinecap="round" />
  </svg>
)

const Petards = () => (
  <svg viewBox="0 0 40 170" width="40" height="170">
    <path d="M20 0v150" stroke="#131211" strokeWidth="2" />
    {[18, 40, 62, 84, 106, 128].map((y, i) => (
      <g key={y} transform={`rotate(${i % 2 ? 28 : -28} 20 ${y + 9})`}>
        <rect x="9" y={y} width="22" height="18" rx="3" fill="#e3261f" stroke="#131211" strokeWidth="2" />
        <rect x="9" y={y + 6} width="22" height="5" fill="#f5b921" />
      </g>
    ))}
  </svg>
)

const Eclat = () => (
  <svg viewBox="0 0 60 60" width="60" height="60">
    {Array.from({ length: 10 }, (_, i) => {
      const a = (i * Math.PI) / 5
      return <line key={i} x1={30 + Math.cos(a) * 8} y1={30 + Math.sin(a) * 8} x2={30 + Math.cos(a) * 26} y2={30 + Math.sin(a) * 26} stroke={i % 2 ? '#f5b921' : '#fff'} strokeWidth="3.5" strokeLinecap="round" />
    })}
  </svg>
)

const Lanterne = () => (
  <svg viewBox="0 0 40 70" width="40" height="70">
    <path d="M20 0v10M20 56v12M16 68h8" stroke="#131211" strokeWidth="2.4" strokeLinecap="round" />
    <rect x="12" y="8" width="16" height="5" rx="1.5" fill="#f5b921" />
    <rect x="12" y="51" width="16" height="5" rx="1.5" fill="#f5b921" />
    <ellipse cx="20" cy="32" rx="17" ry="20" fill="#ff5a3c" stroke="#131211" strokeWidth="2.4" />
    <path d="M20 13v38M11 15c-5 10-5 24 0 34M29 15c5 10 5 24 0 34" fill="none" stroke="#f5b921" strokeWidth="2" />
  </svg>
)

/** Décor autour du tigre, selon la fête. */
export function DecorFete({ fete }: { fete: Fete }) {
  const reduit = useMemo(animationsReduites, [])
  if (reduit) return null
  return (
    <div className={`fete-decor fd-${fete}`} aria-hidden="true">
      {fete === 'danse' && [0, 1, 2, 3].map((i) => <span key={i} className={`fd-note fd-${i}`}><Note /></span>)}
      {fete === 'pirouette' && [0, 1, 2, 3, 4].map((i) => <span key={i} className={`fd-etoile fd-${i}`}><Etoile /></span>)}
      {fete === 'kungfu' && <span className="fd-choc"><Choc /></span>}
      {fete === 'petards' &&
        [0, 1].map((i) => (
          <span key={i} className={`fd-petards fd-${i}`}>
            <Petards />
            <span className="fd-eclat"><Eclat /></span>
          </span>
        ))}
      {fete === 'lanternes' &&
        [0, 1, 2, 3].map((i) => (
          <span key={i} className={`fd-lanterne fd-${i}`}>
            <span>
              <Lanterne />
            </span>
          </span>
        ))}
    </div>
  )
}

/** Chiffre qui défile de 0 à sa valeur (« 85% », « 12 »), après un délai en secondes. */
export function Compte({ valeur, delai }: { valeur: string | number; delai: number }) {
  const texte = String(valeur)
  const m = texte.match(/^(\d+)(.*)$/)
  const [v, setV] = useState<number | null>(() => (m && !animationsReduites() ? 0 : null))
  useEffect(() => {
    if (v === null || !m) return
    const fin = Number(m[1])
    const t0 = performance.now() + delai * 1000
    let raf = 0
    const pas = (t: number) => {
      const p = Math.min(1, Math.max(0, (t - t0) / 700))
      setV(Math.round(fin * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(pas)
    }
    raf = requestAnimationFrame(pas)
    return () => cancelAnimationFrame(raf)
    // une seule fois, à l'ouverture
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return <>{v === null || !m ? texte : `${v}${m[2]}`}</>
}

/** Feu d'artifice des paliers. */
export function FeuArtifice() {
  const reduit = useMemo(animationsReduites, [])
  if (reduit) return null
  return (
    <div className="feux" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <span key={i} className={`feu feu-${i}`}>
          <Eclat />
        </span>
      ))}
    </div>
  )
}

/**
 * Protège les boutons d'un écran qui vient d'apparaître : un toucher commencé sur l'écran d'avant
 * (double toucher, doigt resté posé) ne doit pas le valider tout seul. Un clic compte seulement
 * si le doigt s'est posé sur ce nouvel écran, et pas avant `delai` ms. Le clavier passe toujours.
 */
export function useVraiToucher(delai: number) {
  const depuis = useRef(Date.now())
  const pose = useRef(false)
  return {
    surPose: () => {
      if (Date.now() - depuis.current >= delai) pose.current = true
    },
    accepte: (e: { detail: number }) => e.detail === 0 || pose.current,
  }
}
