import { WORD_BY_ID } from '../data/hsk3'
import { Icon } from '../components/icons'
import { HomeScenery } from '../components/Scenery'
import { Tiger } from '../components/Tiger'
import { Brush, Hanzi } from '../components/ui'
import { dueItems, newWordsLeftToday, nextNewWords, progress } from '../lib/srs'
import { dayKey, FACET_INFO, FACETS, streak, useAppState } from '../lib/store'

const DAYS = ['D', 'L', 'M', 'M', 'J', 'V', 'S']

export function Home({ onStart }: { onStart: (extraNew?: number) => void }) {
  const s = useAppState()
  const due = dueItems(s)
  const newLeft = newWordsLeftToday(s)
  const nextIds = nextNewWords(s, Math.max(newLeft, 3))
  const p = progress(s)
  const today = s.days[dayKey()]
  const minutesToday = Math.round((today?.ms ?? 0) / 60000)
  const goal = s.settings.minutes
  const st = streak(s)
  const allDone = due.length === 0 && newLeft === 0

  const byFacet = Object.fromEntries(FACETS.map((f) => [f, 0])) as Record<string, number>
  for (const it of due) if (it.kind === 'card') byFacet[it.facet]++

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
    newLeft > 0 && `${newLeft} mot${newLeft > 1 ? 's' : ''} nouveau${newLeft > 1 ? 'x' : ''}`,
  ].filter(Boolean)

  return (
    <div className="home">
      <div className="home-hero">
        <HomeScenery sun={minutesToday / goal} />
        <div className="home-in">
          <header className="home-head">
            <span className="logo">Xué.</span>
            <div className={'streak' + (st > 0 ? ' on' : '')}>
              <Icon name="flame" size={18} fill />
              <b>{st}</b> jour{st > 1 ? 's' : ''}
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
          <button className="start-btn" onClick={() => onStart(allDone ? 3 : 0)}>
            <span>{allDone ? 'Apprendre 3 mots de plus' : 'Commencer'}</span>
            <span className="start-sub">{allDone ? 'bonus' : minutesToday > 0 ? `${Math.min(minutesToday, 99)} / ${goal} min` : `${goal} min`}</span>
          </button>
        </div>
      </div>

      <div className="home-more">
        {due.length > 0 && (
          <section>
            <h2>À revoir</h2>
            <div className="facet-row">
              {FACETS.filter((f) => s.settings.facets[f]).map((f) => (
                <div key={f} className="facet-tile">
                  <b>{byFacet[f]}</b>
                  <span>{FACET_INFO[f].label}</span>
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

        {nextIds.length > 0 && (
          <section>
            <div className="panel-head">
              <h2>Prochains mots</h2>
            </div>
            <div className="next-words">
              {nextIds.map((id) => (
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
