// Le plan du métro : une ville (Pékin ou Chengdu), une ligne à la fois, ses stations de haut en bas.
import { useEffect, useRef, useState } from 'react'
import { Tiger } from '../components/Tiger'
import { WORD_BY_ID } from '../data/hsk3'
import { ARRET_BY_ID, LIGNE_BY_ID, LIGNES, VILLE_BY_ID, VILLES, type Arret, type Ligne, type VilleId } from '../data/metro'
import { avancement, estConnue, estFait, estOuvert, ligneAvant, prochain, trajetDuJour } from '../lib/metro'
import { joinSyllables } from '../lib/pinyin'
import { setState, useAppState, type AppState } from '../lib/store'

// Dessin, en pixels : trois colonnes, des virages à 45°
const COLONNES = [26, 82, 138]
const SERPENT = [0, 0, 1, 2, 2, 1]
const PAS = 92
const TIGRE = 92
const VIRAGE = 16

type Point = { arret: Arret; x: number; y: number }

function placer(l: Ligne, courant: string | undefined): { points: Point[]; hauteur: number } {
  let y = 34
  const points = l.arrets.map((id, i) => {
    const p = { arret: ARRET_BY_ID[id], x: COLONNES[SERPENT[i % SERPENT.length]], y }
    y += PAS + (id === courant ? TIGRE : 0) // place du tigre sous la station en cours
    return p
  })
  return { points, hauteur: y - PAS + 60 }
}

/** Le virage se fait juste avant la station d'arrivée, pour laisser la place aux noms. */
function trace(points: Point[]): string {
  return points
    .map((p, i) => {
      if (!i) return `M${p.x} ${p.y}`
      const q = points[i - 1]
      const bas = p.y - VIRAGE
      return p.x === q.x ? `V${p.y}` : `V${bas - Math.abs(p.x - q.x)}L${p.x} ${bas}V${p.y}`
    })
    .join('')
}

const sousTitre = (a: Arret, ligne: Ligne) => {
  if (a.type === 'terminus') return 'Test de la ligne'
  if (a.type === 'correspondance') return `Vers la ligne ${LIGNE_BY_ID[a.lignes.find((l) => l !== ligne.id)!].code}, facultatif`
  const nom = WORD_BY_ID[a.words[0]]
  return `${nom.hanzi} ${joinSyllables(nom.syl)}`
}

function carte(s: AppState, a: Arret, l: Ligne): { sur: string; note?: string; bouton?: string } {
  const fait = s.stations[a.id]
  if (s.lesson?.station === a.id) return { sur: 'Leçon en cours', bouton: 'Reprendre' }
  if (fait) return { sur: `Terminée, ${fait.good} sur ${fait.total}`, bouton: 'Refaire' }
  if (estConnue(s, a.id)) return { sur: 'Connue, d’après ton test de niveau', bouton: 'La faire quand même' }
  if (estOuvert(s, a)) return { sur: a.type === 'correspondance' ? 'Correspondance, facultative' : a.type === 'terminus' ? 'Test de la ligne' : 'Prochaine station', bouton: 'Monter' }
  if (a.type === 'correspondance') {
    const avant = a.lignes.map((id) => LIGNE_BY_ID[id]).map((x) => x.arrets[x.arrets.indexOf(a.id) - 1])
    return { sur: 'Pas encore ouverte', note: `Après : ${avant.filter((id) => !estFait(s, id)).map((id) => ARRET_BY_ID[id].titre).join(' et ')}` }
  }
  const avant = ligneAvant(s, l)
  if (avant) return { sur: 'Pas encore ouverte', note: `D’abord : finir la ligne ${avant.code}` }
  return { sur: 'Pas encore ouverte', note: `D’abord : ${prochain(s, l)?.titre}` }
}

// Dernière ligne regardée et station touchée, pour retrouver le plan comme on l'a laissé
// en revenant d'une autre page. Gardées tant que l'app reste ouverte.
let vu: { ligne: string; choisi: string | null; faites: number } | null = null

export function Metro({ onStation, onReviser }: { onStation: (id: string) => void; onReviser: (id: string) => void }) {
  const s = useAppState()
  const faites = Object.keys(s.stations).length
  // Une station finie depuis : on garde la ligne si elle a encore une station à faire, pas la station touchée.
  const garde = vu && LIGNE_BY_ID[vu.ligne]?.ville === s.ville && (vu.faites === faites || prochain(s, LIGNE_BY_ID[vu.ligne])) ? vu : null
  const [ligneId, setLigneId] = useState(() => {
    if (garde) return garde.ligne
    const t = trajetDuJour(s)
    return t?.ville === s.ville ? t.lignes[0] : LIGNES.find((l) => l.ville === s.ville)!.id
  })
  const ligne = LIGNE_BY_ID[ligneId]
  const ville = VILLE_BY_ID[ligne.ville]
  // Changer de ville sur le plan : le trajet du jour la suit
  const changerVille = (v: VilleId) => {
    setState((st) => ({ ...st, ville: v }))
    const lignes = LIGNES.filter((l) => l.ville === v)
    setLigneId((lignes.find((l) => prochain(s, l)) ?? lignes[0]).id)
    setChoisi(null)
  }
  // Ligne fermée tant que celle d'avant n'est pas finie (Pékin) : pas de station en cours, pas de tigre
  const fermee = !!ligneAvant(s, ligne)
  const courant = fermee ? null : prochain(s, ligne)
  const enCours = s.lesson && ligne.arrets.includes(s.lesson.station) ? ARRET_BY_ID[s.lesson.station] : null
  const [choisi, setChoisi] = useState<string | null>(() => (garde?.faites === faites ? garde.choisi : null))
  useEffect(() => {
    vu = { ligne: ligneId, choisi, faites }
  }, [ligneId, choisi, faites])
  const arret = (choisi && ligne.arrets.includes(choisi) ? ARRET_BY_ID[choisi] : null) ?? enCours ?? courant ?? ARRET_BY_ID[ligne.arrets[0]]
  const { points, hauteur } = placer(ligne, courant?.id)
  const iCourant = courant ? ligne.arrets.indexOf(courant.id) : fermee ? -1 : points.length - 1
  const { faits, total } = avancement(s, ligne)
  const c = carte(s, arret, ligne)

  // La ligne s'ouvre sur la station en cours
  const repere = useRef<HTMLButtonElement>(null)
  const puce = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    puce.current?.scrollIntoView({ block: 'nearest', inline: 'center' })
    if (iCourant > 2 && courant) repere.current?.scrollIntoView({ block: 'center' })
    else window.scrollTo(0, 0)
  }, [ligneId])

  return (
    <div className="screen metro">
      <div className="seg big villes" role="tablist" aria-label="Villes">
        {VILLES.map((v) => (
          <button key={v.id} role="tab" aria-selected={v.id === ville.id} className={v.id === ville.id ? 'on' : ''} onClick={() => changerVille(v.id)}>
            {v.nom} {v.hanzi}
          </button>
        ))}
      </div>
      <header>
        <p className="muted metro-ville">
          {ville.niveau} · {ville.nom} {ville.hanzi}
        </p>
        <h1 className="screen-title">{ligne.fr}</h1>
        <p className="muted">
          Ligne {ligne.code} · {ligne.pinyin}
        </p>
      </header>
      <div className="lignes" role="tablist" aria-label="Lignes">
        {LIGNES.filter((l) => l.ville === ville.id).map((l) => {
          const a = avancement(s, l)
          return (
            <button key={l.id} ref={l.id === ligneId ? puce : undefined} role="tab" aria-selected={l.id === ligneId} className={'ligne' + (l.id === ligneId ? ' on' : '')} onClick={() => { setLigneId(l.id); setChoisi(null) }}>
              <b>{l.code}</b>
              {l.branche || l.fr}
              <small>
                {a.faits}/{a.total}
              </small>
            </button>
          )
        })}
      </div>

      <div className="plan" style={{ height: hauteur }}>
        <svg className="plan-decor" width="130" height={hauteur} aria-hidden="true">
          <defs>
            <pattern id="m-dots" width={7} height={7} patternUnits="userSpaceOnUse">
              <circle cx={1.8} cy={1.8} r={1.25} fill="var(--hill)" />
              <circle cx={5.3} cy={5.3} r={1.25} fill="var(--hill)" />
            </pattern>
            <pattern id="m-stripes" width={9} height={9} patternUnits="userSpaceOnUse" patternTransform="rotate(28)">
              <rect width={9} height={4.6} fill="var(--hill)" />
            </pattern>
          </defs>
          {Array.from({ length: Math.ceil(hauteur / 900) }, (_, i) => (
            <g key={i} transform={`translate(0 ${i * 900})`} fill="none" strokeWidth={14} strokeLinejoin="round">
              <path stroke="url(#m-dots)" d="M140 10H92L52 50V330L140 418" />
              <path stroke="url(#m-stripes)" d="M140 470L104 506V760L140 796" />
            </g>
          ))}
        </svg>
        <svg className="plan-ligne" width="180" height={hauteur} aria-hidden="true">
          <path className="rail" d={trace(points)} />
          <path className="rail fait" d={trace(points.slice(0, iCourant + 1))} />
        </svg>
        {points.map(({ arret: a, x, y }) => {
          const etat = estFait(s, a.id) ? 'fait' : a.id === courant?.id ? 'courant' : estOuvert(s, a) ? 'ouvert' : 'ferme'
          const connue = !s.stations[a.id] && estConnue(s, a.id)
          return (
            <button
              key={a.id}
              ref={a.id === courant?.id ? repere : undefined}
              className={`arret ${etat} ${a.type}` + (connue ? ' connue' : '') + (a.id === arret.id ? ' choisi' : '')}
              style={{ top: y, left: x }}
              onClick={() => setChoisi(a.id)}
              aria-label={`${a.titre}${connue ? ', connue' : etat === 'fait' ? ', terminée' : etat === 'ferme' ? ', pas encore ouverte' : ''}`}
            >
              <i className="rond" />
              <span className="nom">
                <b>{a.titre}</b>
                <small>{sousTitre(a, ligne)}</small>
              </span>
            </button>
          )
        })}
        {courant && (
          <div className="plan-tigre" style={{ top: points[iCourant].y + 26, left: points[iCourant].x + 22 }}>
            <Tiger mood="curieux" size={84} />
          </div>
        )}
      </div>
      <p className="muted small">
        {faits} station{faits > 1 ? 's' : ''} sur {total}
      </p>

      <div className="quai">
        <div className="quai-txt">
          <small>{c.sur}</small>
          <b>{arret.titre}</b>
          {c.note && <small>{c.note}</small>}
        </div>
        <div className="quai-btns">
          {/* Station faite : on peut revoir ses mots et sa grammaire */}
          {s.stations[arret.id] && arret.type === 'station' && (
            <button className="quai-btn quai-btn-2" onClick={() => onReviser(arret.id)}>
              Réviser
            </button>
          )}
          {c.bouton && (
            <button className="quai-btn" onClick={() => onStation(arret.id)}>
              {c.bouton}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
