import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { CrashGuard } from './components/Feedback'
import { startFeedbackCapture } from './lib/feedback'
import { startFeedbackSync } from './lib/feedbackSend'
import { startUpdates } from './lib/update'
import './fonts.css'
import './styles.css'

startUpdates()
startFeedbackCapture()
startFeedbackSync()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CrashGuard>
      <App />
    </CrashGuard>
  </StrictMode>,
)
