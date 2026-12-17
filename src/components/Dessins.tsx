// Petits dessins du métro : chacun illustre une station, à côté de son nom (un bol pour « Manger et boire »).
// Case de 40 × 40, couleur de la ligne (--lc), encre (--ink) et fond (--bg) : ils suivent le thème clair ou sombre.
// Une station abstraite (« Pourquoi ? ») n'a pas de dessin.
import type { ReactNode } from 'react'

const C = 'var(--lc)'
const E = 'var(--ink)'
const F = 'var(--bg)'
const T = { stroke: E, strokeWidth: 2.6, strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' } as const
const TF = { stroke: F, strokeWidth: 2.4, strokeLinecap: 'round', fill: 'none' } as const

const D = {
  soleil: (
    <>
      <circle cx="20" cy="20" r="9" fill={C} />
      <path d="M20 3v5M20 32v5M3 20h5M32 20h5M8 8l3.5 3.5M28.5 28.5L32 32M32 8l-3.5 3.5M11.5 28.5L8 32" {...T} />
    </>
  ),
  soleilLevant: (
    <>
      <path d="M8 27a12 12 0 0 1 24 0z" fill={C} />
      <path d="M3 27h34M10 33h20M20 5v6M7 12l4 4M33 12l-4 4" {...T} />
    </>
  ),
  lune: (
    <>
      <path d="M25 4a16 16 0 1 0 11 23A13 13 0 1 1 25 4z" fill={C} />
      <circle cx="9" cy="9" r="2" fill={E} />
      <circle cx="15" cy="4" r="1.4" fill={E} />
    </>
  ),
  nuage: (
    <g fill={C}>
      <circle cx="13" cy="22" r="7" />
      <circle cx="22" cy="16" r="9" />
      <circle cx="30" cy="23" r="6" />
      <rect x="7" y="22" width="28" height="7" rx="3.5" />
    </g>
  ),
  meteo: (
    <>
      <circle cx="14" cy="14" r="8" fill={E} />
      <path d="M14 2v2M2 14h2M5.5 5.5l1.5 1.5" {...T} />
      <g fill={C}>
        <circle cx="18" cy="27" r="6" />
        <circle cx="26" cy="22" r="8" />
        <circle cx="32" cy="28" r="5" />
        <rect x="12" y="27" width="25" height="7" rx="3.5" />
      </g>
    </>
  ),
  pluie: (
    <>
      <g fill={C}>
        <circle cx="13" cy="17" r="7" />
        <circle cx="22" cy="11" r="9" />
        <circle cx="30" cy="18" r="6" />
        <rect x="7" y="17" width="28" height="7" rx="3.5" />
      </g>
      <path d="M13 29l-2 6M21 29l-2 6M29 29l-2 6" {...T} />
    </>
  ),
  flocon: <path d="M20 4v32M6 12l28 16M6 28l28-16M16 6l4 4 4-4M16 34l4-4 4 4" stroke={C} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />,
  feuille: (
    <>
      <path d="M7 33C5 15 18 6 34 6c0 17-10 29-27 27z" fill={C} />
      <path d="M7 33L26 14" {...TF} />
    </>
  ),
  fleur: (
    <>
      <path d="M20 26v12M20 33c-3-4-7-4-9-3M20 31c3-4 7-4 9-3" {...T} />
      <g fill={C}>
        <circle cx="20" cy="9" r="5.5" />
        <circle cx="28" cy="15" r="5.5" />
        <circle cx="25" cy="24" r="5.5" />
        <circle cx="15" cy="24" r="5.5" />
        <circle cx="12" cy="15" r="5.5" />
      </g>
      <circle cx="20" cy="17" r="4" fill={E} />
    </>
  ),
  arbre: (
    <>
      <rect x="17.5" y="24" width="5" height="13" fill={E} />
      <circle cx="20" cy="16" r="12" fill={C} />
      <path d="M14 14a6 6 0 0 1 6-6" {...TF} />
    </>
  ),
  montagne: (
    <>
      <path d="M2 35L15 10l8 13 4-6 11 18z" fill={C} />
      <path d="M15 10l5 9-5-2-4 3z" fill={E} />
    </>
  ),
  vagues: <path d="M3 14c4-4 7-4 11 0s7 4 11 0 7-4 11 0M3 23c4-4 7-4 11 0s7 4 11 0 7-4 11 0M3 32c4-4 7-4 11 0s7 4 11 0 7-4 11 0" stroke={C} strokeWidth="3.4" strokeLinecap="round" fill="none" />,
  panda: (
    <>
      <circle cx="10" cy="11" r="5" fill="#131211" stroke={E} strokeWidth="1.5" />
      <circle cx="30" cy="11" r="5" fill="#131211" stroke={E} strokeWidth="1.5" />
      <circle cx="20" cy="22" r="14" fill="#fffdf7" stroke={E} strokeWidth="2" />
      <ellipse cx="14" cy="21" rx="3.5" ry="4.5" fill="#131211" transform="rotate(-25 14 21)" />
      <ellipse cx="26" cy="21" rx="3.5" ry="4.5" fill="#131211" transform="rotate(25 26 21)" />
      <ellipse cx="20" cy="28" rx="3" ry="2" fill="#131211" />
    </>
  ),
  oiseau: (
    <>
      <path d="M5 25c0-8 7-13 15-13 6 0 9 3 11 6l6 1-6 3c-1 7-8 11-15 11-6 0-11-3-11-8z" fill={C} />
      <path d="M11 23c5 0 9 3 11 7-6 1-10-2-11-7z" fill={E} />
      <circle cx="26" cy="17" r="1.8" fill={E} />
    </>
  ),
  chat: (
    <>
      <path d="M8 18L9 5l9 7zM32 18L31 5l-9 7z" fill={C} />
      <circle cx="20" cy="23" r="13" fill={C} />
      <circle cx="15" cy="21" r="1.8" fill={E} />
      <circle cx="25" cy="21" r="1.8" fill={E} />
      <path d="M18 26l2 2 2-2M4 24l9 1M4 30l9-2M36 24l-9 1M36 30l-9-2" {...T} strokeWidth={1.8} />
    </>
  ),
  bol: (
    <>
      <path d="M14 16L29 3M18 17L33 6" {...T} />
      <path d="M4 19h32c0 9-7 16-16 16S4 28 4 19z" fill={C} />
      <path d="M8 23h24" {...TF} />
    </>
  ),
  raviolis: (
    <>
      <path d="M4 27c0-10 7-16 16-16s16 6 16 16z" fill={C} />
      <path d="M12 13c1 3 1 5 0 8M20 11v9M28 13c-1 3-1 5 0 8" {...TF} />
      <path d="M2 31h36" {...T} />
    </>
  ),
  casserole: (
    <>
      <path d="M16 12c0-4 3-6 4-9M23 12c0-4 3-6 4-9" {...T} strokeWidth={2} />
      <path d="M6 16h24v12a6 6 0 0 1-6 6H12a6 6 0 0 1-6-6z" fill={C} />
      <path d="M30 20h8M3 16h30" {...T} />
    </>
  ),
  theiere: (
    <>
      <path d="M8 21c-5 0-5 9 0 9" {...T} />
      <path d="M29 25l8-8" stroke={C} strokeWidth="4.5" strokeLinecap="round" />
      <ellipse cx="19" cy="26" rx="12" ry="9.5" fill={C} />
      <path d="M12 16h14" {...T} />
      <circle cx="19" cy="12" r="2.6" fill={E} />
    </>
  ),
  tasse: (
    <>
      <path d="M14 4c-2 3 2 4 0 7M20 4c-2 3 2 4 0 7" {...T} strokeWidth={2} />
      <path d="M6 15h22v9a10 10 0 0 1-10 10h-2A10 10 0 0 1 6 24z" fill={C} />
      <path d="M28 18h3a4 4 0 0 1 0 8h-3M4 37h26" {...T} />
    </>
  ),
  pomme: (
    <>
      <path d="M20 13c-4-3-14-2-14 9 0 8 6 15 10 15 2 0 3-1 4-1s2 1 4 1c4 0 10-7 10-15 0-11-10-12-14-9z" fill={C} />
      <path d="M20 13c0-4 1-7 4-9" {...T} />
      <path d="M23 8c3-3 7-3 9-1-3 3-6 3-9 1z" fill={E} />
    </>
  ),
  pasteque: (
    <>
      <path d="M3 15h34a17 17 0 0 1-34 0z" fill={C} />
      <path d="M7 15h26a13 13 0 0 1-26 0z" fill={F} />
      <path d="M10 15h20a10 10 0 0 1-20 0z" fill={C} opacity=".55" />
      <circle cx="15" cy="20" r="1.4" fill={E} />
      <circle cx="20" cy="23" r="1.4" fill={E} />
      <circle cx="25" cy="20" r="1.4" fill={E} />
    </>
  ),
  pain: (
    <>
      <path d="M5 23c0-8 7-13 15-13s15 5 15 13v10H5z" fill={C} />
      <path d="M13 17l3 6M20 15l2 7M27 17l1 6" {...TF} />
    </>
  ),
  gateau: (
    <>
      <path d="M14 12v8M20 10v10M26 12v8" {...T} />
      <circle cx="14" cy="8" r="2" fill={C} />
      <circle cx="20" cy="6" r="2" fill={C} />
      <circle cx="26" cy="8" r="2" fill={C} />
      <rect x="6" y="20" width="28" height="15" rx="2" fill={C} />
      <path d="M6 25c3 3 6 3 9 0s6-3 9 0 6 3 10 0" {...TF} />
    </>
  ),
  glace: (
    <>
      <path d="M12 21l8 17 8-17z" fill={E} />
      <circle cx="20" cy="14" r="10" fill={C} />
      <path d="M15 11a5 5 0 0 1 4-3" {...TF} />
    </>
  ),
  bouteille: (
    <>
      <path d="M16 3h8v7c4 2 6 5 6 9v16a2 2 0 0 1-2 2H12a2 2 0 0 1-2-2V19c0-4 2-7 6-9z" fill={C} />
      <rect x="10" y="20" width="20" height="8" fill={F} />
      <path d="M15 3h10" {...T} />
    </>
  ),
  verre: (
    <>
      <rect x="7" y="12" width="19" height="24" rx="2" fill={C} />
      <path d="M26 17h3a4 4 0 0 1 4 4v5a4 4 0 0 1-4 4h-3" {...T} />
      <g fill={F} stroke={E} strokeWidth="2">
        <circle cx="10" cy="11" r="4" />
        <circle cx="17" cy="9" r="5" />
        <circle cx="23" cy="11" r="4" />
      </g>
      <path d="M13 19v12M20 19v12" {...TF} />
    </>
  ),
  poisson: (
    <>
      <path d="M3 20c6-9 19-11 27 0-8 11-21 9-27 0z" fill={C} />
      <path d="M30 20l7-7v14z" fill={C} />
      <circle cx="11" cy="18" r="2" fill={E} />
      <path d="M19 14c2 4 2 8 0 12" {...TF} />
    </>
  ),
  panier: (
    <>
      <path d="M11 17c0-12 18-12 18 0" {...T} />
      <path d="M3 17h34l-4 18H7z" fill={C} />
      <path d="M13 22v8M20 22v8M27 22v8" {...TF} />
    </>
  ),
  sac: (
    <>
      <path d="M14 14v-3a6 6 0 0 1 12 0v3" {...T} />
      <path d="M7 14h26l2 22H5z" fill={C} />
      <circle cx="14" cy="19" r="1.6" fill={E} />
      <circle cx="26" cy="19" r="1.6" fill={E} />
    </>
  ),
  maison: (
    <>
      <path d="M3 20L20 5l17 15" {...T} strokeWidth={3} />
      <path d="M8 18L20 8l12 10v18H8z" fill={C} />
      <rect x="17" y="26" width="7" height="10" fill={F} />
    </>
  ),
  immeuble: (
    <>
      <rect x="9" y="4" width="22" height="32" fill={C} />
      <path d="M14 10h3M23 10h3M14 16h3M23 16h3M14 22h3M23 22h3M14 28h3M23 28h3" stroke={F} strokeWidth="3" />
      <path d="M3 37h34" {...T} />
    </>
  ),
  ecole: (
    <>
      <path d="M20 4v8" {...T} />
      <path d="M21 4h9l-2 3 2 3h-9z" fill={C} />
      <path d="M4 20l16-8 16 8z" fill={E} />
      <rect x="7" y="20" width="26" height="16" fill={C} />
      <rect x="17" y="26" width="6" height="10" fill={F} />
      <path d="M11 25h3M26 25h3" stroke={F} strokeWidth="3" />
    </>
  ),
  porte: (
    <>
      <rect x="10" y="4" width="20" height="32" rx="2" fill={C} />
      <circle cx="25" cy="21" r="2" fill={F} />
      <path d="M4 37h32" {...T} />
    </>
  ),
  escalier: <path d="M3 37V29h9v-8h8v-8h8V5h9v32z" fill={C} />,
  lit: (
    <>
      <path d="M5 9v27M35 23v13" {...T} strokeWidth={3} />
      <rect x="5" y="22" width="30" height="8" rx="2" fill={C} />
      <ellipse cx="13" cy="18" rx="5" ry="3.5" fill={F} stroke={E} strokeWidth="2" />
    </>
  ),
  canape: (
    <>
      <rect x="7" y="11" width="26" height="13" rx="4" fill={C} />
      <rect x="3" y="18" width="8" height="14" rx="3" fill={C} />
      <rect x="29" y="18" width="8" height="14" rx="3" fill={C} />
      <rect x="10" y="23" width="20" height="8" fill={C} stroke={F} strokeWidth="2" />
      <path d="M7 32v4M33 32v4" {...T} />
    </>
  ),
  carton: (
    <>
      <path d="M5 14l15-7 15 7v18l-15 6-15-6z" fill={C} />
      <path d="M5 14l15 7 15-7M20 21v17" {...T} strokeWidth={2} />
      <path d="M12 10l15 7" {...TF} strokeWidth={3} />
    </>
  ),
  balai: (
    <>
      <path d="M31 3L19 21" {...T} strokeWidth={3} />
      <path d="M15 18l10 6-5 13H5z" fill={C} />
      <path d="M10 32l5-8M15 34l4-8" {...TF} strokeWidth={1.8} />
    </>
  ),
  machine: (
    <>
      <rect x="7" y="4" width="26" height="32" rx="3" fill={C} />
      <circle cx="20" cy="23" r="8" fill={F} stroke={E} strokeWidth="2.4" />
      <path d="M16 25c2-2 5 1 8-1" {...T} strokeWidth={1.8} />
      <circle cx="12" cy="9" r="1.6" fill={E} />
      <circle cx="17" cy="9" r="1.6" fill={E} />
    </>
  ),
  frigo: (
    <>
      <rect x="9" y="3" width="22" height="34" rx="3" fill={C} />
      <path d="M9 15h22" stroke={F} strokeWidth="2.4" />
      <path d="M14 8v3M14 20v6" {...T} />
    </>
  ),
  ampoule: (
    <>
      <circle cx="20" cy="16" r="11" fill={C} />
      <rect x="15" y="25" width="10" height="9" rx="1.5" fill={E} />
      <path d="M17 38h6M16 14a4 4 0 0 1 4-4" {...T} />
      <path d="M16 14a4 4 0 0 1 4-4" {...TF} />
    </>
  ),
  horloge: (
    <>
      <circle cx="20" cy="20" r="15" fill={F} stroke={C} strokeWidth="5" />
      <path d="M20 11v9l6 4" {...T} />
    </>
  ),
  reveil: (
    <>
      <circle cx="9" cy="8" r="5" fill={C} />
      <circle cx="31" cy="8" r="5" fill={C} />
      <circle cx="20" cy="21" r="13" fill={F} stroke={C} strokeWidth="4.5" />
      <path d="M20 14v7l5 3M10 36l3-4M30 36l-3-4" {...T} />
    </>
  ),
  calendrier: (
    <>
      <rect x="5" y="8" width="30" height="28" rx="3" fill={F} stroke={E} strokeWidth="2.4" />
      <path d="M5 11a3 3 0 0 1 3-3h24a3 3 0 0 1 3 3v6H5z" fill={C} />
      <path d="M13 4v7M27 4v7" {...T} />
      <g fill={E}>
        <circle cx="12" cy="23" r="1.7" />
        <circle cx="20" cy="23" r="1.7" />
        <circle cx="28" cy="23" r="1.7" />
        <circle cx="12" cy="30" r="1.7" />
        <circle cx="20" cy="30" r="1.7" />
      </g>
    </>
  ),
  livre: (
    <>
      <path d="M20 10C14 6 8 6 3 8v26c5-2 11-2 17 2 6-4 12-4 17-2V8c-5-2-11-2-17 2z" fill={C} />
      <path d="M20 12c-4-3-9-3-13-2v20c4-1 9-1 13 2 4-3 9-3 13-2V10c-4-1-9-1-13 2z" fill={F} />
      <path d="M20 12v20M10 16h6M10 21h6M24 16h6M24 21h6" {...T} strokeWidth={1.8} />
    </>
  ),
  crayon: (
    <>
      <path d="M8 32l3-9L29 5l6 6-18 18z" fill={C} />
      <path d="M8 32l3-9 6 6z" fill={E} />
      <path d="M26 8l6 6" {...TF} />
    </>
  ),
  pinceau: (
    <>
      <path d="M33 4L18 20" {...T} strokeWidth={3.5} />
      <path d="M19 18c-5 2-10 8-11 15 7-1 12-5 13-12z" fill={C} />
      <path d="M4 37c6-2 10 1 16-1" {...T} strokeWidth={2} />
    </>
  ),
  palette: (
    <>
      <path d="M20 4C10 4 3 11 3 20c0 8 6 15 13 15 3 0 4-2 4-4s-2-3-2-5 2-3 4-3h6c6 0 9-3 9-8 0-6-8-11-17-11z" fill={C} />
      <circle cx="11" cy="17" r="2.8" fill={F} />
      <circle cx="18" cy="11" r="2.8" fill={E} />
      <circle cx="27" cy="12" r="2.8" fill={F} />
    </>
  ),
  tableau: (
    <>
      <rect x="4" y="5" width="32" height="22" rx="2" fill={E} />
      <path d="M9 12h12M9 18h18" stroke={C} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M10 27l-3 9M30 27l3 9" {...T} />
    </>
  ),
  cartable: (
    <>
      <path d="M15 12V8h10v4" {...T} />
      <rect x="6" y="12" width="28" height="24" rx="5" fill={C} />
      <path d="M6 21h28" stroke={E} strokeWidth="2.4" />
      <rect x="17" y="19" width="6" height="6" rx="1" fill={F} stroke={E} strokeWidth="2" />
    </>
  ),
  liste: (
    <>
      <rect x="7" y="6" width="26" height="31" rx="3" fill={F} stroke={E} strokeWidth="2.4" />
      <rect x="14" y="3" width="12" height="6" rx="2" fill={C} />
      <path d="M12 17l2 2 4-4M12 27l2 2 4-4" stroke={C} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M22 17h6M22 27h6" {...T} strokeWidth={2} />
    </>
  ),
  loupe: (
    <>
      <path d="M25 25l10 10" {...T} strokeWidth={4.5} />
      <circle cx="17" cy="17" r="12" fill={C} />
      <circle cx="17" cy="17" r="7.5" fill={F} />
    </>
  ),
  ordinateur: (
    <>
      <rect x="6" y="7" width="28" height="20" rx="2" fill={E} />
      <rect x="9" y="10" width="22" height="14" fill={C} />
      <path d="M2 32h36l-3-5H5z" fill={E} />
    </>
  ),
  telephone: (
    <>
      <rect x="11" y="3" width="18" height="34" rx="4" fill={E} />
      <rect x="14" y="8" width="12" height="22" rx="1" fill={C} />
      <circle cx="20" cy="33.5" r="1.4" fill={F} />
    </>
  ),
  tv: (
    <>
      <path d="M14 3l6 6 6-6" {...T} />
      <rect x="3" y="9" width="34" height="24" rx="3" fill={E} />
      <rect x="6" y="12" width="28" height="18" rx="2" fill={C} />
      <path d="M12 37h16" {...T} />
    </>
  ),
  clap: (
    <>
      <rect x="5" y="16" width="30" height="20" rx="2" fill={C} />
      <path d="M5 10l28-6 1.5 7-28 6z" fill={E} />
      <path d="M11 9l5 6M19 7l5 6M27 6l4 5" {...TF} />
    </>
  ),
  appareil: (
    <>
      <path d="M13 12l3-5h8l3 5z" fill={C} />
      <rect x="3" y="11" width="34" height="23" rx="4" fill={C} />
      <circle cx="20" cy="22" r="7.5" fill={F} stroke={E} strokeWidth="2.6" />
      <circle cx="31" cy="16" r="1.8" fill={E} />
    </>
  ),
  note: (
    <>
      <path d="M15 30V9l18-5v22" {...T} strokeWidth={3} />
      <path d="M15 14l18-5" {...T} strokeWidth={3} />
      <ellipse cx="10.5" cy="30" rx="5.5" ry="4.5" fill={C} />
      <ellipse cx="28.5" cy="26" rx="5.5" ry="4.5" fill={C} />
    </>
  ),
  haut_parleur: (
    <>
      <path d="M4 15h7l10-8v26l-10-8H4z" fill={C} />
      <path d="M26 14c3 3 3 9 0 12M30 10c5 5 5 15 0 20" {...T} />
    </>
  ),
  enveloppe: (
    <>
      <rect x="4" y="9" width="32" height="23" rx="2" fill={C} />
      <path d="M5 10l15 12 15-12" {...TF} strokeWidth={2.6} />
    </>
  ),
  carte: (
    <>
      <rect x="3" y="9" width="34" height="23" rx="3" fill={C} />
      <rect x="3" y="14" width="34" height="5" fill={E} />
      <rect x="8" y="23" width="8" height="5" rx="1" fill={F} />
    </>
  ),
  piece: (
    <>
      <circle cx="20" cy="20" r="15" fill={C} />
      <circle cx="20" cy="20" r="11" {...TF} strokeWidth={1.8} />
      <rect x="16" y="16" width="8" height="8" fill={F} />
    </>
  ),
  etiquette: (
    <>
      <path d="M4 18V5h13l19 19-13 13z" fill={C} />
      <circle cx="11" cy="12" r="2.6" fill={F} />
    </>
  ),
  ticket: (
    <>
      <path d="M3 12h34v5a3 3 0 0 0 0 6v5H3v-5a3 3 0 0 0 0-6z" fill={C} />
      <path d="M26 13v14" stroke={F} strokeWidth="2" strokeDasharray="2 2.5" />
      <path d="M8 18h12M8 23h8" {...TF} />
    </>
  ),
  valise: (
    <>
      <path d="M15 12V7h10v5" {...T} />
      <rect x="5" y="12" width="30" height="23" rx="3" fill={C} />
      <path d="M12 12v23M28 12v23" stroke={F} strokeWidth="2.6" />
    </>
  ),
  avion: <path d="M20 3c2 0 3 2 3 5v8l14 7v4l-14-4v7l4 3v3l-7-2-7 2v-3l4-3v-7L3 27v-4l14-7V8c0-3 1-5 3-5z" fill={C} />,
  train: (
    <>
      <rect x="9" y="3" width="22" height="28" rx="6" fill={C} />
      <rect x="12" y="7" width="16" height="10" rx="2" fill={F} />
      <circle cx="14.5" cy="24" r="2" fill={E} />
      <circle cx="25.5" cy="24" r="2" fill={E} />
      <path d="M13 31l-4 6M27 31l4 6" {...T} />
    </>
  ),
  bus: (
    <>
      <rect x="5" y="5" width="30" height="26" rx="4" fill={C} />
      <rect x="8" y="9" width="24" height="9" rx="1.5" fill={F} />
      <circle cx="12" cy="32" r="3.5" fill={E} />
      <circle cx="28" cy="32" r="3.5" fill={E} />
    </>
  ),
  voiture: (
    <>
      <path d="M3 28v-7l6-9h22l6 9v7z" fill={C} />
      <path d="M11 14h18l4 7H7z" fill={F} />
      <circle cx="11" cy="29" r="4" fill={E} />
      <circle cx="29" cy="29" r="4" fill={E} />
    </>
  ),
  velo: (
    <>
      <circle cx="10" cy="26" r="7" {...T} />
      <circle cx="30" cy="26" r="7" {...T} />
      <path d="M10 26l7-11h10l3 11M17 15l5 11H10M22 26l5-15M13 12h7M25 11h5" stroke={C} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </>
  ),
  bateau: (
    <>
      <path d="M20 4v20" {...T} />
      <path d="M21 6l11 16H21z" fill={E} />
      <path d="M3 25h34l-6 10H9z" fill={C} />
    </>
  ),
  feu: (
    <>
      <rect x="12" y="3" width="16" height="34" rx="5" fill={E} />
      <circle cx="20" cy="11" r="4" fill={C} />
      <circle cx="20" cy="20" r="4" fill={F} opacity=".5" />
      <circle cx="20" cy="29" r="4" fill={F} opacity=".5" />
    </>
  ),
  boussole: (
    <>
      <circle cx="20" cy="20" r="16" fill={F} stroke={E} strokeWidth="2.6" />
      <path d="M20 7l4.5 13h-9z" fill={C} />
      <path d="M20 33l-4.5-13h9z" fill={E} />
    </>
  ),
  pin: (
    <>
      <path d="M20 37c-7-9-12-15-12-21a12 12 0 0 1 24 0c0 6-5 12-12 21z" fill={C} />
      <circle cx="20" cy="16" r="4.5" fill={F} />
    </>
  ),
  direction: (
    <>
      <path d="M20 4v33" {...T} strokeWidth={3} />
      <path d="M8 8h22l5 5-5 5H8z" fill={C} />
      <path d="M32 20H10l-5 5 5 5h22z" fill={C} opacity=".65" />
    </>
  ),
  attention: (
    <>
      <path d="M20 4l17 31H3z" fill={C} strokeLinejoin="round" />
      <path d="M20 15v9" {...TF} strokeWidth={3.4} />
      <circle cx="20" cy="29.5" r="2" fill={F} />
    </>
  ),
  globe: (
    <>
      <circle cx="20" cy="20" r="16" fill={C} />
      <ellipse cx="20" cy="20" rx="7" ry="16" {...TF} strokeWidth={2} />
      <path d="M4 20h32M7 12h26M7 28h26" {...TF} strokeWidth={2} />
    </>
  ),
  journal: (
    <>
      <rect x="5" y="6" width="30" height="29" rx="2" fill={F} stroke={E} strokeWidth="2.4" />
      <rect x="9" y="10" width="22" height="6" fill={C} />
      <rect x="9" y="20" width="9" height="10" fill={C} />
      <path d="M22 21h9M22 25h9M22 29h6" {...T} strokeWidth={1.8} />
    </>
  ),
  manette: (
    <>
      <path d="M9 13h22c4 0 6 4 6 10s-2 10-5 10c-3 0-5-5-8-5h-8c-3 0-5 5-8 5s-5-4-5-10 2-10 6-10z" fill={C} />
      <path d="M12 18v8M8 22h8" {...TF} strokeWidth={2.8} />
      <circle cx="27" cy="19.5" r="2" fill={F} />
      <circle cx="31" cy="24" r="2" fill={F} />
    </>
  ),
  ballon: (
    <>
      <circle cx="20" cy="20" r="16" fill={F} stroke={E} strokeWidth="2.6" />
      <path d="M20 13l7 5-3 8h-8l-3-8z" fill={C} />
      <path d="M20 13V5M27 18l8-3M24 26l5 7M16 26l-5 7M13 18l-8-3" {...T} strokeWidth={2} />
    </>
  ),
  basket: (
    <>
      <circle cx="20" cy="20" r="16" fill={C} />
      <path d="M4 20h32M20 4v32M9 8c5 5 5 19 0 24M31 8c-5 5-5 19 0 24" {...T} strokeWidth={2} />
    </>
  ),
  raquette: (
    <>
      <path d="M22 24l13 13" {...T} strokeWidth={4} />
      <ellipse cx="15" cy="15" rx="10" ry="12" transform="rotate(-45 15 15)" fill={C} />
      <ellipse cx="15" cy="15" rx="6.5" ry="8.5" transform="rotate(-45 15 15)" fill={F} />
      <path d="M9 13l10 8M11 9l10 8M13 21l6-10" {...T} strokeWidth={1.4} />
    </>
  ),
  chaussure: (
    <>
      <path d="M3 30V13h9c2 5 6 7 11 8l9 3c3 1 5 3 5 6v1z" fill={C} />
      <rect x="3" y="30" width="34" height="5" rx="1" fill={E} />
      <path d="M13 18l3-2M15 22l3-2" {...TF} />
    </>
  ),
  tshirt: <path d="M14 5l-10 6 4 8 5-3v20h14V16l5 3 4-8-10-6c-1 3-4 5-6 5s-5-2-6-5z" fill={C} />,
  coupe: (
    <>
      <path d="M10 8H5c0 6 3 9 7 9M30 8h5c0 6-3 9-7 9" {...T} />
      <path d="M10 4h20v9a10 10 0 0 1-20 0z" fill={C} />
      <rect x="17.5" y="22" width="5" height="8" fill={E} />
      <rect x="11" y="30" width="18" height="6" rx="1.5" fill={E} />
    </>
  ),
  cible: (
    <>
      <circle cx="20" cy="20" r="16" fill={C} />
      <circle cx="20" cy="20" r="10.5" fill={F} />
      <circle cx="20" cy="20" r="5" fill={C} />
      <path d="M20 20L35 5M30 5h5v5" {...T} />
    </>
  ),
  etoile: <path d="M20 3l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill={C} strokeLinejoin="round" />,
  coeur: <path d="M20 35C8 26 4 20 4 13a8 8 0 0 1 16-3 8 8 0 0 1 16 3c0 7-4 13-16 22z" fill={C} />,
  bulles: (
    <>
      <path d="M3 5h23v15H12l-6 5v-5H3z" fill={C} />
      <path d="M16 17h21v14h-3v5l-6-5H16z" fill={F} stroke={E} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M8 11h13M21 23h11" {...TF} />
      <path d="M21 24h11" {...T} strokeWidth={2} />
    </>
  ),
  croix: <path d="M15 4h10v11h11v10H25v11H15V25H4V15h11z" fill={C} />,
  thermometre: (
    <>
      <path d="M16 25V8a4 4 0 0 1 8 0v17a7 7 0 1 1-8 0z" fill={F} stroke={E} strokeWidth="2.4" />
      <circle cx="20" cy="30" r="4.5" fill={C} />
      <path d="M20 14v14" stroke={C} strokeWidth="3.4" strokeLinecap="round" />
      <path d="M28 10h5M28 16h5" {...T} strokeWidth={2} />
    </>
  ),
  visage: (
    <>
      <circle cx="20" cy="20" r="16" fill={C} />
      <circle cx="14" cy="17" r="2.2" fill={E} />
      <circle cx="26" cy="17" r="2.2" fill={E} />
      <path d="M13 24c4 5 10 5 14 0" {...T} />
    </>
  ),
  brosse: (
    <>
      <rect x="3" y="24" width="24" height="5" rx="2.5" fill={C} />
      <rect x="24" y="22" width="13" height="8" rx="2" fill={C} />
      <path d="M26 19v-7M30 19v-7M34 19v-7" {...T} strokeWidth={2.2} />
    </>
  ),
  cadeau: (
    <>
      <path d="M20 11c-3-6-10-7-10-3s6 3 10 3c4 0 10 1 10-3s-7-3-10 3z" {...T} />
      <rect x="6" y="16" width="28" height="20" fill={C} />
      <rect x="4" y="11" width="32" height="6" fill={C} />
      <path d="M20 11v25" stroke={E} strokeWidth="4" />
    </>
  ),
  lanterne: (
    <>
      <path d="M20 2v5M20 35v4" {...T} />
      <rect x="14" y="6" width="12" height="4" rx="1" fill={E} />
      <rect x="14" y="31" width="12" height="4" rx="1" fill={E} />
      <ellipse cx="20" cy="20.5" rx="14" ry="12" fill={C} />
      <path d="M20 9v23M13 10c-4 7-4 14 0 21M27 10c4 7 4 14 0 21" {...TF} strokeWidth={1.8} />
    </>
  ),
  fleche: (
    <>
      <path d="M4 33l10-10 7 6 13-15" stroke={C} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M27 8h9v9z" fill={C} />
      <path d="M3 37h34" {...T} strokeWidth={2} />
    </>
  ),
  cle: (
    <>
      <circle cx="12" cy="20" r="8.5" fill={C} />
      <circle cx="11" cy="20" r="3" fill={F} />
      <path d="M20 20h16M30 20v6M35 20v5" stroke={C} strokeWidth="4" strokeLinecap="round" />
    </>
  ),
} satisfies Record<string, ReactNode>

export type Dessin = keyof typeof D

/** Le dessin de chaque station qui en a un (identifiant de la station → dessin). */
export const DESSIN_STATION: Record<string, Dessin> = {
  // Pékin, ligne 1 : moi et les autres
  'pk-bonjour': 'bulles',
  'pk-famille': 'maison',
  'pk-manger': 'bol',
  'pk-pays': 'globe',
  'pk-couple': 'coeur',
  'pk-tele': 'tv',
  'pk-cinema': 'clap',
  'pk-parler': 'bulles',
  'pk-animaux': 'chat',
  'pk-magasin': 'panier',
  'pk-apprendre': 'livre',
  'pk-jouer': 'ballon',
  'pk-maries': 'coeur',
  'pk-anniversaire': 'gateau',
  // Pékin, ligne 2 : la journée
  'pk-hier-demain': 'calendrier',
  'pk-heure': 'horloge',
  'pk-matin': 'soleilLevant',
  'pk-midi-soir': 'soleil',
  'pk-dormir': 'lit',
  'pk-lever': 'reveil',
  'pk-repas': 'bol',
  'pk-cuisine': 'casserole',
  'pk-nouilles': 'raviolis',
  'pk-marche': 'panier',
  'pk-pommes': 'pomme',
  'pk-the': 'theiere',
  'pk-viande': 'poisson',
  'pk-boissons': 'tasse',
  'pk-nuit': 'lune',
  // Pékin, ligne 3 : en ville
  'pk-vetements': 'tshirt',
  'pk-prix': 'etiquette',
  'pk-joli': 'fleur',
  'pk-couleurs': 'palette',
  'pk-ici': 'pin',
  'pk-chercher': 'loupe',
  'pk-librairie': 'livre',
  'pk-gauche-droite': 'direction',
  'pk-restaurant': 'bol',
  'pk-voiture': 'voiture',
  'pk-train': 'train',
  'pk-bus': 'bus',
  'pk-billets': 'ticket',
  'pk-a-pied': 'chaussure',
  'pk-direction': 'boussole',
  'pk-commerces': 'immeuble',
  'pk-entree': 'porte',
  'pk-rentrer': 'maison',
  'pk-monter': 'escalier',
  // Pékin, ligne 4 : école et travail
  'pk-ecoles': 'ecole',
  'pk-eleves': 'cartable',
  'pk-profs': 'tableau',
  'pk-lire': 'livre',
  'pk-question': 'bulles',
  'pk-ordinateur': 'ordinateur',
  'pk-travail': 'immeuble',
  'pk-telephone': 'telephone',
  'pk-ecrire': 'pinceau',
  'pk-rentree': 'ecole',
  'pk-cartable': 'cartable',
  'pk-sens': 'loupe',
  'pk-examen': 'liste',
  'pk-cadeau': 'cadeau',
  'pk-fatigue': 'lune',
  // Pékin, ligne 5 : loisirs, santé et météo
  'pk-voir': 'visage',
  'pk-chanter': 'note',
  'pk-meteo': 'meteo',
  'pk-pluie': 'pluie',
  'pk-malade': 'thermometre',
  'pk-hopital': 'croix',
  'pk-sport': 'chaussure',
  'pk-foot': 'ballon',
  'pk-basket': 'basket',
  'pk-natation': 'vagues',
  'pk-voyage': 'valise',
  'pk-nouvel-an': 'lanterne',
  'pk-ciel': 'nuage',
  'pk-sante': 'coeur',
  // Chengdu, ligne 1A : à la maison
  matin: 'reveil',
  'matin-2': 'brosse',
  corps: 'visage',
  'corps-2': 'chaussure',
  malade: 'thermometre',
  'malade-2': 'coeur',
  hopital: 'croix',
  maison: 'maison',
  'maison-2': 'immeuble',
  demenager: 'carton',
  'demenager-2': 'canape',
  menage: 'balai',
  'menage-2': 'machine',
  cuisine: 'bol',
  'cuisine-2': 'frigo',
  electricite: 'flocon',
  'electricite-2': 'ampoule',
  faim: 'pain',
  gouts: 'gateau',
  'gouts-2': 'glace',
  boissons: 'bouteille',
  'boissons-2': 'verre',
  perdu: 'pluie',
  'perdu-2': 'sac',
  preter: 'livre',
  'preter-2': 'ordinateur',
  // Chengdu, ligne 1B : les autres et les courses
  famille: 'maison',
  couple: 'coeur',
  marche: 'pasteque',
  'marche-2': 'piece',
  payer: 'panier',
  'payer-2': 'carte',
  restaurant: 'bol',
  'restaurant-2': 'sac',
  vetements: 'tshirt',
  essayer: 'chaussure',
  couleurs: 'palette',
  joie: 'visage',
  'peur-2': 'attention',
  amis: 'bulles',
  voisins: 'immeuble',
  'voisins-2': 'haut_parleur',
  habitudes: 'calendrier',
  'habitudes-2': 'horloge',
  weekend: 'soleil',
  'weekend-2': 'ballon',
  // Chengdu, ligne 2 : études
  classe: 'tableau',
  manuel: 'livre',
  'manuel-2': 'crayon',
  devoirs: 'liste',
  dictionnaire: 'loupe',
  'dictionnaire-2': 'crayon',
  langues: 'bulles',
  'langues-2': 'fleche',
  'matieres-2': 'ballon',
  ecole: 'ecole',
  comprendre: 'ampoule',
  solutions: 'cle',
  etranger: 'avion',
  'etranger-2': 'globe',
  vacances: 'soleil',
  'vacances-2': 'cartable',
  perseverer: 'montagne',
  'perseverer-2': 'etoile',
  bibliotheque: 'livre',
  // Chengdu, ligne 3 : travail
  collegues: 'immeuble',
  'collegues-2': 'bulles',
  reunion: 'calendrier',
  conges: 'soleil',
  taches: 'liste',
  'taches-2': 'horloge',
  courrier: 'enveloppe',
  banque: 'carte',
  problemes: 'attention',
  objectifs: 'cible',
  'objectifs-2': 'fleche',
  parcours: 'escalier',
  // Chengdu, ligne 4 : nature et environnement
  saisons: 'feuille',
  'saisons-2': 'flocon',
  temps: 'soleil',
  'temps-2': 'nuage',
  paysages: 'montagne',
  jardin: 'fleur',
  'jardin-2': 'arbre',
  animaux: 'panda',
  'animaux-2': 'chat',
  'ferme-2': 'oiseau',
  lune: 'lune',
  environnement: 'arbre',
  'environnement-2': 'coeur',
  // Chengdu, ligne 5 : société actuelle
  ville: 'immeuble',
  orientation: 'feu',
  'orientation-2': 'direction',
  'points-cardinaux': 'pin',
  'points-cardinaux-2': 'boussole',
  velo: 'velo',
  train: 'train',
  'train-2': 'horloge',
  avion: 'avion',
  'avion-2': 'valise',
  'voyage-2': 'bateau',
  telephone: 'telephone',
  internet: 'ordinateur',
  'internet-2': 'manette',
  infos: 'journal',
  'infos-2': 'tv',
  monde: 'globe',
  'monde-2': 'fleche',
  opinions: 'bulles',
  entraide: 'coeur',
  dates: 'calendrier',
  'dates-2': 'horloge',
  // Chengdu, ligne 6 : culture et traditions
  fetes: 'lanterne',
  'fetes-2': 'cadeau',
  artistes: 'palette',
  'artistes-2': 'note',
  photos: 'appareil',
  sport: 'ballon',
  'sport-2': 'raquette',
  competition: 'coupe',
  'competition-2': 'cible',
  'nord-sud': 'boussole',
  regions: 'pin',
  invite: 'theiere',
  'invite-2': 'bulles',
}

/** Petit dessin d'une station, ou rien si elle n'en a pas. */
export function DessinStation({ id }: { id: string }) {
  const d = DESSIN_STATION[id]
  if (!d) return null
  return (
    <svg className="dessin" width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
      {D[d]}
    </svg>
  )
}
