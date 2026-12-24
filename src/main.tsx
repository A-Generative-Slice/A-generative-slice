import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import ErrorBoundary from './components/ErrorBoundary.tsx'
import './index.css'

// Google Analytics 4 — loads automatically when VITE_GA4_MEASUREMENT_ID is set
const gaId = import.meta.env.VITE_GA4_MEASUREMENT_ID
if (gaId) {
  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`
  document.head.appendChild(script)
  const w = window as unknown as { dataLayer: unknown[]; gtag: (...args: unknown[]) => void }
  w.dataLayer = w.dataLayer || []
  w.gtag = (...args: unknown[]) => {
    w.dataLayer.push(args)
  }
  w.gtag('js', new Date())
  w.gtag('config', gaId)
}

// Microsoft Clarity — free session heatmaps & click tracking when VITE_CLARITY_PROJECT_ID is set
const clarityId = import.meta.env.VITE_CLARITY_PROJECT_ID
if (clarityId) {
  const w = window as unknown as Record<string, unknown>
  const fn = (...args: unknown[]) => {
    ((fn as unknown as { q: unknown[][] }).q = (fn as unknown as { q: unknown[][] }).q || []).push(args)
  }
  w.clarity = w.clarity || fn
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
