import { BrowserRouter, Routes, Route, useLocation, useNavigationType } from 'react-router-dom'
import { useEffect, useLayoutEffect } from 'react'
import Home from './components/Home'
import Cocktails from './components/Cocktails'
import Food from './components/Food'
import BookingInfo from './components/BookingInfo'
import Events from './components/Events'
import AfterDinner from './components/AfterDinner'
import SiteHeader from './components/SiteHeader'
import SiteFooter from './components/SiteFooter'
import './App.css'

// Posizione di scroll per ogni voce della cronologia (location.key)
const SCROLL_KEY = 'vulcano-scroll'
const savedPositions = (() => {
  try {
    return new Map(JSON.parse(sessionStorage.getItem(SCROLL_KEY)) || [])
  } catch {
    return new Map()
  }
})()

// Lo scroll lo gestiamo noi (ScrollManager): il ripristino automatico del
// browser va spento subito, prima del primo render, altrimenti ricaricando
// la pagina il browser la riporta a metà invece che sul video.
if ('scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual'
}

// Chiave della voce di cronologia attualmente mostrata
let activeKey = null
let initialKey = null
let hasNavigated = false

// Scroll tra le pagine come in un'app:
// - pagina nuova (link): in cima, o alla sezione se l'URL ha un hash (/#prenota)
// - indietro/avanti (swipe su iPhone, tasti del browser): torna dov'eri
function ScrollManager() {
  const location = useLocation()
  const navigationType = useNavigationType()

  // Salva la posizione della pagina corrente mentre si scorre. Gli eventi di
  // scroll che arrivano dopo il cambio pagina (es. il "torna in cima" della
  // pagina nuova) non devono sovrascrivere la posizione della pagina vecchia.
  useEffect(() => {
    const key = location.key
    let frame = 0
    const save = () => {
      if (activeKey !== key) return
      const y = window.scrollY
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        if (activeKey !== key) return
        savedPositions.set(key, y)
        try {
          sessionStorage.setItem(SCROLL_KEY, JSON.stringify([...savedPositions].slice(-50)))
        } catch {
          // sessionStorage pieno o non disponibile: pazienza
        }
      })
    }
    window.addEventListener('scroll', save, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', save)
    }
  }, [location.key])

  useLayoutEffect(() => {
    activeKey = location.key
    // Al caricamento React Router segnala 'POP' anche se non si sta tornando
    // indietro: si ripristina solo dopo almeno un cambio pagina in questa
    // visita, altrimenti si parte dall'alto (o dalla sezione dell'hash).
    if (initialKey === null) initialKey = location.key
    if (location.key !== initialKey) hasNavigated = true
    if (hasNavigated && navigationType === 'POP' && savedPositions.has(location.key)) {
      window.scrollTo(0, savedPositions.get(location.key))
      return
    }
    if (location.hash) {
      const el = document.getElementById(location.hash.slice(1))
      if (el) {
        el.scrollIntoView()
        return
      }
    }
    window.scrollTo(0, 0)
  }, [location.key, location.hash, navigationType])

  return null
}

// /afterdinner è il menu da QR: tiene il suo header, niente navigazione del sito.
function Header() {
  const { pathname } = useLocation()
  return pathname === '/afterdinner' ? null : <SiteHeader />
}

function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Header />
      <main className="app">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cocktails" element={<Cocktails />} />
          <Route path="/food" element={<Food />} />
          <Route path="/info" element={<BookingInfo />} />
          <Route path="/events" element={<Events />} />
          <Route path="/afterdinner" element={<AfterDinner />} />
        </Routes>
      </main>
      <SiteFooter />
    </BrowserRouter>
  )
}

export default App
