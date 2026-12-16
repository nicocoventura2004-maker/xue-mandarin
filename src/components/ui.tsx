// Petits composants d'affichage partagés.
import { useMemo, type ReactNode } from 'react'
import type { Word } from '../data/hsk3'
import { morceauxChinois, phrasePinyin } from '../lib/phrase'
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

export function AudioButton({ text, voix, size = 48, label }: { text: string; voix?: string; size?: number; label?: string }) {
  return (
    <button
      className="audio-btn"
      style={{ width: size, height: size }}
      onClick={(e) => {
        e.stopPropagation()
        speak(text, voix)
      }}
      aria-label={label ?? 'Écouter'}
    >
      <Icon name="speaker" size={size * 0.46} />
    </button>
  )
}

/** Phrase chinoise avec son audio : `marks` surligne des mots, `open` montre pinyin et traduction. */
export function Phrase({ zh, fr, marks = [], open = true, voix }: { zh: string; fr: string; marks?: string[]; open?: boolean; voix?: string }) {
  const parts = useMemo(() => {
    if (!marks.length) return [zh]
    const sorted = [...marks].sort((a, b) => b.length - a.length)
    return zh.split(new RegExp(`(${sorted.join('|')})`))
  }, [zh, marks.join('|')])
  const py = useMemo(() => phrasePinyin(zh), [zh])
  return (
    <div className="example">
      <div className="example-row">
        <p className="example-zh">{parts.map((p, i) => (i % 2 ? <mark key={i}>{p}</mark> : p))}</p>
        <AudioButton text={zh} voix={voix} size={36} label="Écouter la phrase" />
      </div>
      {open && (
        <>
          <p className="example-py">{py}</p>
          <p className="example-fr">{fr}</p>
        </>
      )}
    </div>
  )
}

/** Texte français qui cite du chinois (explication de grammaire) : chaque mot chinois suivi de son pinyin. */
export function AvecPinyin({ texte }: { texte: string }) {
  const morceaux = useMemo(() => morceauxChinois(texte), [texte])
  return (
    <>
      {morceaux.map((m, i) =>
        m.py ? (
          <span key={i} className="cite-zh">
            <span lang="zh-CN">{m.txt}</span> <span className="cite-py">{m.py}</span>
          </span>
        ) : (
          m.txt
        ),
      )}
    </>
  )
}

/** Phrase d'exemple d'un mot, le mot étudié surligné. */
export function Example({ word, open }: { word: Word; open: boolean }) {
  return <Phrase zh={word.ex} fr={word.exFr} marks={[word.hanzi]} open={open} />
}

export function Pill({ color, children }: { color: string; children: ReactNode }) {
  return (
    <span className="pill" style={{ ['--pill' as string]: color }}>
      {children}
    </span>
  )
}
