import { Link } from 'react-router-dom'
import { ADDRESS, HOURS, PHONES, PRIVACY_URL, SOCIAL, formatHours } from '../data/site'
import { analyticsEnabled, openCookiePreferences } from '../analytics'
import { InstagramIcon, FacebookIcon } from './SocialIcons'
import './SiteFooter.css'

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <Link to="/" className="site-footer__brand" aria-label="Vulcano, home">
          <span className="site-footer__logo">
            <img src="/logo_vulcano.svg" alt="" width="20" height="17" />
            <img src="/scritta_vulcano.svg" alt="" width="56" height="6" />
          </span>
          <span className="site-footer__tagline">Dinner to Club</span>
        </Link>

        <div className="site-footer__contacts">
          <a href={ADDRESS.mapsUrl} target="_blank" rel="noopener noreferrer">
            {ADDRESS.street} - {ADDRESS.postalCode} {ADDRESS.city}
          </a>
          <p className="site-footer__phones">
            {PHONES.map((p) => (
              <a key={p.tel} href={`tel:${p.tel}`}>{p.label}</a>
            ))}
          </p>
        </div>

        <ul className="site-footer__hours" aria-label="Orari">
          {HOURS.map((h) => (
            <li key={h.label}>
              <span>{h.label}</span> {formatHours(h)}
            </li>
          ))}
        </ul>

        <div className="site-footer__social">
          <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <InstagramIcon />
          </a>
          <a href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
            <FacebookIcon />
          </a>
        </div>

        <div className="site-footer__copy">
          <p>&copy; 2025 Vulcano Ponte Milvio. Tutti i diritti riservati.</p>
          {PRIVACY_URL && (
            <p className="site-footer__legal">
              <Link to={PRIVACY_URL}>Privacy</Link>
              {analyticsEnabled && (
                <button type="button" onClick={openCookiePreferences}>
                  Preferenze cookie
                </button>
              )}
            </p>
          )}
        </div>
      </div>
    </footer>
  )
}
