import { useEffect, useLayoutEffect, useState } from 'react'
import { FeedbackButton, FeedbackHost } from './components/Feedback'
import { setPage, useFeedbackOpen } from './lib/feedback'
import { setUpdateBusy } from './lib/update'
import { Home } from './screens/Home'
import { Library } from './screens/Library'
import { Session } from './screens/Session'
import { Settings } from './screens/Settings'
import { Stats } from './screens/Stats'

type Tab = 'home' | 'library' | 'stats' | 'settings'

const TABS: { id: Tab; label: string }[] = [
  { id: 'home', label: 'Aujourd’hui' },
  { id: 'library', label: 'Lexique' },
  { id: 'stats', label: 'Progrès' },
  { id: 'settings', label: 'Réglages' },
]

export default function App() {
  const [tab, setTab] = useState<Tab>('home')
  const [session, setSession] = useState<{ extraNew: number } | null>(null)

  // Chaque page s'ouvre en haut, même si la précédente était défilée
  useLayoutEffect(() => {
    window.scrollTo(0, 0) // accolades : certains navigateurs renvoient une promesse, que React refuse
  }, [tab, session])

  useEffect(() => {
    if (!session) setPage(TABS.find((t) => t.id === tab)!.label)
  }, [tab, session])

  // Pas de mise à jour au milieu d'une session ou d'un feedback : elle attend la fin
  const feedbackOpen = useFeedbackOpen()
  const busy = !!session || feedbackOpen
  useEffect(() => {
    setUpdateBusy(busy)
    return () => setUpdateBusy(false)
  }, [busy])

  return (
    <>
      {session ? (
        <Session extraNew={session.extraNew} onExit={() => setSession(null)} />
      ) : (
        <div className="app">
          <FeedbackButton floating />
          <div className="content">
            {tab === 'home' && <Home onStart={(extraNew = 0) => setSession({ extraNew })} />}
            {tab === 'library' && <Library />}
            {tab === 'stats' && <Stats />}
            {tab === 'settings' && <Settings />}
          </div>
          <nav className="tabbar">
            {TABS.map((t) => (
              <button key={t.id} className={tab === t.id ? 'on' : ''} onClick={() => setTab(t.id)}>
                <span>{t.label}</span>
              </button>
            ))}
          </nav>
        </div>
      )}
      <FeedbackHost />
    </>
  )
}
