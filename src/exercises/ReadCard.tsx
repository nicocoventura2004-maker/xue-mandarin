// Lecture : voir les caractères, se souvenir du sens, puis se noter (Anki). Le son a sa propre carte (pinyin, tons).
import { useEffect, useState } from 'react'
import type { Word } from '../data/hsk3'
import { AudioButton, Example, Hanzi, Pinyin } from '../components/ui'
import { Tiger } from '../components/Tiger'
import { autoSpeak } from '../lib/speech'
import { FACET_INFO } from '../lib/store'
import { Rating, type Grade } from '../lib/srs'
import { GradeBar, Prompt } from './common'
import { noteState } from '../lib/feedback'

/** `verif` : mot présumé connu après le test de niveau, vérifié par un simple « je savais » ou non. */
export function ReadCard({ word, cardKey, onGrade, verif = false }: { word: Word; cardKey: string; onGrade: (g: Grade) => void; verif?: boolean }) {
  const [shown, setShown] = useState(false)

  useEffect(() => noteState({ reponseAffichee: shown }), [shown])

  useEffect(() => {
    if (shown) autoSpeak(word.tts ?? word.hanzi)
  }, [shown, word])

  return (
    <div className="card exercise" onClick={() => !shown && setShown(true)}>
      <Prompt facet={verif ? 'Vérification' : FACET_INFO.read.label} color={FACET_INFO.read.color}>
        Que veut dire ce mot ?
      </Prompt>
      <div className="big-hanzi">
        <Hanzi word={word} size={[...word.hanzi].length > 3 ? 76 : [...word.hanzi].length > 2 ? 96 : [...word.hanzi].length > 1 ? 128 : 190} radical={shown} />
      </div>
      {shown ? (
        <div className="answer fade-in">
          <div className="answer-fr">{word.fr}</div>
          <div className="answer-py">
            <Pinyin syl={word.syl} size={28} />
            <AudioButton text={word.tts ?? word.hanzi} />
          </div>
          <Example word={word} open />
          <div className="spacer" />
          {verif ? (
            <div className="verif-btns">
              <button className="btn btn-ghost" onClick={() => onGrade(Rating.Again)}>
                Je ne savais pas
              </button>
              <button className="btn btn-primary" onClick={() => onGrade(Rating.Good)}>
                Je savais
              </button>
            </div>
          ) : (
            <GradeBar cardKey={cardKey} onGrade={onGrade} />
          )}
        </div>
      ) : (
        <>
          <div className="spacer" />
          <div className="read-tiger">
            <Tiger mood="curieux" size={120} />
          </div>
          <button className="btn btn-primary btn-block" onClick={() => setShown(true)}>
            Afficher la réponse
          </button>
        </>
      )}
    </div>
  )
}
