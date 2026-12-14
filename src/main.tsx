import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { LanguageProvider } from './i18n/LanguageContext.tsx'
import { ToastProvider } from './ui/components/Toast.tsx'

// Show a new deploy right away. The PWA service worker (registerType
// 'autoUpdate': skipWaiting + clientsClaim) installs a new version in the
// background and takes control, which fires 'controllerchange'. Reload then,
// but only if the user has not started working: documents live in memory
// only, so a reload mid-task would throw their work away. Otherwise the new
// version simply appears on the next visit.
if ('serviceWorker' in navigator) {
  const hadController = !!navigator.serviceWorker.controller
  let userStarted = false
  const markStarted = () => { userStarted = true }
  for (const ev of ['pointerdown', 'keydown', 'paste', 'drop'] as const) {
    window.addEventListener(ev, markStarted, { once: true, capture: true })
  }
  let reloaded = false
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    // First install also fires controllerchange; that is not an update.
    if (!hadController || userStarted || reloaded) return
    reloaded = true
    window.location.reload()
  })
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LanguageProvider>
      <ToastProvider>
        <App />
      </ToastProvider>
    </LanguageProvider>
  </StrictMode>,
)
