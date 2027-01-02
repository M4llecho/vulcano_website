// Dati di contatto e orari: unica fonte per header, footer, sezione Prenota,
// /info e JSON-LD. Per cambiare gli orari basta modificare HOURS.

export const SITE_URL = 'https://www.vulcanopontemilvio.com'
export const SITE_NAME = 'Vulcano Ponte Milvio'

// Google Analytics 4 (src/analytics.js). Parte solo con il consenso al banner
// cookie, e il banner compare solo se c'è la pagina della privacy: con
// PRIVACY_URL a null spariscono banner, GA e link nel footer.
export const GA_MEASUREMENT_ID = 'G-76XFF6LSWZ'
export const PRIVACY_URL = '/privacy'

// Umami Cloud (src/analytics.js): statistiche anonime senza cookie, attive per
// tutti i visitatori senza bisogno di consenso. Website ID e URL dello script
// si copiano dalla dashboard di Umami. Con l'ID a null Umami è spento.
export const UMAMI_WEBSITE_ID = '62cbeec2-d44c-4c4b-837b-5b54604b2f31'
export const UMAMI_SCRIPT_URL = 'https://cloud.umami.is/script.js'
// Umami conta solo questi domini: fuori anteprime Vercel e localhost
export const UMAMI_DOMAINS = ['www.vulcanopontemilvio.com', 'vulcanopontemilvio.com']

export const ADDRESS = {
  street: 'Via Flaminia, 479',
  postalCode: '00191',
  city: 'Roma',
  mapsUrl: 'https://maps.app.goo.gl/eWWJ1ZGWRX8KYLYt8',
}

// Posizione dalla scheda Google del locale (dati strutturati)
export const GEO = {
  latitude: 41.9381354,
  longitude: 12.4679681,
  mapUrl: 'https://www.google.com/maps?cid=7276291449939272560',
}

export const PHONES = [
  { label: '+39 351 407 2720', tel: '+393514072720' },
  { label: '+39 06 841 6419', tel: '+39068416419' },
]

const WHATSAPP_NUMBER = '393514072720'
const WHATSAPP_MESSAGE = 'Ciao! Vorrei prenotare un tavolo da Vulcano.'
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`

export const SOCIAL = {
  instagram: 'https://instagram.com/vulcanopontemilvio/',
  facebook: 'https://www.facebook.com/VulcanoPonteMilvio/',
  tripadvisor:
    'https://www.tripadvisor.it/Restaurant_Review-g187791-d26909401-Reviews-Vulcano_Ponte_Milvio-Rome_Lazio.html',
}

// days: giorni schema.org per il JSON-LD; opens/closes null = chiuso
export const HOURS = [
  { label: 'Lunedì', days: ['Monday'], opens: null, closes: null },
  { label: 'Mar - Gio', days: ['Tuesday', 'Wednesday', 'Thursday'], opens: '18:30', closes: '02:00' },
  { label: 'Ven - Sab', days: ['Friday', 'Saturday'], opens: '18:30', closes: '02:30' },
  { label: 'Domenica', days: ['Sunday'], opens: '18:30', closes: '02:00' },
]

export const formatHours = ({ opens, closes }) =>
  opens ? `${opens} - ${closes}` : 'Chiuso'
