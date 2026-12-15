// Décors : soleil rouge et collines à motifs.
const dots = (id: string) => (
  <pattern id={id} width={9} height={9} patternUnits="userSpaceOnUse">
    <rect width={9} height={9} fill="var(--paper)" />
    <circle cx={2.2} cy={2.2} r={1.5} fill="var(--hill)" />
    <circle cx={6.7} cy={6.7} r={1.5} fill="var(--hill)" />
  </pattern>
)
const stripes = (id: string) => (
  <pattern id={id} width={9} height={9} patternUnits="userSpaceOnUse" patternTransform="rotate(28)">
    <rect width={9} height={9} fill="var(--paper)" />
    <rect width={9} height={4.6} fill="var(--hill)" />
  </pattern>
)

/** Accueil : le soleil monte avec les minutes travaillées (sun entre 0 et 1). */
export function HomeScenery({ sun }: { sun: number }) {
  return (
    <svg className="scenery" viewBox="0 0 375 470" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <defs>
        {dots('h-dots')}
        {stripes('h-stripes')}
      </defs>
      <circle className="sun" cx={238} cy={215} r={112} fill="var(--red)" style={{ transform: `translateY(${-70 * Math.max(0, Math.min(1, sun))}px)` }} />
      <path d="M-400 250 C-300 190 -90 370 0 262 C60 190 120 190 190 250 S320 300 375 232 C430 164 620 190 800 290 V470 H-400Z" fill="url(#h-dots)" />
      <path d="M120 330 C200 230 290 220 375 290 C460 360 640 380 800 330 V470 H120Z" fill="url(#h-stripes)" />
      <path d="M-400 350 C-300 390 -80 370 0 320 C80 270 150 300 230 350 S340 370 375 356 C480 314 620 330 800 380 V470 H-400Z" fill="var(--ground)" />
    </svg>
  )
}

export function SummaryScenery() {
  return (
    <svg className="scenery" viewBox="0 0 375 300" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <defs>{stripes('s-stripes')}</defs>
      <path d="M170 200 C250 80 320 80 375 120 C450 175 620 190 800 120 V300 H170Z" fill="url(#s-stripes)" />
      <path d="M-400 150 C-300 190 -110 200 0 140 C90 90 190 105 250 150 S330 182 375 178 C500 166 640 190 800 170 V300 H-400Z" fill="var(--ground)" />
    </svg>
  )
}
