// Écran « Réviser » : choisir la durée, les exercices et l'endroit, puis réviser ou s'entraîner.
// Le dernier choix est gardé dans les réglages (settings.revision).
import { useEffect } from 'react'
import { Icon } from '../components/icons'
import { ARRET_BY_ID, LIGNES, VILLES } from '../data/metro'
import { setPage } from '../lib/feedback'
import { aRevoir, itemsEntrainement } from '../lib/srs'
import { QUOI, QUOI_INFO, FACET_INFO, setState, useAppState, type Quoi, type Revision as Choix } from '../lib/store'

const DUREES = [5, 10, 15, 0]

const AIDE: Record<Quoi, string> = {
  read: 'Reconnaître le mot écrit',
  pinyin: 'Écrire le pinyin, ou retrouver les tons',
  trace: FACET_INFO.trace.hint,
  speak: 'Dire le mot à voix haute',
  grammaire: 'Compléter une phrase, pour les stations faites',
}

export function Revision({ onGo, onExit }: { onGo: (choix: Choix, entrainer: boolean) => void; onExit: () => void }) {
  const s = useAppState()
  const choix = s.settings.revision
  const set = (patch: Partial<Choix>) => setState((st) => ({ ...st, settings: { ...st.settings, revision: { ...choix, ...patch } } }))

  useEffect(() => setPage('Réviser', { state: { ...choix } }), [choix.ou, choix.minutes])

  // Exercices proposés : ceux des réglages, et la grammaire
  const offerts = QUOI.filter((q) => q === 'grammaire' || s.settings.facets[q])
  const actif = (q: Quoi) => choix.quoi[q] && offerts.includes(q)

  // Lignes où il y a déjà quelque chose à revoir
  const touchees = LIGNES.filter((l) => l.arrets.some((id) => s.stations[id] || ARRET_BY_ID[id].words.some((w) => s.introduced[w])))
  const station = choix.ou.startsWith('station:') ? ARRET_BY_ID[choix.ou.slice(8)] : undefined

  const n = aRevoir(s, choix)
  const peutEntrainer = itemsEntrainement(s, choix, 1).length > 0
  const go = (entrainer: boolean) => onGo(choix, entrainer)

  return (
    <div className="screen revision">
      <header className="revision-top">
        <button className="icon-btn" onClick={onExit} aria-label="Retour">
          <Icon name="close" size={22} />
        </button>
      </header>
      <h1 className="screen-title">Réviser</h1>

      <section className="panel">
        <h2>Durée</h2>
        <div className="seg big">
          {DUREES.map((m) => (
            <button key={m} className={choix.minutes === m ? 'on' : ''} onClick={() => set({ minutes: m })}>
              {m ? `${m} min` : 'Tout'}
            </button>
          ))}
        </div>
      </section>

      <section className="panel">
        <h2>Quoi</h2>
        {offerts.map((q) => (
          <label key={q} className="toggle-row">
            <span className="dot" style={{ background: QUOI_INFO[q].color }} />
            <span className="tr-text">
              <b>{QUOI_INFO[q].label}</b>
              <span className="muted small">{q === 'speak' && s.settings.silent ? 'Mode silencieux : l’oral attend' : AIDE[q]}</span>
            </span>
            <input
              type="checkbox"
              className="switch"
              checked={actif(q)}
              onChange={(e) => {
                const quoi = { ...choix.quoi, [q]: e.target.checked }
                if (!offerts.some((x) => quoi[x])) return
                set({ quoi })
              }}
            />
          </label>
        ))}
      </section>

      <section className="panel">
        <h2>D’où</h2>
        <select className="revision-ou" value={choix.ou} onChange={(e) => set({ ou: e.target.value })} aria-label="D’où">
          <option value="tout">Tout ce que j’ai appris</option>
          {station && <option value={choix.ou}>Station : {station.titre}</option>}
          {VILLES.map((v) => (
            <optgroup key={v.id} label={`${v.nom}, ${v.niveau}`}>
              <option value={`ville:${v.id}`}>Tout {v.nom}</option>
              {touchees
                .filter((l) => l.ville === v.id)
                .map((l) => (
                  <option key={l.id} value={`ligne:${l.id}`}>
                    Ligne {l.code} : {l.fr}
                  </option>
                ))}
            </optgroup>
          ))}
        </select>
      </section>

      <div className="revision-go">
        <p className="revision-n">
          {n > 0 ? (
            <>
              <b>{n}</b> carte{n > 1 ? 's' : ''} à revoir
            </>
          ) : (
            'Rien à revoir ici pour l’instant.'
          )}
        </p>
        {n > 0 ? (
          <button className="btn btn-primary btn-block" onClick={() => go(false)}>
            Réviser
          </button>
        ) : (
          <button className="btn btn-primary btn-block" disabled={!peutEntrainer} onClick={() => go(true)}>
            S’entraîner
          </button>
        )}
        {n > 0 && peutEntrainer && (
          <button className="link-btn" onClick={() => go(true)}>
            S’entraîner plutôt
          </button>
        )}
        <p className="muted small">
          Les révisions reviennent juste avant l’oubli. L’entraînement revoit les mots les plus fragiles, sans changer ce calendrier.
          {!peutEntrainer && ' Rien à entraîner avec ce choix : ajoute des exercices, ou choisis un autre endroit.'}
        </p>
      </div>
    </div>
  )
}
