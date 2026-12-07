import { useEffect, useRef, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { DRINK_MENU, MINIMUM_SPEND_NOTE } from '../data/drink-list'
import './AfterDinner.css'

// Pagina raggiungibile solo via QR code: non linkarla da nessuna parte.
// Contenuti in src/data/drink-list.js (condivisi con /cocktails)

const minimumSpendNote = MINIMUM_SPEND_NOTE
const menu = DRINK_MENU

// Fascia notturna: venerdì e sabato notte dalle 00:30 alle 03:00 (ora italiana),
// cioè sabato e domenica mattina. In questa fascia la tab Cocktails mostra solo i classici.
// Solo in sviluppo (npm run dev) si può forzare con ?notte=1 / ?notte=0;
// in produzione conta esclusivamente l'orario.
function isLateNight(now = new Date()) {
  if (import.meta.env.DEV) {
    const notte = new URLSearchParams(window.location.search).get('notte')
    if (notte === '1') return true
    if (notte === '0') return false
  }
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Rome',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23'
    }).formatToParts(now).map((p) => [p.type, p.value])
  )
  const minutes = Number(parts.hour) * 60 + Number(parts.minute)
  return (parts.weekday === 'Sat' || parts.weekday === 'Sun') && minutes >= 30 && minutes < 180
}

function useLateNight() {
  const [lateNight, setLateNight] = useState(() => isLateNight())
  useEffect(() => {
    const id = setInterval(() => setLateNight(isLateNight()), 60 * 1000)
    return () => clearInterval(id)
  }, [])
  return lateNight
}

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function MenuItem({ name, price, desc }) {
  return (
    <li className="ad-item">
      <div className="ad-item__row">
        <span className="ad-item__name">{name}</span>
        <span className="ad-item__leader" aria-hidden="true" />
        <span className="ad-item__price">€ {price}</span>
      </div>
      {desc && <p className="ad-item__desc">{desc}</p>}
    </li>
  )
}

export default function AfterDinner() {
  const [active, setActive] = useState(0)
  const tabsRef = useRef([])
  const stripRef = useRef(null)
  const anchorRef = useRef(null)
  const lateNight = useLateNight()

  function selectTab(index, focus = false) {
    setActive(index)
    const behavior = prefersReducedMotion() ? 'auto' : 'smooth'
    const tab = tabsRef.current[index]
    const strip = stripRef.current
    if (focus) tab.focus()
    // Centra la tab nella barra senza muovere la pagina in verticale
    strip.scrollTo({ left: tab.offsetLeft - (strip.clientWidth - tab.offsetWidth) / 2, behavior })
    // Se la barra è già "incollata" in alto, riporta la lista all'inizio
    const anchorTop = anchorRef.current.getBoundingClientRect().top
    if (anchorTop < 0) window.scrollTo({ top: window.scrollY + anchorTop, behavior })
  }

  function onKeyDown(e) {
    const last = menu.length - 1
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last
    }[e.key]
    if (next === undefined) return
    e.preventDefault()
    selectTab(next, true)
  }

  const category = menu[active]
  const groups = lateNight && category.lateNightGroups ? category.lateNightGroups : category.groups

  return (
    <div className="afterdinner-page">
      <Helmet>
        <title>Drink List | VULCANO</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <header className="ad-header">
        <img className="ad-header__logo" src="/logo_vulcano.svg" alt="" width="44" height="44" />
        <p className="ad-header__brand">VULCANO</p>
        <p className="ad-header__tagline">Dinner to Club</p>
        <h1 className="ad-header__title">Drink List</h1>
      </header>

      <div ref={anchorRef} aria-hidden="true" />
      <nav className="ad-tabs">
        <div
          className="ad-tabs__strip"
          ref={stripRef}
          role="tablist"
          aria-label="Categorie menù"
          onKeyDown={onKeyDown}
        >
          {menu.map((cat, i) => (
            <button
              key={cat.id}
              ref={(el) => (tabsRef.current[i] = el)}
              id={`ad-tab-${cat.id}`}
              className="ad-tabs__tab"
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-controls={`ad-panel-${cat.id}`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => selectTab(i)}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </nav>

      <section
        key={category.id}
        id={`ad-panel-${category.id}`}
        className="ad-panel"
        role="tabpanel"
        aria-labelledby={`ad-tab-${category.id}`}
        tabIndex={0}
      >
        <h2 className="ad-panel__title">{category.label}</h2>
        {category.note && <p className="ad-panel__subtitle">{category.note}</p>}
        {groups.map((group, gi) => (
          <div className="ad-group" key={group.title || gi}>
            {group.title && <h3 className="ad-group__title">{group.title}</h3>}
            <ul className="ad-list">
              {group.items.map((item) => (
                <MenuItem key={item.name} {...item} />
              ))}
            </ul>
          </div>
        ))}
        <p className="ad-panel__note">{minimumSpendNote}</p>
      </section>
    </div>
  )
}
