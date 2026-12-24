import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import ErrorBoundary from './components/ErrorBoundary.tsx'
import './index.css'

const isAutomatedPrerender = typeof navigator !== 'undefined' && Boolean(navigator.webdriver)

// Always initialize Clarity queue stub safely so any cached/prerendered tag never throws
type ClarityFn = ((...args: unknown[]) => void) & { q?: unknown[][] }
const win = window as unknown as {
  dataLayer?: unknown[]
  gtag?: (...args: unknown[]) => void
  clarity?: ClarityFn
}

if (!win.clarity) {
  const clarityStub: ClarityFn = (...args: unknown[]) => {
    clarityStub.q = clarityStub.q || []
    clarityStub.q.push(args)
  }
  win.clarity = clarityStub
}

// Google Analytics 4 — skips build-time headless Chrome prerender to keep reports clean
const gaId = import.meta.env.VITE_GA4_MEASUREMENT_ID || 'G-WRK303ZBMY'
if (gaId && !isAutomatedPrerender && !document.querySelector(`script[src*="googletagmanager.com/gtag/js"]`)) {
  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`
  document.head.appendChild(script)
  win.dataLayer = win.dataLayer || []
  win.gtag = (...args: unknown[]) => {
    win.dataLayer?.push(args)
  }
  win.gtag('js', new Date())
  win.gtag('config', gaId)
}

// Microsoft Clarity — free heatmaps & session replays (skips headless prerender)
const clarityId = import.meta.env.VITE_CLARITY_PROJECT_ID || 'zy6et4612v'
if (clarityId && !isAutomatedPrerender && !document.querySelector(`script[src*="clarity.ms/tag/"]`)) {
  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.clarity.ms/tag/${clarityId}`
  document.head.appendChild(script)
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>,
)
