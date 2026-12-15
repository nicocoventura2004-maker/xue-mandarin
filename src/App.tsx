import { useEffect, useState } from 'react'
import { FeedbackButton, FeedbackHost } from './components/Feedback'
import { Icon } from './components/icons'
import { setPage, useFeedbackOpen } from './lib/feedback'
import { setUpdateBusy } from './lib/update'
import { Home } from './screens/Home'
import { Library } from './screens/Library'
import { Session } from './screens/Session'
import { Settings } from './screens/Settings'
import { Stats } from './screens/Stats'

type Tab = 'home' | 'library' | 'stats' | 'settings'

const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: 'home', label: 'Aujourd’hui', icon: 'home' },
  { id: 'library', label: 'Lexique', icon: 'book' },
  { id: 'stats', label: 'Progrès', icon: 'chart' },
  { id: 'settings', label: 'Réglages', icon: 'gear' },
]

export default function App() {
  const [tab, setTab] = useState<Tab>('home')
  const [session, setSession] = useState<{ extraNew: number } | null>(null)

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
                <Icon name={t.icon} size={24} />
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
