import { Link, NavLink, useLocation } from 'react-router-dom'
import SectionLink from './SectionLink'
import { track } from '../analytics'
import './SiteHeader.css'

const LINKS = [
  { to: '/food', label: 'Cucina' },
  { to: '/cocktails', label: 'Cocktail' },
  { to: '/events', label: 'Eventi' },
  { to: '/info', label: 'Info' },
]

// overlay: sopra il video della home · light: pagine menu · dark: altre pagine
const MENU_PAGES = ['/food', '/cocktails', '/capodanno']
const CREAM_PAGES = ['/events', '/info', '/privacy']

function variantFor(pathname) {
  if (pathname === '/') return 'overlay'
  if (MENU_PAGES.includes(pathname)) return 'light'
  if (CREAM_PAGES.includes(pathname)) return 'cream'
  return 'dark'
}

export default function SiteHeader() {
  const { pathname } = useLocation()
  const variant = variantFor(pathname)

  return (
    <header className={`site-header site-header--${variant}`}>
      <Link to="/" className="site-header__logo" aria-label="Vulcano, home">
        <img src="/logo_vulcano.svg" alt="" width="24" height="20" />
        <img
          src="/scritta_vulcano.svg"
          alt=""
          className="site-header__wordmark"
          width="72"
          height="7"
        />
      </Link>

      <nav aria-label="Principale" className="site-header__nav">
        {LINKS.map(({ to, label }) => (
          <NavLink key={to} to={to} className="site-header__link">
            {label}
          </NavLink>
        ))}
        <SectionLink
          to="/#prenota"
          className="site-header__cta"
          onClick={() => track('cta_prenota', { location: 'header' })}
        >
          Prenota
        </SectionLink>
      </nav>
    </header>
  )
}
