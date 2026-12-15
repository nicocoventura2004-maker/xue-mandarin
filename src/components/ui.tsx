// Petits composants d'affichage partagés.
import { useMemo, type ReactNode } from 'react'
import { pinyin } from 'pinyin-pro'
import type { Word } from '../data/hsk3'
import { joinSyllables, toneOf } from '../lib/pinyin'
import { speak } from '../lib/speech'
import { useStrokes } from '../lib/strokes'
import { Icon } from './icons'

/** Caractères au pinceau, dessinés trait par trait. `radical` met la clé de chacun en rouge. */
export function Brush({ text, size = 72, radical = false }: { text: string; size?: number; radical?: boolean }) {
  const data = useStrokes()
  return (
    <span className="brush" style={{ fontSize: size }} role="img" aria-label={text}>
      {[...text].map((c, i) => {
        const s = data?.[c]
        if (!s)
          return (
            <span key={i} className="brush-txt" style={{ visibility: data === undefined ? 'hidden' : undefined }}>
              {c}
            </span>
          )
        return (
          <svg key={i} viewBox="0 0 1024 1024" width="1em" height="1em" fill="currentColor">
            <g transform="translate(0,900) scale(1,-1)">
              {s.strokes.map((d, k) => (
                <path key={k} d={d} className={radical && s.radStrokes?.includes(k) ? 'rad' : undefined} />
              ))}
            </g>
          </svg>
        )
      })}
    </span>
  )
}

/** Un mot : au pinceau quand il est affiché en grand, en caractères d'imprimerie sinon. */
export function Hanzi({ word, size = 72, radical = false }: { word: Word; size?: number; radical?: boolean }) {
  if (size >= 40) return <Brush text={word.hanzi} size={size} radical={radical} />
  return (
    <span className="hanzi" style={{ fontSize: size }}>
      {word.hanzi}
    </span>
  )
}

/** Pinyin d'un mot, syllabes colorées par ton. */
export function Pinyin({ syl, size = 22, marks }: { syl: string[]; size?: number; marks?: (boolean | null)[] }) {
  const display = joinSyllables(syl)
  // Re-découpe l'affichage (avec apostrophes) en syllabes pour les colorer
  const parts: string[] = []
  let rest = display
  for (const s of syl) {
    const withApos = rest.startsWith("'") ? "'" + s : s
    parts.push(withApos)
    rest = rest.slice(withApos.length)
  }
  return (
    <span className="pinyin" style={{ fontSize: size }}>
      {parts.map((p, i) => (
        <span
          key={i}
          className={`t${toneOf(syl[i])}` + (marks?.[i] === false ? ' syl-bad' : marks?.[i] === true ? ' syl-ok' : '')}
        >
          {p}
        </span>
      ))}
    </span>
  )
}

export function AudioButton({ text, size = 48, label }: { text: string; size?: number; label?: string }) {
  return (
    <button
      className="audio-btn"
      style={{ width: size, height: size }}
      onClick={(e) => {
        e.stopPropagation()
        speak(text)
      }}
      aria-label={label ?? 'Écouter'}
    >
      <Icon name="speaker" size={size * 0.46} />
    </button>
  )
}

/** Phrase d'exemple : le mot étudié est surligné, pinyin et traduction sur demande. */
export function Example({ word, open }: { word: Word; open: boolean }) {
  const parts = useMemo(() => {
    const i = word.ex.indexOf(word.hanzi)
    if (i < 0) return [word.ex, '', '']
    return [word.ex.slice(0, i), word.hanzi, word.ex.slice(i + word.hanzi.length)]
  }, [word])
  const py = useMemo(() => {
    // Syllabe par syllabe, en fusionnant l'erhua (哪儿 → nǎr, pas nǎ ér)
    const parts: string[] = []
    const all = pinyin(word.ex, { type: 'all' })
    for (let i = 0; i < all.length; i++) {
      const t = all[i]
      const prev = parts.length - 1
      if (t.origin === '儿' && prev >= 0 && /[哪这那点会玩边]/.test(all[i - 1]?.origin ?? '')) {
        parts[prev] += 'r'
      } else parts.push(t.isZh ? t.pinyin : t.origin)
    }
    const raw = parts.join(' ')
    const PUNCT: Record<string, string> = { '，': ',', '。': '.', '！': ' !', '？': ' ?', '、': ',', '：': ' :', '；': ' ;' }
    const s = raw
      .replace(/\s*([，。！？、：；])\s*/g, (_, p: string) => PUNCT[p] + ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .replace(/([.!?]\s+)(\p{L})/gu, (_, a: string, b: string) => a + b.toUpperCase())
    return s.charAt(0).toUpperCase() + s.slice(1)
  }, [word])
  return (
    <div className="example">
      <div className="example-row">
        <p className="example-zh">
          {parts[0]}
          {parts[1] && <mark>{parts[1]}</mark>}
          {parts[2]}
        </p>
        <AudioButton text={word.ex} size={36} label="Écouter la phrase" />
      </div>
      {open && (
        <>
          <p className="example-py">{py}</p>
          <p className="example-fr">{word.exFr}</p>
        </>
      )}
    </div>
  )
}

export function Pill({ color, children }: { color: string; children: ReactNode }) {
  return (
    <span className="pill" style={{ ['--pill' as string]: color }}>
      {children}
    </span>
  )
}
