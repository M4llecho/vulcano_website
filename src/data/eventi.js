// Testi della pagina /events: occasioni e domande frequenti.
// Sono anche la fonte dei dati strutturati (Service e FAQPage, src/seo/schema.js),
// così quello che legge Google coincide sempre con quello che è sulla pagina.
// Solo informazioni reali: niente capienze o numeri che non abbiamo.

import { PHONES } from './site'

const WHATSAPP_NUMBER = '393514072720'
export const eventWhatsappUrl = (occasione) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    occasione
      ? `Ciao, vorrei organizzare ${occasione} da Vulcano.`
      : 'Ciao, vorrei organizzare un evento da Vulcano.'
  )}`

export const OCCASIONI = [
  {
    id: 'lauree',
    title: 'Feste di laurea',
    service: 'Feste di laurea',
    text:
      "Dalla proclamazione al brindisi: per la festa di laurea puoi cominciare con l'apericena, con un cocktail, uno sfizio a scelta e la pinsa da condividere, oppure raggiungerci dopo cena con bollicine e servizio torta. Le formule valgono dai tavoli da 8 persone in su; per gruppi più numerosi organizziamo insieme spazi e menù.",
    whatsapp: 'una festa di laurea',
  },
  {
    id: 'aziendali',
    title: 'Feste aziendali e cene di lavoro',
    service: 'Feste aziendali e cene di lavoro',
    text:
      "Cene di team, serate con clienti, feste di fine anno: prepariamo un menù dedicato di cucina mediterranea e una drink list su misura, in un'area riservata o con l'intero locale in esclusiva. Ti aiutiamo a impostare la serata, dall'aperitivo al dopocena.",
    whatsapp: 'una festa aziendale',
  },
  {
    id: 'compleanni',
    title: 'Compleanni',
    service: 'Feste di compleanno',
    text:
      'Un tavolo per gli amici, la torta al momento giusto e i cocktail del nostro bar: le formule dopocena includono il servizio torta e, dal venerdì alla domenica, la festa continua con il DJ set.',
    whatsapp: 'un compleanno',
  },
  {
    id: 'private',
    title: 'Feste private',
    service: 'Feste private',
    text:
      'Anniversari, ricorrenze di famiglia, una serata tra amici: scegliamo con te il formato giusto, dalla cena in sala o in terrazza al dopocena tra cocktail e musica, con un menù pensato per i tuoi ospiti.',
    whatsapp: 'una festa privata',
  },
  {
    id: 'esclusiva',
    title: 'Eventi in esclusiva e sale dedicate',
    service: 'Eventi privati in esclusiva',
    text:
      "Per gli eventi più importanti puoi riservare un'area dedicata o l'intera location: la sala e, su richiesta, la terrazza. Concordiamo menù personalizzati, drink list e musica su misura: ogni dettaglio è costruito intorno alla tua serata.",
    whatsapp: 'un evento in esclusiva',
  },
  {
    id: 'dj-set',
    title: 'DJ set e soft clubbing',
    service: 'Serate con DJ set',
    text:
      'Venerdì, sabato e domenica, dalle 23:30, la musica sale con i resident DJ: reggaeton, italiana e techno. Prenotare un tavolo per il dopocena è il modo più semplice per festeggiare senza perdere il posto.',
    whatsapp: 'una serata con DJ set',
  },
]

export const FAQ = [
  {
    q: 'Si possono organizzare feste di laurea da Vulcano?',
    a: "Sì. Per le lauree proponiamo l'apericena a 25€ a persona e formule dopocena da 20€, valide per tavoli da 8 persone in su. Per gruppi più grandi o per un menù dedicato scrivici su WhatsApp con la data e il numero di ospiti.",
  },
  {
    q: 'Fate feste aziendali e feste private?',
    a: "Sì: cene aziendali, feste di fine anno, anniversari e ricorrenze. Possiamo riservare un'area dedicata o l'intera location in esclusiva, con menù e drink list su misura.",
  },
  {
    q: "C'è il DJ set?",
    a: 'Sì, il venerdì, il sabato e la domenica nel dopocena, dalle 23:30, con i nostri resident DJ: reggaeton, italiana e techno.',
  },
  {
    q: 'Qual è la capienza per gli eventi?',
    a: "Dipende dal formato: tavolo riservato, area dedicata o locale in esclusiva, in sala o in terrazza. Scrivici il numero di ospiti e la data e ti proponiamo la soluzione più adatta.",
  },
  {
    q: 'Come si prenota un evento?',
    a: `Su WhatsApp o al telefono, al ${PHONES[0].label}: indicaci data, numero di ospiti e la formula che ti interessa. Nel fine settimana conviene prenotare con anticipo.`,
  },
  {
    q: "Ci sono regole per l'ingresso?",
    a: "Il venerdì, il sabato e durante gli eventi speciali l'ingresso è riservato ai maggiorenni e soggetto a selezione. È richiesto un abbigliamento curato, smart casual o elegante.",
  },
]
