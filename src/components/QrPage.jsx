import { useLayoutEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import './MenuHub.css'

// Cornice di /menu, /apericena e /vini, noindex. Due temi (orari-menu.js):
// "giorno" riprende /food, "notte" riprende /afterdinner.
// Pagine raggiungibili solo dal QR: non linkarle dal resto del sito.
export default function QrPage({ tema, metaTitle, className = '', backLink = true, children }) {
  // Sfondo del body, lo stesso impostato all'avvio da src/avvio-qr.js
  useLayoutEffect(() => {
    document.documentElement.dataset.qrTema = tema
    return () => delete document.documentElement.dataset.qrTema
  }, [tema])

  return (
    <div className={`qr qr--${tema} ${className}`}>
      <Helmet>
        <title>{`${metaTitle} | VULCANO`}</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <header className="qr-marchio">
        <img className="qr-marchio__logo" src="/logo_vulcano.svg" alt="" width="36" height="30" />
        {tema === 'notte' ? (
          <p className="qr-marchio__nome">VULCANO</p>
        ) : (
          <img src="/scritta_vulcano.svg" alt="VULCANO" width="112" height="11" />
        )}
        <p className="qr-marchio__tagline">Dinner to Club</p>
      </header>

      {children}

      {backLink && (
        <p className="qr-indietro">
          <Link to="/menu">Tutti i menù</Link>
        </p>
      )}
    </div>
  )
}
