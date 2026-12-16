import { useEffect, useLayoutEffect, useState } from 'react'
import { FeedbackButton, FeedbackHost } from './components/Feedback'
import { setPage, useFeedbackOpen } from './lib/feedback'
import { ouvrir } from './lib/metro'
import { setUpdateBusy } from './lib/update'
import { Home } from './screens/Home'
import { Lesson } from './screens/Lesson'
import { Library } from './screens/Library'
import { Metro } from './screens/Metro'
import { NiveauTest } from './screens/Niveau'
import { Revision } from './screens/Revision'
import { Session } from './screens/Session'
import { setState, type Revision as Choix } from './lib/store'
import { Settings } from './screens/Settings'
import { Stats } from './screens/Stats'

type Tab = 'home' | 'metro' | 'library' | 'stats' | 'settings'

const PAGES: { id: Tab; label: string }[] = [
  { id: 'home', label: 'Aujourd’hui' },
  { id: 'metro', label: 'Métro' },
  { id: 'library', label: 'Lexique' },
  { id: 'stats', label: 'Progrès' },
  { id: 'settings', label: 'Réglages' },
]
/** Les réglages s'ouvrent depuis l'accueil et les progrès. */
const TABS = PAGES.filter((p) => p.id !== 'settings')

export default function App() {
  const [tab, setTab] = useState<Tab>('home')
  const [session, setSession] = useState<{ station?: string; niveau?: boolean; choisir?: boolean; choix?: Choix; entrainer?: boolean; n: number } | null>(null)

  const reviser = () => setSession({ n: Date.now() })
  // Écran Réviser ; depuis une station du plan, il s'ouvre sur cette station
  const choisir = (ou?: string) => {
    if (ou) setState((s) => ({ ...s, settings: { ...s.settings, revision: { ...s.settings.revision, ou } } }))
    setSession({ choisir: true, n: Date.now() })
  }
  const lancer = (choix: Choix, entrainer: boolean) => setSession({ choix, entrainer, n: Date.now() })
  const monter = (id: string) => {
    ouvrir(id)
    setSession({ station: id, n: Date.now() })
  }
  const sortir = () => setSession(null)
  const testNiveau = () => setSession({ niveau: true, n: Date.now() })

  const reglages = () => setTab('settings')

  // Chaque page s'ouvre en haut, même si la précédente était défilée
  useLayoutEffect(() => {
    window.scrollTo(0, 0) // accolades : certains navigateurs renvoient une promesse, que React refuse
  }, [tab, session])

  useEffect(() => {
    if (!session) setPage(PAGES.find((t) => t.id === tab)!.label)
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
      {session?.niveau ? (
        <NiveauTest key={session.n} onExit={sortir} />
      ) : session?.station ? (
        <Lesson key={session.n} onExit={sortir} onStation={monter} />
      ) : session?.choisir ? (
        <Revision onGo={lancer} onExit={sortir} />
      ) : session ? (
        <Session key={session.n} onExit={sortir} onStation={monter} choix={session.choix} entrainer={session.entrainer} />
      ) : (
        <div className="app">
          <FeedbackButton floating />
          <div className="content">
            {tab === 'home' && <Home onStart={reviser} onChoisir={() => choisir()} onStation={monter} onSettings={reglages} onNiveau={testNiveau} />}
            {tab === 'metro' && <Metro onStation={monter} onReviser={(id) => choisir(`station:${id}`)} />}
            {tab === 'library' && <Library />}
            {tab === 'stats' && <Stats onSettings={reglages} />}
            {tab === 'settings' && <Settings onNiveau={testNiveau} />}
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
