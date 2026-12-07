import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Home from './components/Home'
import Cocktails from './components/Cocktails'
import Food from './components/Food'
import BookingInfo from './components/BookingInfo'
import Events from './components/Events'
import AfterDinner from './components/AfterDinner'
import SiteHeader from './components/SiteHeader'
import SiteFooter from './components/SiteFooter'
import './App.css'

// Cambio pagina: in cima, oppure all'ancora se l'URL ha un hash (/#prenota).
function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        el.scrollIntoView()
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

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
      <ScrollToTop />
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
