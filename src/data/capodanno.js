// Capodanno 2027: testi della pagina /capodanno e regole della notifica
// (pop-up alla prima visita, poi banner in cima). Unica fonte: la usano la
// pagina, src/components/CapodannoNotice.jsx e lo script inline che
// vite.config.js mette nell'<head> per riservare lo spazio del banner.

export const CAPODANNO_PATH = '/capodanno'

// Notifica attiva fino al 31 dicembre 2026 compreso, ora di Roma (CET, +01:00).
// Dal 1° gennaio né pop-up né banner, senza toccare il codice.
export const CAPODANNO_DEADLINE = Date.parse('2026-12-31T23:59:59+01:00')
export const isCapodannoActive = (now = Date.now()) => now <= CAPODANNO_DEADLINE

// localStorage: il pop-up è già stato visto (e chiuso)
export const SEEN_KEY = 'vulcano_capodanno_seen'
// sessionStorage: banner chiuso con la X in questa visita
export const BANNER_CLOSED_KEY = 'vulcano_capodanno_banner_closed'

// Pagine senza notifica: la pagina dell'evento
export const NOTICE_EXCLUDED_PATHS = [CAPODANNO_PATH]
// Pagine con il solo banner, mai il pop-up, anche a chi non l'ha mai visto:
// il menu da QR al tavolo
export const BANNER_ONLY_PATHS = ['/afterdinner']

export const WHATSAPP_URL =
  'https://wa.me/393514072720?text=Ciao!%20Vorrei%20prenotare%20un%20tavolo%20per%20il%20Capodanno%20da%20Vulcano.'
export const PHONE = { label: '351 407 2720', tel: '+393514072720' }

export const INFO = [
  { title: 'Ore 21:00', text: 'Inizio cena' },
  { title: 'DJ set', text: 'Fino a notte fonda' },
  { title: 'Posti limitati', text: 'Su prenotazione' },
]

// Stesso formato delle sezioni del menu (src/components/food/MenuSection.jsx)
export const MENU = [
  {
    id: 'antipasti',
    title: 'Antipasti',
    items: [
      { name: 'Carpaccio di black angus', desc: 'con insalatina di germogli, fiori e frutti di bosco' },
      { name: 'Carciofo alla romana' },
    ],
  },
  {
    id: 'primi',
    title: 'Primi',
    items: [
      { name: 'Agnolotti di carne', desc: 'burro e salvia' },
      { name: 'Risotto ai funghi porcini' },
    ],
  },
  {
    id: 'secondo',
    title: 'Secondo',
    items: [{ name: 'Maialino al forno con patate' }],
  },
  {
    id: 'dolce',
    title: 'Dolce',
    items: [{ name: 'Millefoglie al cucchiaio' }],
  },
  {
    id: 'mezzanotte',
    title: 'A mezzanotte',
    items: [{ name: 'Cotechino e lenticchie' }, { name: 'Brindisi di mezzanotte' }],
  },
]
