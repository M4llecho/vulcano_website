// Script minimo che scripts/prerender.mjs incorpora nel <head> di spa.html.
// Prima ancora di React mette lo sfondo del tema giusto su /menu, /apericena e
// /vini (niente lampo nero di giorno) e precarica font e illustrazione del
// momento. Gli orari arrivano da orari-menu.js, come nel resto del sito.
/* global __QR_FONTS__ */
import { COPERTINE } from './data/copertine'
import { statoMenu, VINI_ATTIVI } from './data/orari-menu'
import { normalizePath } from './qr-pages'

const { tema, evidenza, apericenaVisibile } = statoMenu()
const path = normalizePath(location.pathname)
const apericena = path === '/apericena' && apericenaVisibile
const vini = path === '/vini' && VINI_ATTIVI
// Fuori orario o da spente, /apericena e /vini rimandano a /menu
const hub = !apericena && !vini && ['/menu', '/apericena', '/vini'].includes(path)

function preload(href, as) {
  const link = document.createElement('link')
  link.rel = 'preload'
  link.as = as
  link.href = href
  if (as === 'font') link.crossOrigin = ''
  document.head.appendChild(link)
}

if (hub || apericena || vini) {
  const temaPagina = apericena ? 'giorno' : tema
  document.documentElement.dataset.qrTema = temaPagina
  preload(__QR_FONTS__[temaPagina], 'font')
  if (!vini) preload(COPERTINE[apericena ? 'apericena' : evidenza].src, 'image')
}
