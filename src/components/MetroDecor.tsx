// Habillage du métro : une couleur et une forme par ligne, un dessin par ville.
// Les petits dessins des stations sont dans Dessins.tsx.
// Les couleurs passent par des variables CSS (--lc, --lc-t, --lc2), claires ou sombres selon le thème.
import type { CSSProperties } from 'react'

export type Forme = 'vague' | 'escalier' | 'serpent'

type Couleur = { clair: string; sombre: string; /** texte posé sur la couleur, en clair */ texte: string }
const ROUGE: Couleur = { clair: '#e3261f', sombre: '#ff6a5f', texte: '#fff' }
const OR: Couleur = { clair: '#d99000', sombre: '#f5b921', texte: '#131211' }
const JADE: Couleur = { clair: '#1a7d52', sombre: '#55cf90', texte: '#fff' }
const INDIGO: Couleur = { clair: '#2b4db3', sombre: '#93a6ff', texte: '#fff' }
const TURQUOISE: Couleur = { clair: '#0b7f8c', sombre: '#3cc6d2', texte: '#fff' }
const ORANGE: Couleur = { clair: '#ef7d16', sombre: '#ff9a3d', texte: '#131211' }
const PRUNE: Couleur = { clair: '#c2387a', sombre: '#f07ab0', texte: '#fff' }

type Style = { couleur: Couleur; forme: Forme }

const STYLES: Record<string, Style> = {
  p1: { couleur: ROUGE, forme: 'serpent' },
  p2: { couleur: OR, forme: 'vague' },
  p3: { couleur: JADE, forme: 'escalier' },
  p4: { couleur: INDIGO, forme: 'serpent' },
  p5: { couleur: TURQUOISE, forme: 'vague' },
  '1a': { couleur: ROUGE, forme: 'vague' },
  '1b': { couleur: ROUGE, forme: 'escalier' },
  '2': { couleur: INDIGO, forme: 'serpent' },
  '3': { couleur: ORANGE, forme: 'escalier' },
  '4': { couleur: JADE, forme: 'escalier' },
  '5': { couleur: PRUNE, forme: 'vague' },
  '6': { couleur: OR, forme: 'serpent' },
}
const PAR_DEFAUT: Style = { couleur: ROUGE, forme: 'serpent' }
export const styleLigne = (id: string): Style => STYLES[id] ?? PAR_DEFAUT

/** Variables CSS d'une ligne, à poser avec la classe `lc` (ou `lc2` pour l'autre ligne d'une correspondance). */
export function couleursLigne(id: string, autre = false): CSSProperties {
  const { clair, sombre, texte } = styleLigne(id).couleur
  const p = autre ? '--lc2' : '--lc'
  return { [`${p}-clair`]: clair, [`${p}-sombre`]: sombre, [`${p}-t-clair`]: texte } as CSSProperties
}
/** Couleur d'une ligne dans un dessin SVG (suit le thème). */
export const couleurClaire = (id: string) => styleLigne(id).couleur.clair

const E = 'var(--hill)'

function Motifs() {
  return (
    <defs>
      <pattern id="md-pt" width={7} height={7} patternUnits="userSpaceOnUse">
        <circle cx={1.8} cy={1.8} r={1.25} fill="var(--hill)" />
        <circle cx={5.3} cy={5.3} r={1.25} fill="var(--hill)" />
      </pattern>
      <pattern id="md-ry" width={8} height={8} patternUnits="userSpaceOnUse" patternTransform="rotate(-30)">
        <rect width={8} height={3.6} fill="var(--hill)" />
      </pattern>
      <pattern id="md-ry-c" width={8} height={8} patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
        <rect width={8} height={3.6} fill="var(--lc)" />
      </pattern>
    </defs>
  )
}

/** Dessin de la ville, en haut à droite : le Temple du Ciel à Pékin, un panda et un piment à Chengdu. */
export function ArtVille({ ville }: { ville: string }) {
  if (ville === 'pekin')
    return (
      <svg className="art-ville" width="112" height="106" viewBox="0 0 118 112" aria-hidden="true">
        <Motifs />
        <circle cx="84" cy="40" r="30" fill="var(--red)" />
        <path d="M59 6l3 6h-6z" fill={E} />
        <path d="M59 12C50 22 38 26 30 28H88C80 26 68 22 59 12Z" fill={E} />
        <rect x="38" y="28" width="42" height="9" fill="var(--red)" />
        <path d="M59 37C48 46 30 50 22 52H96C88 50 70 46 59 37Z" fill={E} />
        <rect x="31" y="52" width="56" height="10" fill="var(--red)" />
        <path d="M59 62C44 71 22 75 12 77H106C96 75 74 71 59 62Z" fill={E} />
        <rect x="22" y="77" width="74" height="12" fill="var(--red)" />
        <path d="M30 79v8M40 79v8M50 79v8M60 79v8M70 79v8M80 79v8M90 79v8" stroke={E} strokeWidth="2.5" />
        <rect x="4" y="89" width="110" height="7" fill={E} />
        <rect x="0" y="96" width="118" height="12" fill="url(#md-pt)" />
      </svg>
    )
  return (
    <svg className="art-ville" width="118" height="104" viewBox="0 0 124 110" aria-hidden="true">
      <Motifs />
      <path d="M0 108C20 70 40 60 62 78C80 60 104 64 124 96V110H0Z" fill="url(#md-ry)" />
      <circle cx="40" cy="22" r="11" fill="#131211" stroke={E} strokeWidth="2" />
      <circle cx="84" cy="22" r="11" fill="#131211" stroke={E} strokeWidth="2" />
      <ellipse cx="62" cy="48" rx="34" ry="30" fill="#fffdf7" stroke={E} strokeWidth="3" />
      <ellipse cx="49" cy="47" rx="9" ry="11" fill="#131211" transform="rotate(-25 49 47)" />
      <ellipse cx="75" cy="47" rx="9" ry="11" fill="#131211" transform="rotate(25 75 47)" />
      <circle cx="51" cy="46" r="3" fill="#fff" />
      <circle cx="73" cy="46" r="3" fill="#fff" />
      <ellipse cx="62" cy="60" rx="6" ry="4" fill="#131211" />
      <path d="M100 66C112 72 116 90 104 104C98 90 94 80 100 66Z" fill="var(--red)" />
      <path d="M100 66C99 60 103 56 108 56" stroke="#1f8a5b" strokeWidth="4" fill="none" strokeLinecap="round" />
    </svg>
  )
}
