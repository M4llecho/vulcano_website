import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  BANNER_CLOSED_KEY,
  BANNER_ONLY_PATHS,
  CAPODANNO_PATH,
  NOTICE_EXCLUDED_PATHS,
  SEEN_KEY,
  isCapodannoActive,
} from '../data/capodanno'
import { ILLUSTRAZIONI } from '../data/illustrazioni'
import { COOKIE_CHOICE_EVENT, analyticsEnabled, storedConsent, track } from '../analytics'
import './CapodannoNotice.css'

// Notifica di Capodanno, fino al 31/12/2026 (src/data/capodanno.js):
// - prima visita: pop-up, dopo la scelta nel banner cookie (mai due finestre);
// - visite successive: banner in cima, chiudibile per la sessione.
// Mai su /capodanno; su /afterdinner (menu da QR) solo il banner, da subito,
// senza pop-up. Si decide solo nel browser, mai nel
// prerender. Lo spazio del banner lo riserva prima del primo paint lo script
// inline di vite.config.js (attributo data-capodanno su <html>): qui
// l'attributo si tiene allineato a quello che si mostra.

const BANNER_ATTR = 'data-capodanno'

function read(storage, key) {
  try {
    return storage.getItem(key)
  } catch {
    return null
  }
}

function write(storage, key) {
  try {
    storage.setItem(key, '1')
  } catch {
    // storage bloccato: la notifica tornerà alla prossima pagina, pazienza
  }
}

// Pop-up chiuso in questo caricamento della pagina: niente banner fino al
// prossimo atterraggio (ricarica, nuovo link, nuova scheda). Vive in memoria,
// non in sessionStorage: la scheda tiene sessionStorage anche quando si torna
// sul sito più tardi, e il banner non ricomparirebbe più.
let popupClosedThisLoad = false

function modeFor(pathname, cookieChosen) {
  const path = pathname.replace(/\/+$/, '') || '/'
  if (!isCapodannoActive() || NOTICE_EXCLUDED_PATHS.includes(path)) return null
  const bannerOnly = BANNER_ONLY_PATHS.includes(path)
  if (!bannerOnly && read(localStorage, SEEN_KEY) !== '1') return cookieChosen ? 'popup' : null
  if (popupClosedThisLoad || read(sessionStorage, BANNER_CLOSED_KEY)) return null
  return 'banner'
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function Popup({ onClose }) {
  const dialogRef = useRef(null)

  // Focus sul modale, Esc chiude, Tab gira tra X e pulsante; alla chiusura
  // il focus torna dov'era.
  useEffect(() => {
    const previous = document.activeElement
    dialogRef.current?.focus()

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose('esc')
        return
      }
      if (e.key !== 'Tab') return
      const focusable = dialogRef.current.querySelectorAll('a[href], button')
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement
      if (active === dialogRef.current || !dialogRef.current.contains(active)) {
        e.preventDefault()
        ;(e.shiftKey ? last : first).focus()
      } else if (e.shiftKey && active === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && active === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      if (previous instanceof HTMLElement && document.contains(previous)) previous.focus()
    }
  }, [onClose])

  return (
    <div className="capodanno-popup" onClick={(e) => e.target === e.currentTarget && onClose('overlay')}>
      <div
        ref={dialogRef}
        className="capodanno-popup__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="capodanno-popup-title"
        aria-describedby="capodanno-popup-text"
        tabIndex={-1}
      >
        <button type="button" className="capodanno-popup__close" aria-label="Chiudi" onClick={() => onClose('x')}>
          <CloseIcon />
        </button>
        <img
          className="capodanno-popup__img"
          src={ILLUSTRAZIONI.ballerini.src}
          width={ILLUSTRAZIONI.ballerini.width}
          height={ILLUSTRAZIONI.ballerini.height}
          alt=""
        />
        <h2 id="capodanno-popup-title" className="capodanno-popup__title">
          Capodanno 2027 da Vulcano
        </h2>
        <p id="capodanno-popup-text" className="capodanno-popup__text">
          {'Cenone di Capodanno con DJ\u00a0set fino a notte fonda.'}
        </p>
        <Link to={CAPODANNO_PATH} className="pill capodanno-popup__cta" onClick={() => onClose('cta')}>
          Scopri e prenota
        </Link>
      </div>
    </div>
  )
}

function Banner({ onClose }) {
  return (
    <div className="capodanno-banner">
      <Link
        to={CAPODANNO_PATH}
        className="capodanno-banner__link"
        onClick={() => track('capodanno_banner', { action: 'click' })}
      >
        Capodanno 2027 · cenone, DJ set, posti limitati — <span>Prenota</span>
      </Link>
      <button type="button" className="capodanno-banner__close" aria-label="Chiudi l'avviso Capodanno" onClick={onClose}>
        <CloseIcon />
      </button>
    </div>
  )
}

export default function CapodannoNotice() {
  const { pathname } = useLocation()
  // undefined = non ancora deciso (prerender e idratazione: nessun markup)
  const [mode, setMode] = useState(undefined)
  const [cookieChosen, setCookieChosen] = useState(false)

  useEffect(() => {
    if (!analyticsEnabled || storedConsent() !== null) {
      setCookieChosen(true)
      return
    }
    const onChoice = () => setCookieChosen(true)
    window.addEventListener(COOKIE_CHOICE_EVENT, onChoice)
    return () => window.removeEventListener(COOKIE_CHOICE_EVENT, onChoice)
  }, [])

  useEffect(() => {
    setMode(modeFor(pathname, cookieChosen))
  }, [pathname, cookieChosen])

  // Spazio del banner: c'è solo quando il banner c'è
  useEffect(() => {
    if (mode === undefined) return
    const root = document.documentElement
    if (mode === 'banner') root.setAttribute(BANNER_ATTR, 'banner')
    else root.removeAttribute(BANNER_ATTR)
  }, [mode])

  const closePopup = useRef((how) => {
    write(localStorage, SEEN_KEY)
    popupClosedThisLoad = true
    track('capodanno_popup', { action: how })
    setMode(null)
  }).current

  const closeBanner = () => {
    write(sessionStorage, BANNER_CLOSED_KEY)
    track('capodanno_banner', { action: 'close' })
    setMode(null)
  }

  if (mode === 'popup') return <Popup onClose={closePopup} />
  if (mode === 'banner') return <Banner onClose={closeBanner} />
  return null
}
