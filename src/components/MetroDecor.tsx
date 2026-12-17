// Habillage du métro : une couleur et une forme par ligne, des petits dessins sur le thème de la ligne,
// un dessin par ville (voir design/metro.html, maquette validée).
// Les couleurs passent par des variables CSS (--lc, --lc-t, --lc2), claires ou sombres selon le thème.
import type { CSSProperties, ReactNode } from 'react'

export type Forme = 'vague' | 'escalier' | 'serpent'

type Couleur = { clair: string; sombre: string; /** texte posé sur la couleur, en clair */ texte: string }
const ROUGE: Couleur = { clair: '#e3261f', sombre: '#ff6a5f', texte: '#fff' }
const OR: Couleur = { clair: '#d99000', sombre: '#f5b921', texte: '#131211' }
const JADE: Couleur = { clair: '#1a7d52', sombre: '#55cf90', texte: '#fff' }
const INDIGO: Couleur = { clair: '#2b4db3', sombre: '#93a6ff', texte: '#fff' }
const TURQUOISE: Couleur = { clair: '#0b7f8c', sombre: '#3cc6d2', texte: '#fff' }
const ORANGE: Couleur = { clair: '#ef7d16', sombre: '#ff9a3d', texte: '#131211' }
const PRUNE: Couleur = { clair: '#c2387a', sombre: '#f07ab0', texte: '#fff' }

type Motif = keyof typeof MOTIFS
type Style = { couleur: Couleur; forme: Forme; motifs: Motif[] }

const STYLES: Record<string, Style> = {
  p1: { couleur: ROUGE, forme: 'serpent', motifs: ['bulles', 'maison', 'lanterne', 'theiere'] },
  p2: { couleur: OR, forme: 'vague', motifs: ['soleil', 'horloge', 'bol', 'lune'] },
  p3: { couleur: JADE, forme: 'escalier', motifs: ['velo', 'immeuble', 'panier', 'train'] },
  p4: { couleur: INDIGO, forme: 'serpent', motifs: ['livre', 'pinceau', 'mallette', 'horloge'] },
  p5: { couleur: TURQUOISE, forme: 'vague', motifs: ['ballon', 'nuage', 'parapluie', 'soleil'] },
  '1a': { couleur: ROUGE, forme: 'vague', motifs: ['maison', 'theiere', 'bol', 'lune'] },
  '1b': { couleur: ROUGE, forme: 'escalier', motifs: ['panier', 'bulles', 'telephone', 'parapluie'] },
  '2': { couleur: INDIGO, forme: 'serpent', motifs: ['livre', 'pinceau', 'horloge', 'bulles'] },
  '3': { couleur: ORANGE, forme: 'escalier', motifs: ['immeuble', 'mallette', 'telephone', 'train'] },
  '4': { couleur: JADE, forme: 'escalier', motifs: ['montagnes', 'bambou', 'feuille', 'soleil'] },
  '5': { couleur: PRUNE, forme: 'vague', motifs: ['telephone', 'train', 'immeuble', 'velo'] },
  '6': { couleur: OR, forme: 'serpent', motifs: ['lanterne', 'pagode', 'theiere', 'pinceau'] },
}
const PAR_DEFAUT: Style = { couleur: ROUGE, forme: 'serpent', motifs: ['lanterne'] }
export const styleLigne = (id: string): Style => STYLES[id] ?? PAR_DEFAUT

/** Variables CSS d'une ligne, à poser avec la classe `lc` (ou `lc2` pour l'autre ligne d'une correspondance). */
export function couleursLigne(id: string, autre = false): CSSProperties {
  const { clair, sombre, texte } = styleLigne(id).couleur
  const p = autre ? '--lc2' : '--lc'
  return { [`${p}-clair`]: clair, [`${p}-sombre`]: sombre, [`${p}-t-clair`]: texte } as CSSProperties
}
/** Couleur d'une ligne dans un dessin SVG (suit le thème). */
export const couleurClaire = (id: string) => styleLigne(id).couleur.clair

// ——— Petits dessins, chacun dans une case de 100 × 100 ———
// c : couleur de la ligne ; l'encre (var(--hill)) passe en crème en sombre.
const E = 'var(--hill)'
const F = 'var(--bg)'
const MOTIFS = {
  soleil: (
    <>
      <path d="M14 52A36 36 0 0 1 86 52Z" fill="var(--lc)" />
      <rect x="12" y="58" width="76" height="30" fill="url(#md-ry-c)" />
    </>
  ),
  lune: (
    <>
      <path d="M44 14a34 34 0 1 0 42 46a28 28 0 1 1-42-46z" fill={E} />
      <rect x="16" y="78" width="70" height="16" fill="url(#md-pt)" />
    </>
  ),
  bol: (
    <>
      <path d="M44 30L80 4M52 32L86 10" stroke={E} strokeWidth="4" strokeLinecap="round" />
      <path d="M18 44C26 30 30 44 38 30M42 44C50 30 54 44 62 30" stroke={E} strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <path d="M10 46H90C90 74 72 88 50 88C28 88 10 74 10 46Z" fill="var(--lc)" />
      <path d="M16 56H84" stroke={E} strokeWidth="3.5" />
    </>
  ),
  horloge: (
    <>
      <circle cx="50" cy="50" r="38" fill="url(#md-pt)" />
      <circle cx="50" cy="50" r="30" fill={F} stroke="var(--lc)" strokeWidth="8" />
      <path d="M50 30V50L64 58" stroke={E} strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  theiere: (
    <>
      <path d="M22 50C8 46 8 30 16 26" stroke={E} strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M78 54L96 34" stroke="var(--lc)" strokeWidth="9" strokeLinecap="round" />
      <ellipse cx="50" cy="60" rx="32" ry="26" fill="var(--lc)" />
      <path d="M30 38H70" stroke={E} strokeWidth="5" strokeLinecap="round" />
      <circle cx="50" cy="28" r="6" fill={E} />
      <rect x="18" y="62" width="64" height="12" fill="url(#md-pt)" />
    </>
  ),
  montagnes: (
    <>
      <path d="M2 86L40 14L62 50L76 32L100 86Z" fill="url(#md-ry-c)" />
      <path d="M40 14L51 34L40 31L33 37Z" fill={E} />
      <path d="M0 90H100" stroke="var(--lc)" strokeWidth="5" />
    </>
  ),
  bambou: (
    <>
      <path d="M40 100V8M62 100V0" stroke="var(--lc)" strokeWidth="9" strokeLinecap="round" />
      <path d="M34 30h12M34 62h12M56 20h12M56 52h12M56 84h12" stroke={F} strokeWidth="3.5" />
      <path d="M40 30C24 18 10 22 2 30C16 38 28 38 40 30ZM62 20C78 6 92 8 100 12C88 24 76 26 62 20ZM40 70C26 62 14 66 6 72C18 80 30 78 40 70Z" fill="var(--lc)" />
    </>
  ),
  feuille: (
    <>
      <path d="M16 86C10 40 46 10 92 12C92 58 62 92 16 86Z" fill="var(--lc)" />
      <path d="M16 86C38 62 58 42 82 22" stroke={F} strokeWidth="4" fill="none" strokeLinecap="round" />
      <circle cx="28" cy="28" r="16" fill="url(#md-pt)" />
    </>
  ),
  lanterne: (
    <>
      <path d="M50 0V12M50 88V100" stroke={E} strokeWidth="4" />
      <rect x="34" y="10" width="32" height="8" rx="2" fill={E} />
      <rect x="34" y="80" width="32" height="8" rx="2" fill={E} />
      <ellipse cx="50" cy="49" rx="38" ry="33" fill="var(--lc)" />
      <path d="M50 17V81M33 20C22 40 22 60 33 78M67 20C78 40 78 60 67 78" stroke={F} strokeWidth="3" fill="none" />
    </>
  ),
  pagode: (
    <>
      <path d="M50 2L54 12H46Z" fill={E} />
      <path d="M50 12C42 22 28 26 18 28H82C72 26 58 22 50 12Z" fill={E} />
      <rect x="28" y="28" width="44" height="12" fill="var(--lc)" />
      <path d="M50 40C38 50 20 54 8 56H92C80 54 62 50 50 40Z" fill={E} />
      <rect x="20" y="56" width="60" height="22" fill="var(--lc)" />
      <path d="M30 60v14M42 60v14M58 60v14M70 60v14" stroke={E} strokeWidth="3" />
      <rect x="4" y="78" width="92" height="6" fill={E} />
      <rect x="0" y="86" width="100" height="12" fill="url(#md-pt)" />
    </>
  ),
  livre: (
    <>
      <path d="M50 26C36 16 20 16 6 20V82C20 78 36 78 50 88C64 78 80 78 94 82V20C80 16 64 16 50 26Z" fill="var(--lc)" />
      <path d="M50 30C38 22 24 22 12 25V76C24 74 38 74 50 82C62 74 76 74 88 76V25C76 22 62 22 50 30Z" fill={F} />
      <path d="M50 30V82" stroke={E} strokeWidth="3" />
      <path d="M20 38H42M20 50H42M20 62H38M58 38H80M58 50H80M58 62H76" stroke={E} strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  pinceau: (
    <>
      <path d="M8 92C30 70 40 90 60 76" stroke={E} strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M90 6L52 52" stroke={E} strokeWidth="8" strokeLinecap="round" />
      <path d="M54 48C44 52 36 62 34 74C46 72 56 66 60 56Z" fill="var(--lc)" />
      <rect x="62" y="70" width="34" height="24" fill="url(#md-ry-c)" />
    </>
  ),
  mallette: (
    <>
      <path d="M36 30V20H64V30" stroke={E} strokeWidth="6" fill="none" strokeLinejoin="round" />
      <rect x="10" y="30" width="80" height="56" rx="8" fill="var(--lc)" />
      <path d="M10 52H90" stroke={E} strokeWidth="4" />
      <rect x="44" y="46" width="12" height="12" rx="2" fill={E} />
    </>
  ),
  immeuble: (
    <>
      <rect x="10" y="30" width="34" height="66" fill="url(#md-ry)" />
      <rect x="48" y="6" width="42" height="90" fill="var(--lc)" />
      <path d="M56 18h8M74 18h8M56 32h8M74 32h8M56 46h8M74 46h8M56 60h8M74 60h8M56 74h8M74 74h8" stroke={F} strokeWidth="6" />
      <path d="M0 97H100" stroke={E} strokeWidth="4" />
    </>
  ),
  velo: (
    <>
      <circle cx="24" cy="66" r="18" fill="none" stroke={E} strokeWidth="5" />
      <circle cx="76" cy="66" r="18" fill="none" stroke={E} strokeWidth="5" />
      <path d="M24 66L42 40H70L76 66M42 40L54 66H24M54 66L68 30M36 32H50M62 28H76" stroke="var(--lc)" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  panier: (
    <>
      <path d="M28 40C28 14 72 14 72 40" stroke={E} strokeWidth="5" fill="none" />
      <circle cx="40" cy="30" r="9" fill="var(--lc)" />
      <path d="M8 40H92L82 90H18Z" fill="var(--lc)" />
      <rect x="20" y="50" width="60" height="30" fill="url(#md-pt)" />
    </>
  ),
  train: (
    <>
      <rect x="18" y="8" width="64" height="74" rx="16" fill="var(--lc)" />
      <rect x="28" y="20" width="44" height="26" rx="5" fill={F} />
      <circle cx="34" cy="64" r="6" fill={E} />
      <circle cx="66" cy="64" r="6" fill={E} />
      <path d="M28 82L16 98M72 82L84 98M10 98H90" stroke={E} strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  telephone: (
    <>
      <rect x="26" y="10" width="44" height="84" rx="9" fill={E} />
      <rect x="31" y="20" width="34" height="58" rx="3" fill="var(--lc)" />
      <path d="M58 6H96V34H74L64 44V34H58Z" fill={F} stroke={E} strokeWidth="4" strokeLinejoin="round" />
      <path d="M66 17h22M66 25h14" stroke={E} strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  bulles: (
    <>
      <path d="M4 10H62V50H26L12 64V50H4Z" fill="var(--lc)" />
      <path d="M38 46H96V84H88V98L74 84H38Z" fill={F} stroke={E} strokeWidth="4" strokeLinejoin="round" />
      <path d="M14 24h38M14 36h26" stroke={F} strokeWidth="4" strokeLinecap="round" />
      <path d="M48 60h38M48 72h24" stroke={E} strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  maison: (
    <>
      <path d="M4 46L50 8L96 46Z" fill={E} />
      <rect x="16" y="46" width="68" height="46" fill="var(--lc)" />
      <rect x="42" y="62" width="16" height="30" fill={F} />
      <rect x="24" y="56" width="12" height="12" fill={F} />
      <rect x="64" y="56" width="12" height="12" fill={F} />
    </>
  ),
  nuage: (
    <>
      <path d="M22 56A18 18 0 0 1 30 22A24 24 0 0 1 74 26A16 16 0 0 1 80 56Z" fill="url(#md-pt)" />
      <path d="M30 66L24 82M50 66L44 82M70 66L64 82" stroke="var(--lc)" strokeWidth="5" strokeLinecap="round" />
    </>
  ),
  parapluie: (
    <>
      <path d="M6 50C6 22 28 8 50 8C72 8 94 22 94 50C86 44 76 44 72 50C66 44 56 44 50 50C44 44 34 44 28 50C24 44 14 44 6 50Z" fill="var(--lc)" />
      <path d="M50 50V84C50 94 36 94 36 84" stroke={E} strokeWidth="5" fill="none" strokeLinecap="round" />
    </>
  ),
  ballon: (
    <>
      <circle cx="50" cy="50" r="38" fill={F} stroke={E} strokeWidth="5" />
      <path d="M50 30L68 43L61 64H39L32 43Z" fill="var(--lc)" />
      <path d="M50 30V13M68 43L84 37M61 64L71 80M39 64L29 80M32 43L16 37" stroke={E} strokeWidth="3.5" />
    </>
  ),
} satisfies Record<string, ReactNode>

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

/** Dessins le long de la ligne, sur la droite : les motifs du thème, l'un après l'autre. */
export function DecorLigne({ ligne, hauteur }: { ligne: string; hauteur: number }) {
  const { motifs } = styleLigne(ligne)
  const n = Math.max(1, Math.floor((hauteur - 40) / 250))
  return (
    <svg className="plan-decor" width="120" height={hauteur} aria-hidden="true">
      <Motifs />
      {Array.from({ length: n }, (_, i) => (
        <g key={i} transform={`translate(${i % 2 ? 26 : 12} ${40 + i * 250}) scale(.86)`}>
          {MOTIFS[motifs[i % motifs.length]]}
        </g>
      ))}
    </svg>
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

/** Motifs (points, rayures) pour d'autres dessins du métro. */
export { Motifs as MotifsDecor }
