import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { PRIVACY_URL } from '../data/site'
import {
  analyticsEnabled,
  initAnalytics,
  setConsent,
  storedConsent,
  trackPageView,
  OPEN_PREFERENCES_EVENT,
} from '../analytics'
import './CookieBanner.css'

// Banner cookie + page view di GA a ogni cambio pagina.
// Compare alla prima visita (nessuna scelta salvata) e quando si clicca
// "Preferenze cookie" nel footer. Rifiuta e Accetta hanno lo stesso peso.
// Non su /afterdinner (menu da QR al tavolo). Si decide solo nel browser,
// mai nel prerender: l'HTML statico non lo contiene.
export default function CookieBanner() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!analyticsEnabled) return
    initAnalytics()
    if (storedConsent() === null) setOpen(true)
    const show = () => setOpen(true)
    window.addEventListener(OPEN_PREFERENCES_EVENT, show)
    return () => window.removeEventListener(OPEN_PREFERENCES_EVENT, show)
  }, [])

  // Helmet aggiorna il <title> subito dopo il render: aspettiamo un frame
  useEffect(() => {
    const id = requestAnimationFrame(() => setTimeout(trackPageView))
    return () => cancelAnimationFrame(id)
  }, [pathname])

  if (!open || pathname === '/afterdinner') return null

  const choose = (granted) => {
    setConsent(granted)
    setOpen(false)
  }

  return (
    <div className="cookie-banner" role="dialog" aria-live="polite" aria-label="Preferenze cookie">
      <p className="cookie-banner__text">
        Usiamo cookie analitici di Google Analytics per capire come viene usato il sito, solo
        con il tuo consenso.{' '}
        <Link to={PRIVACY_URL}>Privacy e cookie</Link>
      </p>
      <div className="cookie-banner__actions">
        <button type="button" className="cookie-banner__btn" onClick={() => choose(false)}>
          Rifiuta
        </button>
        <button type="button" className="cookie-banner__btn" onClick={() => choose(true)}>
          Accetta
        </button>
      </div>
    </div>
  )
}
