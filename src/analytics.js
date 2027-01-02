// Due strumenti:
// - Umami: statistiche anonime, senza cookie né dati personali, per tutti.
// - Google Analytics 4 con consenso (Consent Mode v2, modalità base).
// gtag.js viene caricato SOLO dopo "Accetta" nel banner: prima non parte
// nessuna richiesta verso Google e non viene scritto nessun cookie.
// La scelta resta in localStorage; si cambia da "Preferenze cookie" nel footer.

import {
  GA_MEASUREMENT_ID,
  PRIVACY_URL,
  UMAMI_DOMAINS,
  UMAMI_SCRIPT_URL,
  UMAMI_WEBSITE_ID,
} from './data/site'

const STORAGE_KEY = 'vulcano-cookie-consent' // 'granted' | 'denied'
export const OPEN_PREFERENCES_EVENT = 'vulcano:cookie-preferences'

export const analyticsEnabled = Boolean(GA_MEASUREMENT_ID && PRIVACY_URL) && !import.meta.env.DEV

const umamiEnabled = Boolean(UMAMI_WEBSITE_ID) && !import.meta.env.DEV
let umamiLoaded = false
// Eventi arrivati prima che lo script sia pronto: partono al suo caricamento.
// Solo per Umami: gli eventi senza consenso non vanno mai a GA, nemmeno dopo.
const umamiQueue = []

// Umami non usa cookie né salva l'IP: parte subito, senza consenso. Conta da
// solo i cambi di pagina della SPA (history API).
export function loadUmami() {
  if (!umamiEnabled || umamiLoaded) return
  umamiLoaded = true
  const script = document.createElement('script')
  script.defer = true
  script.src = UMAMI_SCRIPT_URL
  script.dataset.websiteId = UMAMI_WEBSITE_ID
  script.dataset.domains = UMAMI_DOMAINS.join(',')
  script.onload = () => {
    umamiQueue.forEach(([name, params]) => window.umami?.track(name, params))
    umamiQueue.length = 0
  }
  document.head.appendChild(script)
}

let loaded = false
// GA attivo: caricato e con consenso. Dopo un "Rifiuta" lo script resta in
// pagina fino al prossimo caricamento, ma non riceve più eventi.
const active = () => loaded && storedConsent() === 'granted'

function gtag() {
  window.dataLayer.push(arguments)
}

export function storedConsent() {
  try {
    return localStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

// Opt-out ufficiale di Google: con il flag a true gtag non invia più nulla
const setDisabled = (value) => {
  window[`ga-disable-${GA_MEASUREMENT_ID}`] = value
}

function load() {
  if (!analyticsEnabled) return
  setDisabled(false)
  if (loaded) return
  loaded = true
  window.dataLayer = window.dataLayer || []
  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'granted',
  })
  gtag('js', new Date())
  // le page view le mandiamo noi a ogni cambio pagina (è una SPA)
  gtag('config', GA_MEASUREMENT_ID, { send_page_view: false })

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`
  document.head.appendChild(script)
}

// Da chiamare all'avvio: se il consenso c'è già, carica GA
export function initAnalytics() {
  if (storedConsent() === 'granted') load()
}

export function setConsent(granted) {
  try {
    localStorage.setItem(STORAGE_KEY, granted ? 'granted' : 'denied')
  } catch {
    // storage non disponibile: la scelta vale solo per questa visita
  }
  if (granted) {
    load()
    trackPageView()
    return
  }
  if (loaded) {
    setDisabled(true)
    gtag('consent', 'update', { analytics_storage: 'denied' })
    // via i cookie di GA già scritti (_ga, _ga_<id>)
    const domain = location.hostname.replace(/^www\./, '')
    document.cookie.split(';').map((c) => c.trim().split('=')[0])
      .filter((name) => name === '_ga' || name.startsWith('_ga_'))
      .forEach((name) => {
        for (const d of ['', `; domain=.${domain}`]) {
          document.cookie = `${name}=; Max-Age=0; path=/${d}`
        }
      })
  }
}

export function openCookiePreferences() {
  window.dispatchEvent(new Event(OPEN_PREFERENCES_EVENT))
}

export function trackPageView() {
  if (!active()) return
  gtag('event', 'page_view', {
    page_location: location.href,
    page_path: location.pathname,
    page_title: document.title,
  })
}

// Click ed eventi: sempre a Umami (anonimo), a GA solo con consenso.
export function track(name, params = {}) {
  if (window.umami) window.umami.track(name, params)
  else if (umamiEnabled) umamiQueue.push([name, params])
  initAnalytics() // su una pagina appena aperta GA può non essere ancora partito
  if (active()) gtag('event', name, params)
}
