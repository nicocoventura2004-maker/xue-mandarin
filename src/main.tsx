import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { registerSW } from 'virtual:pwa-register'
import App from './App'
import { CrashGuard } from './components/Feedback'
import { startFeedbackCapture } from './lib/feedback'
import { startFeedbackSync } from './lib/feedbackSend'
import './styles.css'

registerSW({ immediate: true })
startFeedbackCapture()
startFeedbackSync()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CrashGuard>
      <App />
    </CrashGuard>
  </StrictMode>,
)
