// Plan de toute une ville : chaque ligne dans sa couleur, la partie faite en plein, les correspondances.
// Dessin à la main, sur une grille de 340 × 420. On touche une ligne pour l'ouvrir.
import { LIGNES, type VilleId } from '../data/metro'
import { avancement } from '../lib/metro'
import type { AppState } from '../lib/store'
import { couleursLigne } from './MetroDecor'
import { Tiger } from './Tiger'

type Trace = { d: string; x: number; y: number }
const L = 340
const H = 420
const HAUT = 40 // place au-dessus des lignes, pour le tigre
const TIGRE = 44

// Chengdu : six correspondances, aux bons croisements.
// Santé et sport (1A, 6) ; Vêtements et saisons (1B, 4) ; Amis et téléphone (1B, 5) ;
// Solutions et choix (2, 3) ; Vacances et voyages (2, 5) ; Ville et nature (4, 5).
const CHENGDU: Record<string, Trace> = {
  '6': { d: 'M220 70H30', x: 220, y: 70 },
  '1a': { d: 'M120 22V112Q120 130 102 130H30', x: 120, y: 22 },
  '1b': { d: 'M60 170H218Q240 170 240 192V378', x: 60, y: 170 },
  '4': { d: 'M150 108V392', x: 150, y: 108 },
  '5': { d: 'M100 404V367Q100 345 122 345H268Q290 345 290 323V268', x: 100, y: 404 },
  '2': { d: 'M310 22V382Q310 402 290 402H215Q195 402 195 382V296', x: 310, y: 22 },
  '3': { d: 'M266 112V178Q266 200 288 200H332', x: 266, y: 112 },
}
const CORRESPONDANCES: [number, number][] = [
  [120, 70],
  [150, 170],
  [240, 345],
  [310, 200],
  [195, 345],
  [150, 345],
]

// Pékin : les cinq lignes se suivent, en lacets, de haut en bas.
const PEKIN: Record<string, Trace> = {
  p1: { d: 'M40 30H290', x: 40, y: 30 },
  p2: { d: 'M300 112H50', x: 300, y: 112 },
  p3: { d: 'M40 194H290', x: 40, y: 194 },
  p4: { d: 'M300 276H50', x: 300, y: 276 },
  p5: { d: 'M40 358H290', x: 40, y: 358 },
}
// Passages d'une ligne à la suivante
const LACETS = ['M290 30Q330 30 330 71Q330 112 300 112', 'M50 112Q10 112 10 153Q10 194 40 194', 'M290 194Q330 194 330 235Q330 276 300 276', 'M50 276Q10 276 10 317Q10 358 40 358']

export function PlanVille({ ville, s, cible, onLigne }: { ville: VilleId; s: AppState; cible: string | null; onLigne: (id: string) => void }) {
  const traces = ville === 'pekin' ? PEKIN : CHENGDU
  const lignes = LIGNES.filter((l) => l.ville === ville)
  const t = cible ? traces[cible] : null
  return (
    <div className="plan-ville">
      <div className="pv-carte">
        <svg viewBox={`0 ${-HAUT} ${L} ${H + HAUT}`} aria-hidden="true">
          {ville === 'pekin' && LACETS.map((d, i) => <path key={i} d={d} className="pv-lacet" />)}
          {lignes.map((l) => {
            const tr = traces[l.id]
            if (!tr) return null
            const { faits, total } = avancement(s, l)
            return (
              <g key={l.id} className="lc pv-ligne" style={couleursLigne(l.id)} onClick={() => onLigne(l.id)}>
                <path d={tr.d} className="pv-reste" />
                {faits > 0 && <path d={tr.d} className="pv-fait" pathLength={1} strokeDasharray={`${faits / total} 2`} />}
                <path d={tr.d} className="pv-toucher" />
              </g>
            )
          })}
          {ville === 'chengdu' && CORRESPONDANCES.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={8.5} className="pv-corr" />)}
          {lignes.map((l) => {
            const tr = traces[l.id]
            if (!tr) return null
            return (
              <g key={l.id} className="lc" style={couleursLigne(l.id)} onClick={() => onLigne(l.id)}>
                <circle cx={tr.x} cy={tr.y} r={15} className="pv-puce" />
                <text x={tr.x} y={tr.y + 5} textAnchor="middle" className="pv-code">
                  {l.code}
                </text>
              </g>
            )
          })}
        </svg>
        {t && (
          // Le tigre, juste au-dessus du numéro de la ligne à faire
          <div className="pv-tigre" style={{ left: `${((t.x > L - 70 ? t.x - TIGRE - 6 : t.x + 4) / L) * 100}%`, top: `${((t.y + HAUT - TIGRE * 1.1 - 10) / (H + HAUT)) * 100}%` }}>
            <Tiger mood="curieux" size={TIGRE} flame={false} />
          </div>
        )}
      </div>
      <div className="pv-legende">
        {lignes.map((l) => {
          const { faits, total } = avancement(s, l)
          return (
            <button key={l.id} className="lc" style={couleursLigne(l.id)} onClick={() => onLigne(l.id)}>
              <b>{l.code}</b>
              <span>
                {l.branche || l.fr}
                <small>
                  {faits}/{total}
                </small>
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
