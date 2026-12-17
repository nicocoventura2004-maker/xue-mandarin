// Le plan du métro : une ville (Pékin ou Chengdu), une ligne à la fois, ses stations de haut en bas.
import { useEffect, useRef, useState } from 'react'
import { ArtVille, couleursLigne, DecorLigne, styleLigne, type Forme } from '../components/MetroDecor'
import { PlanVille } from '../components/PlanVille'
import { Tiger } from '../components/Tiger'
import { WORD_BY_ID } from '../data/hsk3'
import { ARRET_BY_ID, LIGNE_BY_ID, LIGNES, VILLE_BY_ID, VILLES, type Arret, type Ligne, type VilleId } from '../data/metro'
import { avancement, estConnue, estFait, estOuvert, ligneAvant, prochain, trajetDuJour } from '../lib/metro'
import { joinSyllables } from '../lib/pinyin'
import { setState, useAppState, type AppState } from '../lib/store'

// Dessin, en pixels, entre x = 26 et x = 138. Chaque ligne a sa forme (voir MetroDecor.tsx) :
// vagues, escaliers (marches arrondies) ou serpent (virages à 45°).
const COLONNES = [26, 82, 138]
const SERPENT = [0, 0, 1, 2, 2, 1]
const ESCALIER = [0, 0, 2, 2]
const PAS = 92
const TIGRE = 92
const VIRAGE = 16
const MARCHE = 34
const ARRONDI = 22

type Point = { arret: Arret; x: number; y: number }

function colonne(forme: Forme, i: number): number {
  if (forme === 'vague') return Math.round(82 + 56 * Math.sin(i * 0.95))
  return COLONNES[(forme === 'escalier' ? ESCALIER : SERPENT)[i % (forme === 'escalier' ? ESCALIER : SERPENT).length]]
}

function placer(l: Ligne, forme: Forme, courant: string | undefined): { points: Point[]; hauteur: number } {
  let y = 34
  const points = l.arrets.map((id, i) => {
    const p = { arret: ARRET_BY_ID[id], x: colonne(forme, i), y }
    y += PAS + (id === courant ? TIGRE : 0) // place du tigre sous la station en cours
    return p
  })
  return { points, hauteur: y - PAS + 60 }
}

/** Le virage se fait juste avant la station d'arrivée, pour laisser la place aux noms. */
function trace(points: Point[], forme: Forme): string {
  return points
    .map((p, i) => {
      if (!i) return `M${p.x} ${p.y}`
      const q = points[i - 1]
      if (forme === 'vague') {
        // courbe douce qui passe par chaque station
        const a = points[i - 2] ?? q
        const b = points[i + 1] ?? p
        const r = (n: number) => Math.round(n * 10) / 10
        return `C${r(q.x + (p.x - a.x) / 6)} ${r(q.y + (p.y - a.y) / 6)} ${r(p.x - (b.x - q.x) / 6)} ${r(p.y - (b.y - q.y) / 6)} ${p.x} ${p.y}`
      }
      if (p.x === q.x) return `V${p.y}`
      if (forme === 'escalier') {
        const m = p.y - MARCHE
        const s = Math.sign(p.x - q.x)
        return `V${m - ARRONDI}Q${q.x} ${m} ${q.x + s * ARRONDI} ${m}H${p.x - s * ARRONDI}Q${p.x} ${m} ${p.x} ${m + ARRONDI}V${p.y}`
      }
      const bas = p.y - VIRAGE
      return `V${bas - Math.abs(p.x - q.x)}L${p.x} ${bas}V${p.y}`
    })
    .join('')
}

/** Drapeau du test de fin de ligne */
const Drapeau = () => (
  <svg width="14" height="16" viewBox="0 0 14 16" aria-hidden="true">
    <path d="M2 15V1.5H12.5L10 5L12.5 8.5H2" />
  </svg>
)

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

// Dernière ligne regardée (ou le plan de la ville) et station touchée, pour retrouver le plan
// comme on l'a laissé en revenant d'une autre page. Gardées tant que l'app reste ouverte.
let vu: { ligne: string; choisi: string | null; faites: number; ville: boolean } | null = null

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
  // Plan de toute la ville, à la place d'une ligne
  const [vueVille, setVueVille] = useState(() => !!garde?.ville)
  const ouvrir = (id: string) => {
    setLigneId(id)
    setChoisi(null)
    setVueVille(false)
  }
  // Ligne fermée tant que celle d'avant n'est pas finie (Pékin) : pas de station en cours, pas de tigre
  const fermee = !!ligneAvant(s, ligne)
  const courant = fermee ? null : prochain(s, ligne)
  const enCours = s.lesson && ligne.arrets.includes(s.lesson.station) ? ARRET_BY_ID[s.lesson.station] : null
  const [choisi, setChoisi] = useState<string | null>(() => (garde?.faites === faites ? garde.choisi : null))
  useEffect(() => {
    vu = { ligne: ligneId, choisi, faites, ville: vueVille }
  }, [ligneId, choisi, faites, vueVille])
  const arret = (choisi && ligne.arrets.includes(choisi) ? ARRET_BY_ID[choisi] : null) ?? enCours ?? courant ?? ARRET_BY_ID[ligne.arrets[0]]
  const { forme } = styleLigne(ligne.id)
  const { points, hauteur } = placer(ligne, forme, courant?.id)
  const iCourant = courant ? ligne.arrets.indexOf(courant.id) : fermee ? -1 : points.length - 1
  const { faits, total } = avancement(s, ligne)
  const c = carte(s, arret, ligne)
  // Plan de la ville : la station à faire sur la ligne du trajet du jour
  const t = trajetDuJour(s)
  const lignesVille = LIGNES.filter((l) => l.ville === ville.id)
  const cible = t?.ville === ville.id ? LIGNE_BY_ID[t.lignes[0]] : lignesVille.find((l) => !ligneAvant(s, l) && prochain(s, l)) ?? null
  const arretCible = cible ? (s.lesson && cible.arrets.includes(s.lesson.station) ? ARRET_BY_ID[s.lesson.station] : prochain(s, cible)) : null
  const quai = vueVille ? (cible && arretCible ? { arret: arretCible, ligne: cible, c: carte(s, arretCible, cible) } : null) : { arret, ligne, c }

  // La ligne s'ouvre sur la station en cours
  const repere = useRef<HTMLButtonElement>(null)
  const puce = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    puce.current?.scrollIntoView({ block: 'nearest', inline: 'center' })
    if (!vueVille && iCourant > 2 && courant) repere.current?.scrollIntoView({ block: 'center' })
    else window.scrollTo(0, 0)
  }, [ligneId, vueVille])

  return (
    <div className="screen metro lc" style={couleursLigne(ligne.id)}>
      <div className="seg big villes" role="tablist" aria-label="Villes">
        {VILLES.map((v) => (
          <button key={v.id} role="tab" aria-selected={v.id === ville.id} className={v.id === ville.id ? 'on' : ''} onClick={() => changerVille(v.id)}>
            {v.nom} {v.hanzi}
          </button>
        ))}
      </div>
      <header className="metro-tete">
        <ArtVille ville={ville.id} />
        <p className="muted metro-ville">
          {ville.niveau} · {ville.nom} {ville.hanzi}
        </p>
        <h1 className="screen-title">{vueVille ? 'Le plan' : ligne.fr}</h1>
        <p className="muted">
          {vueVille ? `${lignesVille.length} lignes, touche une ligne pour l’ouvrir` : `Ligne ${ligne.code} · ${ligne.pinyin}`}
        </p>
      </header>
      <div className="lignes" role="tablist" aria-label="Lignes">
        <button ref={vueVille ? puce : undefined} role="tab" aria-selected={vueVille} className={'ligne ligne-plan' + (vueVille ? ' on' : '')} onClick={() => setVueVille(true)}>
          <b aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 16 16">
              <path d="M1 3.5L5.5 1.5L10.5 3.5L15 1.5V12.5L10.5 14.5L5.5 12.5L1 14.5Z M5.5 1.5V12.5 M10.5 3.5V14.5" />
            </svg>
          </b>
          Plan
        </button>
        {lignesVille.map((l) => {
          const a = avancement(s, l)
          const on = !vueVille && l.id === ligneId
          return (
            <button key={l.id} ref={on ? puce : undefined} role="tab" aria-selected={on} className={'ligne lc' + (on ? ' on' : '')} style={couleursLigne(l.id)} onClick={() => ouvrir(l.id)}>
              <b>{l.code}</b>
              {l.branche || l.fr}
              <small>
                {a.faits}/{a.total}
              </small>
            </button>
          )
        })}
      </div>

      {vueVille ? (
        <PlanVille ville={ville.id} s={s} cible={cible?.id ?? null} onLigne={ouvrir} />
      ) : (
      <>
      <div className="plan" style={{ height: hauteur }}>
        <DecorLigne ligne={ligne.id} hauteur={hauteur} />
        <svg className="plan-ligne" width="180" height={hauteur} aria-hidden="true">
          <path className="rail" d={trace(points, forme)} />
          {iCourant > 0 && <path className="rail fait" d={trace(points.slice(0, iCourant + 1), forme)} />}
        </svg>
        {points.map(({ arret: a, x, y }) => {
          const etat = estFait(s, a.id) ? 'fait' : a.id === courant?.id ? 'courant' : estOuvert(s, a) ? 'ouvert' : 'ferme'
          const connue = !s.stations[a.id] && estConnue(s, a.id)
          const autre = a.type === 'correspondance' ? a.lignes.find((id) => id !== ligne.id) : undefined
          return (
            <button
              key={a.id}
              ref={a.id === courant?.id ? repere : undefined}
              className={`arret ${etat} ${a.type}` + (connue ? ' connue' : '') + (a.id === arret.id ? ' choisi' : '') + (autre ? ' lc2' : '')}
              style={{ top: y, left: x, ...(autre ? couleursLigne(autre, true) : {}) }}
              onClick={() => setChoisi(a.id)}
              aria-label={`${a.titre}${connue ? ', connue' : etat === 'fait' ? ', terminée' : etat === 'ferme' ? ', pas encore ouverte' : ''}`}
            >
              <i className="rond">{a.type === 'terminus' && <Drapeau />}</i>
              <span className="nom">
                <b>
                  {a.titre}
                  {autre && <span className="vers">{LIGNE_BY_ID[autre].code}</span>}
                </b>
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
      </>
      )}

      {quai && (
        <div className="quai lc" style={couleursLigne(quai.ligne.id)}>
          <div className="quai-txt">
            <small>{vueVille ? `Ligne ${quai.ligne.code} · ${quai.c.sur}` : quai.c.sur}</small>
            <b>{quai.arret.titre}</b>
            {quai.c.note && <small>{quai.c.note}</small>}
          </div>
          <div className="quai-btns">
            {/* Station faite : on peut revoir ses mots et sa grammaire */}
            {s.stations[quai.arret.id] && quai.arret.type === 'station' && (
              <button className="quai-btn quai-btn-2" onClick={() => onReviser(quai.arret.id)}>
                Réviser
              </button>
            )}
            {quai.c.bouton && (
              <button className="quai-btn" onClick={() => onStation(quai.arret.id)}>
                {quai.c.bouton}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
