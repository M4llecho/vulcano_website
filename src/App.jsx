import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Home from './components/Home'
import Cocktails from './components/Cocktails'
import Food from './components/Food'
import BookingInfo from './components/BookingInfo'
import Events from './components/Events'
import AfterDinner from './components/AfterDinner'
import MenuHub from './components/MenuHub'
import Apericena from './components/Apericena'
import WineList from './components/WineList'
import Privacy from './components/Privacy'
import NotFound from './components/NotFound'
import SiteHeader from './components/SiteHeader'
import SiteFooter from './components/SiteFooter'
import CookieBanner from './components/CookieBanner'
import MenuBackLink from './components/MenuBackLink'
import { isQrPage } from './qr-pages'
import './App.css'

// Come nel vecchio sito: a ogni cambio pagina si torna in cima, e il resto
// (swipe indietro di Safari, ripristino della posizione) lo fa il browser.
// Unica aggiunta: se l'URL ha una sezione (/#prenota) si scorre lì.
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

// Le pagine da QR (src/qr-pages.js) hanno il loro header, niente navigazione del sito.
function Header() {
  const { pathname } = useLocation()
  return isQrPage(pathname) ? null : <SiteHeader />
}

// Tutto il sito senza il router: nel browser lo avvolge BrowserRouter
// (App, qui sotto), nel prerender in build StaticRouter (entry-server.jsx).
export function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <MenuBackLink />
      <main className="app">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cocktails" element={<Cocktails />} />
          <Route path="/food" element={<Food />} />
          <Route path="/info" element={<BookingInfo />} />
          <Route path="/events" element={<Events />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/afterdinner" element={<AfterDinner />} />
          <Route path="/menu" element={<MenuHub />} />
          <Route path="/apericena" element={<Apericena />} />
          <Route path="/vini" element={<WineList />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <SiteFooter />
      <CookieBanner />
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}

export default App
