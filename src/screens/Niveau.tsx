// Test de niveau : 40 mots des niveaux 1 et 2 (20 par niveau), un tri si le score est moyen, puis quelques caractères à tracer.
import { useEffect, useMemo, useState } from 'react'
import type { Word } from '../data/hsk3'
import { Icon } from '../components/icons'
import { Hanzi } from '../components/ui'
import { Tiger } from '../components/Tiger'
import { FeedbackButton } from '../components/Feedback'
import { Choices, type Option } from '../exercises/ChoiceCard'
import { TraceCard } from '../exercises/TraceCard'
import { Prompt } from '../exercises/common'
import { logAction, setPage } from '../lib/feedback'
import { sensCourt } from '../lib/metro'
import {
  bilanNiveau,
  classer,
  enregistrerTest,
  NIVEAUX,
  reporterTest,
  restants,
  score,
  suite,
  tirerTest,
  VERIFS_PAR_JOUR,
  type NiveauHSK,
  type Resultat,
} from '../lib/niveau'
import { Rating } from '../lib/srs'
import { getState } from '../lib/store'

type Phase = { nom: 'intro' } | { nom: 'mots'; i: number } | { nom: 'tri'; niveau: NiveauHSK } | { nom: 'ecriture'; i: number } | { nom: 'fin' }

export function NiveauTest({ onExit }: { onExit: () => void }) {
  const [test] = useState(() => tirerTest(getState()))
  const [phase, setPhase] = useState<Phase>({ nom: 'intro' })
  const [mots, setMots] = useState<Record<string, boolean>>({})
  const [tri, setTri] = useState<Resultat['tri']>({})
  const [ecriture, setEcriture] = useState<Record<string, boolean>>({})
  const [bilan, setBilan] = useState<ReturnType<typeof classer> | null>(null)

  const total = test.questions.length + test.ecriture.length
  const fait = Object.keys(mots).length + Object.keys(ecriture).length
  useEffect(() => setPage('Test de niveau', { state: { etape: phase.nom, reponses: fait } }), [phase.nom, fait])

  /** Après les mots : trier les niveaux au score moyen, puis l'écriture. */
  function apresMots(m: Record<string, boolean>, deja: NiveauHSK[] = []) {
    const aTrier = NIVEAUX.find((n) => !deja.includes(n) && suite(score(m, n).ok, score(m, n).total) === 'tri' && restants(getState(), n, m).length)
    if (aTrier) setPhase({ nom: 'tri', niveau: aTrier })
    else if (test.ecriture.length) setPhase({ nom: 'ecriture', i: 0 })
    else terminer(m, tri, {})
  }

  function terminer(m: Record<string, boolean>, t: Resultat['tri'], e: Record<string, boolean>) {
    const r = { mots: m, tri: t, ecriture: e }
    setBilan(classer(getState(), r))
    enregistrerTest(r)
    logAction(`test de niveau : ${score(m, '1').ok}/${score(m, '1').total}, ${score(m, '2').ok}/${score(m, '2').total}`)
    setPhase({ nom: 'fin' })
  }

  return (
    <div className="session">
      <header className="session-top">
        <button className="icon-btn" onClick={onExit} aria-label="Quitter le test">
          <Icon name="close" size={22} />
        </button>
        <div className="session-bar">
          <div className="session-bar-fill" style={{ width: `${(fait / Math.max(1, total)) * 100}%` }} />
        </div>
        <FeedbackButton />
      </header>
      <main className="session-main" key={phase.nom + ('i' in phase ? phase.i : 'niveau' in phase ? phase.niveau : '')}>
        {phase.nom === 'intro' && (
          <div className="card exercise niveau-intro">
            <Tiger mood="curieux" size={120} />
            <h2>Test de niveau</h2>
            <p>Environ 5 minutes pour savoir ce que tu connais déjà des niveaux 1 et 2. Les stations de Pékin que tu connais seront marquées connues.</p>
            <ul>
              <li>{test.questions.length} mots : choisis leur sens.</li>
              {test.ecriture.length > 0 && <li>{test.ecriture.length} mots à tracer de mémoire.</li>}
              <li>Si tu ne sais pas, dis-le : deviner fausserait le résultat.</li>
            </ul>
            <div className="spacer" />
            <button className="btn btn-primary btn-block" onClick={() => (test.questions.length ? setPhase({ nom: 'mots', i: 0 }) : apresMots({}))}>
              Commencer
            </button>
            <button
              className="btn btn-ghost btn-block"
              onClick={() => {
                reporterTest()
                onExit()
              }}
            >
              Plus tard
            </button>
          </div>
        )}

        {phase.nom === 'mots' && (
          <QuestionSens
            q={test.questions[phase.i]}
            n={phase.i}
            total={test.questions.length}
            onDone={(ok) => {
              const m = { ...mots, [test.questions[phase.i].word.id]: ok }
              setMots(m)
              if (phase.i + 1 < test.questions.length) setPhase({ nom: 'mots', i: phase.i + 1 })
              else apresMots(m)
            }}
          />
        )}

        {phase.nom === 'tri' && (
          <Tri
            niveau={phase.niveau}
            mots={restants(getState(), phase.niveau, mots)}
            onDone={(aApprendre) => {
              const t = { ...tri, [phase.niveau]: aApprendre }
              setTri(t)
              const deja = Object.keys(t) as NiveauHSK[]
              const suivant = NIVEAUX.find((n) => !deja.includes(n) && suite(score(mots, n).ok, score(mots, n).total) === 'tri' && restants(getState(), n, mots).length)
              if (suivant) setPhase({ nom: 'tri', niveau: suivant })
              else if (test.ecriture.length) setPhase({ nom: 'ecriture', i: 0 })
              else terminer(mots, t, {})
            }}
          />
        )}

        {phase.nom === 'ecriture' && (
          <>
            {phase.i === 0 && (
              <p className="niveau-note">
                Écriture : trace ces mots de mémoire.{' '}
                <button className="link-btn" onClick={() => terminer(mots, tri, {})}>
                  Passer
                </button>
              </p>
            )}
            <TraceCard
              word={test.ecriture[phase.i]}
              cardKey={`${test.ecriture[phase.i].id}:niveau`}
              memoire
              onGrade={(g) => {
                const e = { ...ecriture, [test.ecriture[phase.i].id]: g >= Rating.Good }
                setEcriture(e)
                if (phase.i + 1 < test.ecriture.length) setPhase({ nom: 'ecriture', i: phase.i + 1 })
                else terminer(mots, tri, e)
              }}
            />
          </>
        )}

        {phase.nom === 'fin' && bilan && <Fin bilan={bilan} onExit={onExit} />}
      </main>
    </div>
  )
}

function QuestionSens({ q, n, total, onDone }: { q: { word: Word; choix: Word[] }; n: number; total: number; onDone: (ok: boolean) => void }) {
  const [picked, setPicked] = useState<string | null>(null)
  const options: Option[] = useMemo(() => q.choix.map((w) => ({ id: w.id, label: sensCourt(w), ok: w.id === q.word.id })), [q])
  const len = [...q.word.hanzi].length
  // Après un choix, la bonne réponse s'affiche un instant, puis le mot suivant
  useEffect(() => {
    if (picked === null) return
    const t = setTimeout(() => onDone(picked === q.word.id), 900)
    return () => clearTimeout(t)
  }, [picked])
  return (
    <div className="card exercise">
      <Prompt facet={`Niveau ${q.word.level} · ${n + 1}/${total}`} color="var(--c-read)">
        Que veut dire ce mot ?
      </Prompt>
      <div className="choice-q">
        <Hanzi word={q.word} size={len > 3 ? 64 : len > 2 ? 84 : 108} />
      </div>
      <Choices options={options} picked={picked} onPick={(o) => setPicked(o.id)} />
      <button className="btn btn-ghost btn-block" disabled={picked !== null} onClick={() => onDone(false)}>
        Je ne sais pas
      </button>
    </div>
  )
}

function Tri({ niveau, mots, onDone }: { niveau: NiveauHSK; mots: Word[]; onDone: (aApprendre: string[]) => void }) {
  const [inconnus, setInconnus] = useState<Set<string>>(new Set())
  const basculer = (id: string) =>
    setInconnus((s) => {
      const n = new Set(s)
      if (n.has(id)) n.delete(id)
      else n.add(id)
      return n
    })
  return (
    <div className="card exercise">
      <Prompt facet={`Niveau ${niveau}`} color="var(--c-read)">
        Touche les mots que tu ne connais pas
      </Prompt>
      <p className="niveau-note">Les autres seront vérifiés peu à peu, {VERIFS_PAR_JOUR} par jour, dans tes révisions.</p>
      <div className="tri-grille">
        {mots.map((w) => (
          <button key={w.id} lang="zh" className={'tri-mot' + ([...w.hanzi].length > 2 ? ' long' : '') + (inconnus.has(w.id) ? ' on' : '')} onClick={() => basculer(w.id)} aria-pressed={inconnus.has(w.id)}>
            {w.hanzi}
          </button>
        ))}
      </div>
      <button className="btn btn-primary btn-block tri-ok" onClick={() => onDone(mots.filter((w) => inconnus.has(w.id)).map((w) => w.id))}>
        Valider{inconnus.size ? ` (${inconnus.size} à apprendre)` : ''}
      </button>
    </div>
  )
}

const PHRASE: Record<ReturnType<typeof suite>, string> = {
  connu: 'les autres mots du niveau sont présumés connus',
  tri: 'tu as trié les autres mots',
  apprendre: 'tu les apprendras dans les stations de Pékin',
}

function Fin({ bilan, onExit }: { bilan: ReturnType<typeof classer>; onExit: () => void }) {
  const s = bilan.scores!
  const connus = Object.keys(bilan.connus).length
  const stations = bilanNiveau(getState())
  return (
    <div className="card exercise niveau-intro">
      <Tiger mood="content" size={120} />
      <h2>Test terminé</h2>
      <ul>
        <li>
          Niveau 1 : <b>{s.mots1}/20</b>, {PHRASE[suite(s.mots1)]}.
        </li>
        <li>
          Niveau 2 : <b>{s.mots2}/20</b>, {PHRASE[suite(s.mots2)]}.
        </li>
        {s.ecritureTotal > 0 && (
          <li>
            Écriture : <b>
              {s.ecriture}/{s.ecritureTotal}
            </b>{' '}
            mots bien tracés.
          </li>
        )}
      </ul>
      <p>
        <b>{connus}</b> mots présumés connus : {VERIFS_PAR_JOUR} par jour seront vérifiés dans tes révisions.
      </p>
      {stations && (
        <p>
          <b>{stations.stations}</b> stations de Pékin sur {stations.total} sont marquées connues : le trajet les saute. Les autres t’attendent sur le plan.
        </p>
      )}
      <p className="muted small">Tu peux refaire le test dans les Réglages.</p>
      <div className="spacer" />
      <button className="btn btn-primary btn-block" onClick={onExit}>
        Terminer
      </button>
    </div>
  )
}
