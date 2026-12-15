// Question à choix : reconnaître un mot (écrit ou entendu), le retrouver, ou compléter une phrase.
import { useEffect, useState } from 'react'
import { AudioButton, Hanzi, Phrase } from '../components/ui'
import { POINT_BY_N, TROU } from '../data/grammaire'
import type { Word } from '../data/hsk3'
import type { Arret } from '../data/metro'
import { noteState } from '../lib/feedback'
import { choixPour, melange, sensCourt } from '../lib/metro'
import { joinSyllables } from '../lib/pinyin'
import { autoSpeak, canSpeak } from '../lib/speech'
import { Rating } from '../lib/srs'
import { useAppState } from '../lib/store'
import { Prompt, ResultPanel, type Verdict } from './common'

type Option = { id: string; label: string; ok: boolean }

function Choices({ options, picked, onPick, big = false }: { options: Option[]; picked: string | null; onPick: (o: Option) => void; big?: boolean }) {
  return (
    <div className={'choices' + (big ? ' choices-big' : '') + (options.length === 3 && options.every((o) => o.label.length < 4) ? ' choices-3' : '')}>
      {options.map((o) => (
        <button
          key={o.id}
          disabled={picked !== null}
          lang={big ? 'zh' : undefined}
          className={'choice' + (picked === null ? '' : o.ok ? ' ok' : o.id === picked ? ' ko' : ' off')}
          onClick={() => onPick(o)}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}

const verdictDe = (ok: boolean, detail?: string): Verdict =>
  ok ? { tone: 'good', title: 'Bien vu !', detail, grade: Rating.Good } : { tone: 'bad', title: 'Pas tout à fait', detail, grade: Rating.Again }

export function WordChoice({ word, arret, type, onDone }: { word: Word; arret: Arret; type: 'sens' | 'ecoute' | 'retrouver'; onDone: (ok: boolean) => void }) {
  const { silent } = useAppState().settings
  // Sans le son, l'écoute devient une question de lecture. Le choix est fait une fois, à l'affichage.
  const [mode] = useState(() => (type === 'ecoute' && (silent || !canSpeak()) ? 'sens' : type))
  const [options] = useState<Option[]>(() =>
    choixPour(word, arret).map((w) => ({ id: w.id, label: mode === 'retrouver' ? w.hanzi : sensCourt(w), ok: w.id === word.id })),
  )
  const [picked, setPicked] = useState<string | null>(null)
  const son = word.tts ?? word.hanzi
  const ok = picked === word.id

  useEffect(() => {
    if (mode === 'ecoute') autoSpeak(son)
  }, [mode, son])
  useEffect(() => noteState({ question: mode, choix: options.map((o) => o.label), reponse: picked }), [mode, options, picked])

  const consigne = { sens: 'Que veut dire ce mot ?', ecoute: 'Écoute : que veut dire ce mot ?', retrouver: 'Quel mot veut dire :' }[mode]
  return (
    <div className="card exercise">
      <Prompt facet={{ sens: 'Sens', ecoute: 'Écoute', retrouver: 'Caractères' }[mode]} color="var(--c-read)">
        {consigne}
      </Prompt>
      <div className="choice-q">
        {mode === 'retrouver' ? (
          <div className="choice-fr">{word.fr}</div>
        ) : mode === 'ecoute' && picked === null ? (
          <AudioButton text={son} size={104} />
        ) : (
          <Hanzi word={word} size={[...word.hanzi].length > 3 ? 64 : [...word.hanzi].length > 2 ? 84 : 108} radical={picked !== null} />
        )}
      </div>
      <Choices
        options={options}
        picked={picked}
        big={mode === 'retrouver'}
        onPick={(o) => {
          setPicked(o.id)
          if (mode !== 'ecoute') autoSpeak(son)
        }}
      />
      {picked !== null && <ResultPanel verdict={verdictDe(ok, `${word.hanzi} ${joinSyllables(word.syl)} : ${word.fr}`)} onGrade={() => onDone(ok)} />}
    </div>
  )
}

/** Phrase à compléter d'un point de grammaire. */
export function GapChoice({ n, onDone }: { n: number; onDone: (ok: boolean) => void }) {
  const { exercice, titre } = POINT_BY_N[n]
  const [options] = useState<Option[]>(() => melange(exercice.choix.map((label, i) => ({ id: label, label, ok: i === 0 }))))
  const [picked, setPicked] = useState<string | null>(null)
  const ok = picked === exercice.choix[0]
  const complete = exercice.phrase.replace(TROU, exercice.choix[0])
  const [avant, apres] = exercice.phrase.split(TROU)

  useEffect(() => noteState({ grammaire: n, reponse: picked }), [n, picked])

  return (
    <div className="card exercise">
      <Prompt facet="Grammaire" color="var(--c-pinyin)">
        Complète la phrase
      </Prompt>
      {picked === null ? (
        <div className="gap">
          <p className="gap-zh">
            {avant}
            <span className="gap-hole" aria-label="trou" />
            {apres}
          </p>
          <p className="example-fr">{exercice.fr}</p>
        </div>
      ) : (
        <Phrase zh={complete} fr={exercice.fr} marks={[exercice.choix[0]]} />
      )}
      <Choices
        options={options}
        picked={picked}
        big
        onPick={(o) => {
          setPicked(o.id)
          autoSpeak(complete)
        }}
      />
      {picked !== null && <ResultPanel verdict={verdictDe(ok, titre)} onGrade={() => onDone(ok)} />}
    </div>
  )
}
