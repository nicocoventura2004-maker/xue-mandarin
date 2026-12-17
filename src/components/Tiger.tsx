// Xiǎo Hǔ 小虎, la mascotte : un petit tigre dessiné en vectoriel et animé en CSS (voir « Tigre » dans styles.css).
// Sa queue est la flamme de la série de jours.
import { useEffect, useRef, useState } from 'react'

export type Mood = 'content' | 'curieux' | 'ruse' | 'fache' | 'triste' | 'dort'

const R = 'var(--tiger)'
const K = '#131211'
const C = '#f3eee2'

function Eye({ x, dx = 0, dy = 0, r = 13 }: { x: number; dx?: number; dy?: number; r?: number }) {
  return (
    <>
      <circle cx={x} cy={90} r={r} fill="#fff" />
      <circle cx={x + dx} cy={90 + dy} r={r * 0.56} fill={K} />
      <circle cx={x + dx + 2.4} cy={90 + dy - 2.6} r={2} fill="#fff" />
    </>
  )
}

function Arc({ x, up = false }: { x: number; up?: boolean }) {
  return <path d={`M${x - 12} 91 q12 ${up ? -16 : 12} 24 0`} fill="none" stroke={K} strokeWidth={5.5} strokeLinecap="round" />
}

const EYES: Record<Mood, React.ReactNode> = {
  content: (
    <>
      <Arc x={68} up />
      <Arc x={132} up />
    </>
  ),
  curieux: (
    <>
      <Eye x={68} dx={3} dy={-3} r={15} />
      <Eye x={132} dx={3} dy={-3} r={15} />
    </>
  ),
  ruse: (
    <>
      <Eye x={68} dx={4} dy={1} />
      <Arc x={132} />
    </>
  ),
  fache: (
    <>
      <Eye x={68} dx={3} dy={3} />
      <Eye x={132} dx={-3} dy={3} />
    </>
  ),
  triste: (
    <>
      <Eye x={68} dy={4} />
      <Eye x={132} dy={4} />
    </>
  ),
  dort: (
    <>
      <Arc x={68} />
      <Arc x={132} />
    </>
  ),
}

const MOUTHS: Record<Mood, React.ReactNode> = {
  content: (
    <>
      <path d="M83 118 q17 5 34 0 q-2 22 -17 22 q-15 0 -17 -22" fill={K} />
      <path d="M91 133 q9 -7 18 0 q-4 7 -9 7 q-5 0 -9 -7" fill={R} />
    </>
  ),
  curieux: <ellipse cx={100} cy={126} rx={6} ry={7} fill={K} />,
  ruse: <path d="M82 120 q9 10 18 1 q10 10 22 -5" fill="none" stroke={K} strokeWidth={4.5} strokeLinecap="round" />,
  fache: (
    <>
      <path d="M80 131 q20 -18 40 0 z" fill={K} />
      <path d="M87 127 l4 8 l4 -10 z M113 127 l-4 8 l-4 -10 z" fill="#fff" />
    </>
  ),
  triste: <path d="M86 130 q14 -13 28 0" fill="none" stroke={K} strokeWidth={4.5} strokeLinecap="round" />,
  dort: <ellipse cx={100} cy={125} rx={5} ry={4} fill={K} />,
}

/** Fêtes de fin (voir lib/fete.ts) : le tigre danse, tourne, fait du kung-fu… */
export type Fete = 'danse' | 'pirouette' | 'kungfu' | 'petards' | 'lanternes'

export function Tiger({ mood, size = 150, flame = true, fete }: { mood: Mood; size?: number; flame?: boolean; fete?: Fete }) {
  const [pokes, setPokes] = useState(0)
  const [cross, setCross] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])

  // On peut le toucher : il saute, et il boude si on insiste
  function poke() {
    const n = pokes + 1
    setPokes(n)
    if (n % 5 === 0) {
      setCross(true)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setCross(false), 1800)
    }
  }

  const m = cross ? 'fache' : mood
  const up = m === 'content'
  const open = m === 'curieux' || m === 'fache' || m === 'triste' || m === 'ruse'

  return (
    <svg className={`tiger tg-${m}${fete && !cross ? ` tg-fete tg-f-${fete}` : ''}`} width={size} height={size * 1.1} viewBox="0 0 220 242" aria-hidden="true" onClick={poke}>
      <g key={pokes} className={pokes ? 'tg-poke' : undefined}>
        <g className="tg-all">
          <g className="tg-tail">
            <path d="M140 212 C190 222 204 186 186 162" fill="none" stroke={R} strokeWidth={17} strokeLinecap="round" />
            <path d="M168.6 204 L173 219.5 M181.5 195 L195.5 204.6" stroke={K} strokeWidth={7} />
            <g className="tg-flame">
              <path d="M186 172 C164 160 170 138 182 124 C183 134 190 133 190 112 C210 128 214 160 186 172Z" fill={flame ? '#f5b921' : '#8b8478'} />
              <path d="M187 168 C176 161 179 150 187 142 C196 151 198 163 187 168Z" fill="#fff" />
            </g>
          </g>
          {up && (
            <>
              <path className="tg-arm-l" d="M62 168 C34 164 22 146 20 128" fill="none" stroke={R} strokeWidth={23} strokeLinecap="round" />
              <path className="tg-arm-r" d="M138 168 C158 164 160 150 162 136" fill="none" stroke={R} strokeWidth={23} strokeLinecap="round" />
            </>
          )}
          <g className="tg-body">
            <path d="M58 150 C44 190 48 226 62 228 L138 228 C152 226 156 190 142 150Z" fill={R} />
            <path d="M78 160 C70 190 76 216 100 216 C124 216 130 190 122 160Z" fill={C} />
            <path d="M50 186 l19 5 l-20 7z M51 206 l17 2 l-15 8z M150 186 l-19 5 l20 7z M149 206 l-17 2 l15 8z" fill={K} />
            {!up && <path d="M66 172 q-4 22 12 30 M134 172 q4 22 -12 30" stroke={R} strokeWidth={20} strokeLinecap="round" fill="none" />}
          </g>
          <rect x={54} y={214} width={38} height={20} rx={10} fill={R} />
          <rect x={108} y={214} width={38} height={20} rx={10} fill={R} />
          <path d="M67 222v9 M78 222v9 M121 222v9 M132 222v9" stroke={K} strokeWidth={3} strokeLinecap="round" />
          <g className="tg-head">
            <g className="tg-ear">
              <path d="M28 52 C20 12 34 2 46 8 C60 14 70 24 76 34 Z" fill={R} />
              <path d="M38 44 C34 22 40 16 46 19 C54 23 60 30 64 36Z" fill={K} />
            </g>
            <path d="M172 52 C180 12 166 2 154 8 C140 14 130 24 124 34Z" fill={R} />
            <path d="M162 44 C166 22 160 16 154 19 C146 23 140 30 136 36Z" fill={K} />
            <path
              d="M100 22 C150 22 184 52 182 94 L194 104 L179 110 L186 124 L168 124 C154 144 130 152 100 152 C70 152 46 144 32 124 L14 124 L21 110 L6 104 L18 94 C16 52 50 22 100 22Z"
              fill={R}
            />
            <path d="M22 84 l24 6 l-25 7z M27 108 l19 -1 l-15 10z M178 84 l-24 6 l25 7z M173 108 l-19 -1 l15 10z" fill={K} />
            <path d="M84 36 h32 M87 48 h26 M82 61 h36 M100 36 v25" stroke={K} strokeWidth={6.5} strokeLinecap="round" />
            <ellipse cx={100} cy={121} rx={35} ry={25} fill={C} />
            <path d="M90 103 h20 q-2 11 -10 12 q-8 -1 -10 -12z" fill={K} />
            {MOUTHS[m]}
            <g className={open ? 'tg-eyes' : undefined}>{EYES[m]}</g>
            {m === 'fache' && <path d="M50 70 L86 84 M150 70 L114 84" stroke={K} strokeWidth={8} strokeLinecap="round" />}
            {m === 'triste' && (
              <>
                <path d="M52 80 L80 71 M148 80 L120 71" stroke={K} strokeWidth={5.5} strokeLinecap="round" />
                <path className="tg-tear" d="M143 106 q10 14 0 19 q-10 -5 0 -19" fill="#fff" />
              </>
            )}
          </g>
          {m === 'dort' && (
            <g className="tg-z" fill="currentColor">
              <text x={176} y={52} fontSize={26}>
                z
              </text>
              <text x={194} y={28} fontSize={34}>
                z
              </text>
            </g>
          )}
        </g>
      </g>
    </svg>
  )
}
