import { WORD_BY_ID } from '../data/hsk3'
import { Icon } from '../components/icons'
import { HomeScenery } from '../components/Scenery'
import { Tiger } from '../components/Tiger'
import { Brush, Hanzi } from '../components/ui'
import { SilentButton } from '../components/SilentButton'
import { stationAujourdhui, trajetDuJour } from '../lib/metro'
import { reporterTest } from '../lib/niveau'
import { dueItems, progress } from '../lib/srs'
import { dayKey, FACETS, QUOI, QUOI_INFO, streak, useAppState } from '../lib/store'

const DAYS = ['D', 'L', 'M', 'M', 'J', 'V', 'S']

export function Home({ onStart, onChoisir, onStation, onSettings, onNiveau }: { onStart: () => void; onChoisir: () => void; onStation: (id: string) => void; onSettings: () => void; onNiveau: () => void }) {
  const s = useAppState()
  const due = dueItems(s)
  const station = trajetDuJour(s)
  const stationFaite = stationAujourdhui(s)
  const p = progress(s)
  const today = s.days[dayKey()]
  const minutesToday = Math.round((today?.ms ?? 0) / 60000)
  const goal = s.settings.minutes
  const st = streak(s)
  const allDone = due.length === 0 && !s.lesson && (stationFaite || !station)

  const byFacet = Object.fromEntries(FACETS.map((f) => [f, 0])) as Record<string, number>
  for (const it of due) byFacet[it.facet]++

  // 7 derniers jours
  const week = Array.from({ length: 7 }, (_, i) => {
    const t = Date.now() - (6 - i) * 86400_000
    const d = new Date(t - 4 * 3600_000)
    return { label: DAYS[d.getDay()], done: (s.days[dayKey(t)]?.reviews ?? 0) > 0, today: i === 6 }
  })

  const hour = new Date().getHours()
  const [hello, helloFr] = hour < 12 ? ['早上好', 'Bonjour'] : hour < 18 ? ['下午好', 'Bon après-midi'] : ['晚上好', 'Bonsoir']

  // Le tigre dort quand tout est fait, et pleure si la série vient d'être perdue
  const lost = st === 0 && Object.values(s.days).some((d) => d.reviews > 0)
  const mood = lost ? 'triste' : allDone ? 'dort' : 'content'
  const todo = [
    due.length > 0 && `${due.length} carte${due.length > 1 ? 's' : ''} à revoir`,
    s.lesson ? '1 leçon en cours' : station && !stationFaite && '1 station',
  ].filter(Boolean)
  // Une leçon interrompue d'abord, puis les révisions, puis la station du jour (ou une de plus)
  const enAttente = !s.lesson && due.length > 0
  const bouton = enAttente
    ? { label: 'Réviser', sub: minutesToday > 0 ? `${Math.min(minutesToday, 99)} / ${goal} min` : `${goal} min`, go: onStart }
    : station && { label: s.lesson ? 'Reprendre' : allDone ? 'Station bonus' : 'Monter', sub: station.titre, go: () => onStation(station.id) }

  return (
    <div className="home">
      <div className="home-hero">
        <HomeScenery sun={minutesToday / goal} />
        <div className="home-in">
          <header className="home-head">
            <span className="logo">Xué.</span>
            <div className={'streak' + (st > 0 ? ' on' : '')}>
              <Icon name="flame" size={18} fill />
              <b>{st}</b> <span>jour{st > 1 ? 's' : ''}</span>
            </div>
            <div className="home-tools">
              <SilentButton />
              <button className="fb-btn" onClick={onSettings} aria-label="Réglages">
                <Icon name="gear" size={20} />
              </button>
            </div>
          </header>
          <div className="home-hello">
            <Brush text={hello} size={58} />
            <h1>{helloFr}</h1>
            <p>{allDone ? 'Tout est à jour, à demain !' : todo.join(', ')}</p>
          </div>
          <div className="home-tiger">
            <Tiger mood={mood} size={158} flame={!lost} />
          </div>
          {bouton && (
            <button className="start-btn" onClick={bouton.go}>
              <span>{bouton.label}</span>
              <span className="start-sub">{bouton.sub}</span>
            </button>
          )}
          {/* Réviser quand on veut, ce qu'on veut : toujours là dès qu'un mot est appris */}
          {Object.keys(s.introduced).length > 0 && (
            <button className="reviser-btn" onClick={onChoisir}>
              {enAttente ? 'Choisir quoi réviser' : 'Réviser'}
              {!enAttente && due.length > 0 && <b>{due.length}</b>}
            </button>
          )}
        </div>
      </div>

      <div className="home-more">
        {s.niveau === null && (
          <section className="niveau-carte">
            <h2>Tu connais déjà un peu de chinois ?</h2>
            <p>Un test de 5 minutes sur les niveaux 1 et 2. Les stations de Pékin que tu connais déjà seront marquées connues.</p>
            <div className="niveau-btns">
              <button className="btn btn-ghost" onClick={reporterTest}>
                Plus tard
              </button>
              <button className="btn btn-primary" onClick={onNiveau}>
                Faire le test
              </button>
            </div>
          </section>
        )}
        {due.length > 0 && (
          <section>
            <h2>À revoir</h2>
            <div className="facet-row">
              {QUOI.filter((f) => (f === 'grammaire' ? byFacet[f] > 0 : s.settings.facets[f])).map((f) => (
                <div key={f} className="facet-tile">
                  <b>{byFacet[f] ?? 0}</b>
                  <span>{QUOI_INFO[f].label}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        <section>
          <div className="panel-head">
            <h2>Cette semaine</h2>
          </div>
          <div className="week">
            {week.map((d, i) => (
              <div key={i} className={'week-day' + (d.done ? ' done' : '') + (d.today ? ' today' : '')}>
                <span className="week-dot">{d.done && <Icon name="check" size={14} />}</span>
                <span className="week-label">{d.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="panel-head">
            <h2>HSK 3</h2>
            <span className="muted small">
              {p.introduced} / {p.total} mots
            </span>
          </div>
          <div className="bar">
            <div className="bar-fill learned" style={{ width: `${(p.introduced / p.total) * 100}%` }} />
            <div className="bar-fill mature" style={{ width: `${(p.mature / p.total) * 100}%` }} />
          </div>
          <div className="legend">
            <span>
              <i className="lg learned" /> découverts {p.introduced}
            </span>
            <span>
              <i className="lg mature" /> solides {p.mature}
            </span>
          </div>
        </section>

        {station && (
          <section>
            <div className="panel-head">
              <h2>Station : {station.titre}</h2>
              {enAttente && (
                <button className="mini-btn" onClick={() => onStation(station.id)}>
                  Monter
                </button>
              )}
            </div>
            <div className="next-words">
              {station.words.slice(0, 12).map((id) => (
                <div key={id} className="next-word">
                  <Hanzi word={WORD_BY_ID[id]} size={26} />
                  <span>{WORD_BY_ID[id].fr.split(/[;,(]/)[0].trim()}</span>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
