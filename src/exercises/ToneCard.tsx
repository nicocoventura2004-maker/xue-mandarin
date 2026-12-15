// Tons : écouter le mot et retrouver le ton de chaque syllabe. En mode silencieux, de mémoire, avec le mot écrit.
import { useEffect, useState } from 'react'
import type { Word } from '../data/hsk3'
import { AudioButton, Hanzi, Pinyin } from '../components/ui'
import { stripTones, toneOf, TONE_NAMES, type Tone } from '../lib/pinyin'
import { speak } from '../lib/speech'
import { FACET_INFO, getState } from '../lib/store'
import { Rating, type Grade } from '../lib/srs'
import { Prompt, ResultPanel, type Verdict } from './common'
import { noteState } from '../lib/feedback'

const TONS: Tone[] = [1, 2, 3, 4, 5]

/** Courbe du ton, de haut (y = 4) en bas (y = 20). */
const COURBE: Record<Tone, string> = {
  1: 'M4 6 L28 6',
  2: 'M4 16 L28 5',
  3: 'M4 10 Q12 22 20 16 T28 7',
  4: 'M4 5 L28 20',
  5: '',
}

function Courbe({ ton }: { ton: Tone }) {
  return (
    <svg className="ton-courbe" viewBox="0 0 32 24" width="32" height="24" aria-hidden>
      {ton === 5 ? <circle cx="16" cy="14" r="3.5" /> : <path d={COURBE[ton]} />}
    </svg>
  )
}

export function ToneCard({ word, cardKey, onGrade }: { word: Word; cardKey: string; onGrade: (g: Grade) => void }) {
  const [silencieux] = useState(() => getState().settings.silent)
  const attendus = word.syl.map(toneOf)
  const [choix, setChoix] = useState<(Tone | null)[]>(() => word.syl.map(() => null))
  const [actif, setActif] = useState(0)
  const [verdict, setVerdict] = useState<(Verdict & { perSyl: boolean[] }) | null>(null)
  const texte = word.tts ?? word.hanzi

  useEffect(() => {
    if (!silencieux) speak(texte)
  }, [texte, silencieux])

  useEffect(() => noteState({ tons: choix.join(','), attendu: attendus.join(','), resultat: verdict?.title ?? null }), [choix, verdict])

  function choisir(t: Tone) {
    if (verdict) return
    const next = choix.map((c, i) => (i === actif ? t : c))
    setChoix(next)
    const vide = next.findIndex((c, i) => c === null && i > actif)
    setActif(vide >= 0 ? vide : Math.max(0, next.findIndex((c) => c === null)))
  }

  function verifier() {
    const perSyl = attendus.map((t, i) => choix[i] === t)
    const justes = perSyl.filter(Boolean).length
    const faux = word.syl.filter((_, i) => !perSyl[i]).map((s) => `${s} : ${TONE_NAMES[toneOf(s)]}`)
    const v: Verdict =
      justes === word.syl.length
        ? { tone: 'good', title: 'Parfait !', detail: word.syl.join(' '), grade: Rating.Good }
        : justes > 0
          ? { tone: 'mid', title: 'Presque', detail: faux.join(' · '), grade: Rating.Hard }
          : { tone: 'bad', title: 'Pas tout à fait', detail: faux.join(' · '), grade: Rating.Again }
    setVerdict({ ...v, perSyl })
    if (!silencieux) speak(texte)
  }

  const complet = choix.every((c) => c !== null)

  return (
    <div className="card exercise ton-ex">
      <Prompt facet="Tons" color={FACET_INFO.pinyin.color}>
        {silencieux ? 'Quels sont les tons de ce mot ?' : 'Quel ton entends-tu ?'}
      </Prompt>

      <div className="ton-q">
        {silencieux || verdict ? (
          <>
            <Hanzi word={word} size={[...word.hanzi].length > 2 ? 64 : 88} />
            <div className="pinyin-fr">{word.fr}</div>
          </>
        ) : (
          <AudioButton text={texte} size={72} label="Réécouter" />
        )}
      </div>

      <div className="ton-syllabes">
        {word.syl.map((s, i) => (
          <button
            key={i}
            className={'ton-syl' + (i === actif && !verdict ? ' ton-actif' : '') + (verdict ? (verdict.perSyl[i] ? ' ton-ok' : ' ton-faux') : '')}
            onClick={() => !verdict && setActif(i)}
            aria-label={`Syllabe ${i + 1}`}
          >
            <span className="ton-lettres">{verdict ? s : stripTones(s)}</span>
            <span className="ton-choisi">{choix[i] ? <Courbe ton={choix[i]!} /> : '?'}</span>
          </button>
        ))}
      </div>

      {verdict ? (
        <div className="fade-in">
          <div className="answer-py center">
            <Pinyin syl={word.syl} size={30} marks={verdict.perSyl} />
            <AudioButton text={texte} />
          </div>
          <ResultPanel verdict={verdict} cardKey={cardKey} onGrade={onGrade} />
        </div>
      ) : (
        <>
          <div className="spacer" />
          <div className="ton-touches">
            {TONS.map((t) => (
              <button key={t} className="ton-touche" onClick={() => choisir(t)} aria-label={TONE_NAMES[t]}>
                <Courbe ton={t} />
                <span>{t === 5 ? 'neutre' : t}</span>
              </button>
            ))}
          </div>
          <button className="btn btn-primary btn-block" disabled={!complet} onClick={verifier}>
            Vérifier
          </button>
        </>
      )}
    </div>
  )
}
