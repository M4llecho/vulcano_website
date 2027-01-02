import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import './AfterDinner.css'
import './MenuHub.css'

// Cornice di /menu, /apericena e /vini: stile di /afterdinner, noindex.
// Pagine raggiungibili solo dal QR: non linkarle dal resto del sito.
export default function QrPage({ metaTitle, title, backLink = true, children }) {
  return (
    <div className="afterdinner-page">
      <Helmet>
        <title>{`${metaTitle} | VULCANO`}</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <header className="ad-header">
        <img className="ad-header__logo" src="/logo_vulcano.svg" alt="" width="44" height="44" />
        <p className="ad-header__brand">VULCANO</p>
        <p className="ad-header__tagline">Dinner to Club</p>
        <h1 className="ad-header__title qr-title">{title}</h1>
      </header>

      <div className="qr-content">
        {children}
        {backLink && (
          <p className="qr-content__back">
            <Link to="/menu">Tutti i menù</Link>
          </p>
        )}
      </div>
    </div>
  )
}
