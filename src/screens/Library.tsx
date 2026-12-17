// Lexique : deux onglets, les mots et la grammaire. Recherche, filtres et tri dans une barre qui reste en haut.
// Fiche d'un mot avec entraînement libre, fiche d'un point de grammaire avec la station où on l'apprend.
import { useEffect, useMemo, useState } from 'react'
import { WORD_BY_ID, WORDS, type Word } from '../data/hsk3'
import { GRAMMAIRE, POINT_BY_N, type PointGrammaire } from '../data/grammaire'
import { ARRET_BY_ID, LIGNE_BY_ID, LIGNES, VILLE_BY_ID } from '../data/metro'
import { Icon } from '../components/icons'
import { AudioButton, AvecPinyin, Example, Hanzi, Phrase, Pinyin } from '../components/ui'
import { StrokeWriter } from '../components/StrokeWriter'
import { Tiger } from '../components/Tiger'
import { estFait } from '../lib/metro'
import { joinSyllables, stripTones } from '../lib/pinyin'
import { formatInterval, introduce, markKnown, STATION_DU_POINT, wordLevel } from '../lib/srs'
import { cardKey, FACET_INFO, FACETS, useAppState, type AppState } from '../lib/store'
import { logAction, setWhere } from '../lib/feedback'

const LEVELS = ['Nouveau', 'En cours', 'Jeune', 'Solide']

type Onglet = 'mots' | 'grammaire'
type Niveau = 'tous' | '1' | '2' | '3'
type Etat = 'tous' | 'pas-vus' | 'vus' | 'solides'
type Tri = 'station' | 'az' | 'revoir' | 'recents'
type Choix = { onglet: Onglet; q: string; niveau: Niveau; etat: Etat; tri: Tri }

/** Gardé quand on change de page et qu'on revient au Lexique. */
let memo: Choix = { onglet: 'mots', q: '', niveau: 'tous', etat: 'tous', tri: 'station' }

/** Les stations dans l'ordre du métro : Pékin puis Chengdu, ligne après ligne. */
const ORDRE_STATIONS: string[] = [...new Set(LIGNES.flatMap((l) => l.arrets).filter((id) => ARRET_BY_ID[id].type === 'station'))]
const RANG_STATION: Record<string, number> = Object.fromEntries(ORDRE_STATIONS.map((id, i) => [id, i]))
const STATION_DU_MOT: Record<string, string> = Object.fromEntries(ORDRE_STATIONS.flatMap((id) => ARRET_BY_ID[id].words.map((w) => [w, id])))

/** « Pékin · ligne 2 » */
function ouEst(stationId: string): string {
  const a = ARRET_BY_ID[stationId]
  return `${VILLE_BY_ID[a.ville].nom} · ligne ${LIGNE_BY_ID[a.lignes[0]].code}`
}

const niveauDuPoint = (n: number): Niveau => (n > 2000 ? '2' : n > 1000 ? '1' : '3')
const pointVu = (s: AppState, n: number) => !!STATION_DU_POINT[n] && estFait(s, STATION_DU_POINT[n])

/** Prochaine révision d'un mot (le plus tôt de ses exercices déjà faits), ou rien s'il n'a jamais été révisé. */
function prochaineRevision(s: AppState, id: string): number {
  let min = Infinity
  for (const f of FACETS) {
    const c = s.cards[cardKey(id, f)]
    if (c && c.reps > 0 && c.due < min) min = c.due
  }
  return min
}

/** Titre sans les « …… » du début, pour le tri */
const sansSignes = (x: string) => x.replace(/^[^\p{L}]+/u, '')
const sansAccents = (x: string) => stripTones(x.toLowerCase())

type Groupe<T> = { id: string; titre?: string; sous?: string; items: T[] }

/** Range une liste par station, dans l'ordre du métro. Ce qui n'est dans aucune station va à la fin. */
function parStation<T>(items: T[], station: (x: T) => string | undefined): Groupe<T>[] {
  const groupes = new Map<string, T[]>()
  for (const x of items) {
    const st = station(x) ?? ''
    groupes.set(st, [...(groupes.get(st) ?? []), x])
  }
  return [...groupes.entries()]
    .sort(([a], [b]) => (RANG_STATION[a] ?? 1e9) - (RANG_STATION[b] ?? 1e9))
    .map(([st, list]) => (st ? { id: st, titre: ARRET_BY_ID[st].titre, sous: ouEst(st), items: list } : { id: 'autres', titre: 'Dans aucune station', items: list }))
}

export function Library() {
  const s = useAppState()
  const [choix, setChoix] = useState<Choix>(memo)
  const [open, setOpen] = useState<string | null>(null)
  const [point, setPoint] = useState<number | null>(null)
  const { onglet, q, niveau, etat, tri } = choix
  const change = (patch: Partial<Choix>) => setChoix((c) => (memo = { ...c, ...patch }))

  useEffect(() => {
    if (open) logAction(`fiche ${open}`)
    setWhere({ word: open ?? undefined, exercise: open ? 'Fiche du mot' : undefined, state: undefined })
  }, [open])
  useEffect(() => {
    if (point) logAction(`fiche de grammaire ${point}`)
    if (point) setWhere({ word: undefined, exercise: `Fiche de grammaire ${point}`, state: undefined })
  }, [point])

  const query = q.trim().toLowerCase()

  const mots = useMemo(() => {
    const list = WORDS.filter((w) => {
      if (niveau !== 'tous' && w.level !== niveau) return false
      const lvl = wordLevel(s, w.id)
      if (etat === 'pas-vus' && lvl > 0) return false
      if (etat === 'vus' && lvl === 0) return false
      if (etat === 'solides' && lvl < 3) return false
      if (!query) return true
      const py = joinSyllables(w.syl).toLowerCase()
      return w.hanzi.includes(query) || py.includes(query) || sansAccents(py).includes(sansAccents(query)) || w.fr.toLowerCase().includes(query)
    })
    if (tri === 'station') return parStation(list, (w) => STATION_DU_MOT[w.id])
    const tries =
      tri === 'az'
        ? [...list].sort((a, b) => sansAccents(joinSyllables(a.syl)).localeCompare(sansAccents(joinSyllables(b.syl))) || a.hanzi.localeCompare(b.hanzi))
        : tri === 'revoir'
          ? [...list].sort((a, b) => prochaineRevision(s, a.id) - prochaineRevision(s, b.id))
          : [...list].sort((a, b) => (s.introduced[b.id] ?? '').localeCompare(s.introduced[a.id] ?? ''))
    return [{ id: 'tous', items: tries }]
  }, [s, niveau, etat, tri, query])

  const points = useMemo(() => {
    const list = GRAMMAIRE.filter((p) => {
      if (niveau !== 'tous' && niveauDuPoint(p.n) !== niveau) return false
      const vu = pointVu(s, p.n)
      if ((etat === 'pas-vus' && vu) || ((etat === 'vus' || etat === 'solides') && !vu)) return false
      if (!query) return true
      const q2 = sansAccents(query)
      return [p.titre, p.explication, ...p.exemples.flatMap((e) => [e.zh, e.fr])].some((x) => x.toLowerCase().includes(query) || sansAccents(x).includes(q2))
    })
    if (tri === 'az') return [{ id: 'tous', items: [...list].sort((a, b) => sansSignes(a.titre).localeCompare(sansSignes(b.titre), 'fr')) }]
    return parStation(list, (p) => STATION_DU_POINT[p.n])
  }, [s, niveau, etat, tri, query])

  const nb = onglet === 'mots' ? mots.reduce((t, g) => t + g.items.length, 0) : points.reduce((t, g) => t + g.items.length, 0)

  return (
    <div className="screen library">
      <h1 className="screen-title">Lexique</h1>
      <div className="lex-barre">
        <div className="seg big lex-onglets">
          <button className={onglet === 'mots' ? 'on' : ''} onClick={() => change({ onglet: 'mots', tri: tri === 'revoir' || tri === 'recents' ? 'station' : tri })}>
            Vocabulaire
          </button>
          <button className={onglet === 'grammaire' ? 'on' : ''} onClick={() => change({ onglet: 'grammaire', tri: tri === 'revoir' || tri === 'recents' ? 'station' : tri, etat: etat === 'solides' ? 'vus' : etat })}>
            Grammaire
          </button>
        </div>
        <div className="search">
          <Icon name="search" size={18} />
          <input
            value={q}
            onChange={(e) => change({ q: e.target.value })}
            placeholder={onglet === 'mots' ? '汉字, pinyin ou français' : 'Chercher une règle'}
            enterKeyHint="search"
          />
          {q && (
            <button className="search-x" onClick={() => change({ q: '' })} aria-label="Effacer la recherche">
              <Icon name="close" size={16} />
            </button>
          )}
        </div>
        <div className="filtres">
          <select className={niveau !== 'tous' ? 'on' : ''} value={niveau} onChange={(e) => change({ niveau: e.target.value as Niveau })} aria-label="Niveau">
            <option value="tous">Niveau</option>
            <option value="1">HSK 1</option>
            <option value="2">HSK 2</option>
            <option value="3">HSK 3</option>
          </select>
          <select className={etat !== 'tous' ? 'on' : ''} value={etat} onChange={(e) => change({ etat: e.target.value as Etat })} aria-label="État">
            <option value="tous">Vus ou pas</option>
            <option value="vus">Déjà vus</option>
            <option value="pas-vus">Pas encore vus</option>
            {onglet === 'mots' && <option value="solides">Bien sus</option>}
          </select>
          <select className={tri !== 'station' ? 'on' : ''} value={tri} onChange={(e) => change({ tri: e.target.value as Tri })} aria-label="Ordre">
            <option value="station">Par station</option>
            <option value="az">{onglet === 'mots' ? 'De A à Z' : 'Par titre'}</option>
            {onglet === 'mots' && <option value="revoir">À revoir d'abord</option>}
            {onglet === 'mots' && <option value="recents">Derniers appris</option>}
          </select>
        </div>
      </div>
      <p className="muted small lex-nb">
        {nb} {onglet === 'mots' ? (nb > 1 ? 'mots' : 'mot') : nb > 1 ? 'points de grammaire' : 'point de grammaire'}
      </p>

      {onglet === 'mots' &&
        mots.map((g) => (
          <section key={g.id} className="lesson">
            {g.titre && <TeteGroupe titre={g.titre} sous={g.sous} />}
            <div className="word-list">
              {g.items.map((w) => {
                const lvl = wordLevel(s, w.id)
                return (
                  <button key={w.id} className="word-row" onClick={() => setOpen(w.id)}>
                    <span className="wr-hz">
                      <Hanzi word={w} size={26} />
                    </span>
                    <span className="wr-text">
                      <Pinyin syl={w.syl} size={15} />
                      <span className="wr-fr">{w.fr}</span>
                    </span>
                    <span className={`lvl lvl-${lvl}`} title={LEVELS[lvl]} />
                  </button>
                )
              })}
            </div>
          </section>
        ))}

      {onglet === 'grammaire' &&
        points.map((g) => (
          <section key={g.id} className="lesson">
            {g.titre && <TeteGroupe titre={g.titre} sous={g.sous} />}
            <div className="word-list">
              {g.items.map((p) => {
                const vu = pointVu(s, p.n)
                return (
                  <button key={p.n} className="word-row gram-row" onClick={() => setPoint(p.n)}>
                    <span className="wr-text">
                      <span className="gr-titre">
                        <AvecPinyin texte={p.titre} />
                      </span>
                      {g.id === 'tous' && STATION_DU_POINT[p.n] && <span className="wr-fr">{ARRET_BY_ID[STATION_DU_POINT[p.n]].titre}</span>}
                    </span>
                    <span className={`lvl ${vu ? 'lvl-3' : ''}`} title={vu ? 'Déjà vu' : 'Pas encore vu'} />
                  </button>
                )
              })}
            </div>
          </section>
        ))}

      {nb === 0 && (
        <div className="empty">
          <Tiger mood="curieux" size={120} />
          <p className="muted">{onglet === 'mots' ? 'Aucun mot trouvé.' : 'Aucun point de grammaire trouvé.'}</p>
        </div>
      )}
      {open && <WordSheet word={WORD_BY_ID[open]} onClose={() => setOpen(null)} />}
      {point !== null && <PointSheet point={POINT_BY_N[point]} onClose={() => setPoint(null)} />}
    </div>
  )
}

function TeteGroupe({ titre, sous }: { titre: string; sous?: string }) {
  return (
    <div className="lesson-head">
      <h2>{titre}</h2>
      {sous && <span className="muted small">{sous}</span>}
    </div>
  )
}

function PointSheet({ point: p, onClose }: { point: PointGrammaire; onClose: () => void }) {
  const s = useAppState()
  const station = STATION_DU_POINT[p.n]
  const vu = pointVu(s, p.n)
  return (
    <div className="sheet fade-in">
      <header className="sheet-head">
        <button className="icon-btn" onClick={onClose} aria-label="Retour">
          <Icon name="back" size={24} />
        </button>
        <span className="muted small">{vu ? 'Déjà vu' : 'Pas encore vu'}</span>
      </header>
      <div className="sheet-body gram">
        <div className="intro-badge">Grammaire · HSK {niveauDuPoint(p.n)}</div>
        <h1>
          <AvecPinyin texte={p.titre} />
        </h1>
        <p className="gram-txt">
          <AvecPinyin texte={p.explication} />
        </p>
        <div className="section-label">Exemples</div>
        {p.exemples.map((e) => (
          <Phrase key={e.zh} zh={e.zh} fr={e.fr} />
        ))}
        {station && (
          <>
            <div className="section-label">Où l'apprendre</div>
            <div className="status-list">
              <div className="status-row">
                <span>{ARRET_BY_ID[station].titre}</span>
                <span className="muted">{ouEst(station)}</span>
              </div>
            </div>
          </>
        )}
        <div className="section-label">Origine</div>
        <div className="word-source">
          <div>
            <span className={`status-badge st-${p.status === 'à relire' ? 'arelire' : p.status === 'sourcé' ? 'source' : p.status}`}>{p.status}</span>
            <span className="muted small">{STATUS_TEXT[p.status]}</span>
          </div>
          <div className="muted small">Point du programme officiel HSK 3.0 · {p.sources.map(sourceLabel).join(' · ')}</div>
        </div>
      </div>
    </div>
  )
}

function WordSheet({ word, onClose }: { word: Word; onClose: () => void }) {
  const s = useAppState()
  const chars = [...word.hanzi]
  const [ci, setCi] = useState(0)
  const [mode, setMode] = useState<'animate' | 'quiz'>('animate')
  const [nonce, setNonce] = useState(0)
  const [outline, setOutline] = useState(true)
  const [msg, setMsg] = useState('')
  const introduced = !!s.introduced[word.id]

  const statuses = useMemo(
    () =>
      FACETS.map((f) => {
        const c = s.cards[cardKey(word.id, f)]
        let text = 'pas encore vu'
        if (c && c.reps > 0) {
          const ms = c.due - Date.now()
          text = ms <= 0 ? 'à revoir maintenant' : `dans ${formatInterval(ms)}`
        } else if (c) text = 'à découvrir'
        return { f, text }
      }),
    [s.cards, word.id],
  )

  return (
    <div className="sheet fade-in">
      <header className="sheet-head">
        <button className="icon-btn" onClick={onClose} aria-label="Retour">
          <Icon name="back" size={24} />
        </button>
        <span className="muted small">{LEVELS[wordLevel(s, word.id)]}</span>
      </header>
      <div className="sheet-body">
        <div className="intro-top">
          <Hanzi word={word} size={chars.length > 3 ? 76 : chars.length > 2 ? 96 : 124} radical />
          <div className="intro-py">
            <Pinyin syl={word.syl} size={26} />
            <AudioButton text={word.tts ?? word.hanzi} size={44} />
          </div>
          <div className="intro-fr">{word.fr}</div>
        </div>

        <div className="section-label">
          Entraînement au tracé
          <span className="seg">
            {chars.map((c, i) => (
              <button key={i} className={i === ci ? 'on' : ''} onClick={() => setCi(i)}>
                {c}
              </button>
            ))}
          </span>
        </div>
        <div className="trace-area">
          <StrokeWriter
            key={`${ci}-${nonce}-${outline}`}
            char={chars[ci]}
            size={220}
            mode={mode}
            outline={outline}
            radical={mode === 'animate'}
            onQuizDone={(r) => setMsg(r.mistakes === 0 ? 'Parfait !' : `${r.mistakes} erreur${r.mistakes > 1 ? 's' : ''}`)}
          />
        </div>
        <div className="trace-tools">
          <button
            className="tool-btn"
            onClick={() => {
              setMsg('')
              setMode('animate')
              setNonce((n) => n + 1)
            }}
          >
            <Icon name="play" size={18} /> Animation
          </button>
          <button
            className="tool-btn"
            onClick={() => {
              setMsg('')
              setMode('quiz')
              setNonce((n) => n + 1)
            }}
          >
            <Icon name="pencil" size={18} /> Tracer
          </button>
          <button className={'tool-btn' + (outline ? ' on' : '')} onClick={() => setOutline((o) => !o)}>
            <Icon name="eye" size={18} /> Modèle
          </button>
        </div>
        {msg && <p className="center ok-msg">{msg}</p>}

        <div className="section-label">Exemple</div>
        <Example word={word} open />

        <div className="section-label">Révisions</div>
        <div className="status-list">
          {statuses.map(({ f, text }) => (
            <div key={f} className="status-row">
              <span className="dot" style={{ background: FACET_INFO[f].color }} />
              <span>{FACET_INFO[f].label}</span>
              <span className="muted">{text}</span>
            </div>
          ))}
        </div>

        <div className="section-label">Origine</div>
        <WordSource word={word} />

        {!introduced && (
          <div className="intro-actions">
            <button className="btn btn-ghost" onClick={() => markKnown(word.id)}>
              Je le connais déjà
            </button>
            <button className="btn btn-primary" onClick={() => introduce(word.id)}>
              Ajouter aux révisions
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

const STATUS_TEXT: Record<Word['status'], string> = {
  sourcé: 'Sourcé : tiré de dictionnaires et de phrases publiés',
  relu: 'Rédigé par IA, puis relu et vérifié par IA',
  'à relire': 'Rédigé par IA, pas encore vérifié',
  douteux: 'Douteux : à vérifier, signale-le si tu vois une erreur',
}

function sourceLabel(s: string): string {
  if (s === 'cfdict') return 'traduction : CFDICT'
  if (s === 'ia') return 'rédigé par IA'
  const t = s.match(/^tatoeba:(\d+)$/)
  return t ? `exemple : Tatoeba n° ${t[1]}` : s
}

function WordSource({ word }: { word: Word }) {
  return (
    <div className="word-source">
      <div>
        <span className={`status-badge st-${word.status === 'à relire' ? 'arelire' : word.status === 'sourcé' ? 'source' : word.status}`}>{word.status}</span>
        <span className="muted small">{STATUS_TEXT[word.status]}</span>
      </div>
      <div className="muted small">
        {word.level ? `HSK 3.0 niveau ${word.level}` : 'Plus au programme du HSK 3.0'} · {word.sources.map(sourceLabel).join(' · ')}
      </div>
    </div>
  )
}
