// Orari dei menù: unica fonte per /menu, /apericena, /vini e per la lista
// notturna dei cocktail su /afterdinner. Per cambiare un orario basta
// modificare le costanti qui sotto.
// Gli orari di apertura del locale sono un'altra cosa: src/data/site.js.

// Sempre l'ora del locale, mai quella del telefono.
const FUSO = 'Europe/Rome'

// La giornata di servizio va dalle 06:00 alle 05:59 del giorno dopo: l'una di
// notte di sabato conta ancora come venerdì. I giorni qui sotto sono sempre
// giorni di servizio.
const INIZIO_GIORNATA = '06:00'

// Menù in evidenza su /menu: ognuno parte all'ora indicata e dura fino al
// successivo (l'ultimo fino a fine giornata). Prima dell'apertura: La Cena.
const EVIDENZA = [
  { menu: 'cena', da: '06:00' },
  { menu: 'apericena', da: '18:30' },
  { menu: 'cena', da: '20:00' },
  { menu: 'dopocena', da: '22:30' },
]

// Da quest'ora l'apericena sparisce; ricompare a inizio giornata.
const FINE_APERICENA = { ven: '21:00', sab: '21:00', altri: '22:30' }

// Carta dei vini: spenta finché non ci sono i dati in src/data/vini.js.
// Da spenta il pulsante su /menu è nascosto e /vini rimanda a /menu.
export const VINI_ATTIVI = false

// Da quest'ora, tutti i giorni, valgono i prezzi dopocena dei vini.
export const VINI_DOPOCENA = '22:30'

// Nelle notti di questi giorni la tab Cocktails di /afterdinner mostra solo i
// classici ("a" esclusa).
const COCKTAIL_NOTTE = { giorni: ['ven', 'sab'], da: '00:30', a: '03:00' }

const GIORNI = ['dom', 'lun', 'mar', 'mer', 'gio', 'ven', 'sab']
const GIORNI_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const GIORNO_INTERO = 24 * 60

const inMinuti = (ora) => {
  const [h, m] = ora.split(':').map(Number)
  return h * 60 + m
}
const INIZIO = inMinuti(INIZIO_GIORNATA)

// Minuti dalla mezzanotte del giorno di servizio: le 00:30 diventano 24:30.
const nelServizio = (ora) => {
  const minuti = inMinuti(ora)
  return minuti < INIZIO ? minuti + GIORNO_INTERO : minuti
}

function oraDiServizio(now, fuso) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', {
      timeZone: fuso,
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    }).formatToParts(now).map((p) => [p.type, p.value])
  )
  const oggi = GIORNI_EN.indexOf(parts.weekday)
  const ora = `${parts.hour}:${parts.minute}`
  const primaDellInizio = inMinuti(ora) < INIZIO
  return {
    giorno: GIORNI[primaDellInizio ? (oggi + 6) % 7 : oggi],
    minuti: nelServizio(ora),
  }
}

// Cosa mostrare in un dato istante. Il fuso si cambia solo per simulare
// un orario in sviluppo (src/useStatoMenu.js).
export function statoMenu(now = new Date(), fuso = FUSO) {
  const { giorno, minuti } = oraDiServizio(now, fuso)
  const evidenza = EVIDENZA.filter(({ da }) => minuti >= nelServizio(da)).at(-1).menu
  return {
    evidenza,
    // Aspetto di /menu e /vini: come /food, e come /afterdinner dal dopocena
    tema: evidenza === 'dopocena' ? 'notte' : 'giorno',
    apericenaVisibile: minuti < nelServizio(FINE_APERICENA[giorno] ?? FINE_APERICENA.altri),
    fasciaVini: minuti < nelServizio(VINI_DOPOCENA) ? 'cena' : 'dopocena',
    cocktailNotte:
      COCKTAIL_NOTTE.giorni.includes(giorno) &&
      minuti >= nelServizio(COCKTAIL_NOTTE.da) &&
      minuti < nelServizio(COCKTAIL_NOTTE.a),
  }
}
