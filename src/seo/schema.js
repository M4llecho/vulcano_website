// Dati strutturati schema.org (JSON-LD), costruiti dagli stessi dati che
// mostra il sito: contatti e orari da data/site.js, formule e testi evento da
// data/formule-eventi.js e data/eventi.js. Nessun dato inventato: niente
// aggregateRating, niente Event con date.

import { SITE_URL, SITE_NAME, ADDRESS, GEO, PHONES, HOURS, SOCIAL } from '../data/site'
import { FORMULE } from '../data/formule-eventi'
import { OCCASIONI, FAQ } from '../data/eventi'

export const RESTAURANT_ID = `${SITE_URL}/#restaurant`

const AREA_SERVED = [
  { '@type': 'City', name: 'Roma' },
  { '@type': 'Place', name: 'Ponte Milvio, Roma' },
]

export function restaurant() {
  return {
    '@type': ['Restaurant', 'BarOrPub', 'NightClub'],
    '@id': RESTAURANT_ID,
    name: SITE_NAME,
    alternateName: 'VULCANO - Dinner to Club',
    description:
      'Dinner to Club a Ponte Milvio: cucina mediterranea con pizza, terrazza, cocktail bar, eventi privati e DJ set nel weekend a Roma nord.',
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/icons/logo-512.png`,
    image: [`${SITE_URL}/og/vulcano-og.jpg`, `${SITE_URL}/icons/logo-512.png`],
    telephone: PHONES[0].tel,
    priceRange: '€€',
    address: {
      '@type': 'PostalAddress',
      streetAddress: ADDRESS.street,
      addressLocality: ADDRESS.city,
      postalCode: ADDRESS.postalCode,
      addressRegion: 'RM',
      addressCountry: 'IT',
    },
    geo: { '@type': 'GeoCoordinates', latitude: GEO.latitude, longitude: GEO.longitude },
    hasMap: GEO.mapUrl,
    areaServed: AREA_SERVED,
    servesCuisine: ['Mediterranean', 'Pizza', 'Cocktail Bar'],
    menu: `${SITE_URL}/food`,
    acceptsReservations: true,
    openingHoursSpecification: HOURS.filter((h) => h.opens).map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    })),
    sameAs: [SOCIAL.instagram, SOCIAL.facebook, SOCIAL.tripadvisor, GEO.mapUrl],
  }
}

// Home › pagina
export function breadcrumb(path, name) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name, item: `${SITE_URL}${path}` },
    ],
  }
}

// /events: un Service per occasione, offerto dal ristorante, più le formule
// con prezzo reale come catalogo di offerte.
export function eventServices() {
  const formule = {
    '@type': 'Service',
    '@id': `${SITE_URL}/events#formule`,
    name: 'Formule evento per gruppi',
    description: 'Formule di apericena e dopocena per tavoli da 8 persone in su.',
    provider: { '@id': RESTAURANT_ID },
    areaServed: AREA_SERVED,
    url: `${SITE_URL}/events`,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Formule evento',
      itemListElement: FORMULE.flatMap(({ title, items }) =>
        items.map(({ includes, price }) => ({
          '@type': 'Offer',
          name: `${title}: ${includes.join(', ')}`,
          price,
          priceCurrency: 'EUR',
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price,
            priceCurrency: 'EUR',
            referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitText: 'persona' },
          },
        }))
      ),
    },
  }

  const occasioni = OCCASIONI.map(({ id, service, text }) => ({
    '@type': 'Service',
    '@id': `${SITE_URL}/events#${id}`,
    name: service,
    serviceType: service,
    description: text,
    provider: { '@id': RESTAURANT_ID },
    areaServed: AREA_SERVED,
    url: `${SITE_URL}/events#${id}`,
  }))

  return [formule, ...occasioni]
}

// Su /events il ristorante dichiara anche cosa offre
export function restaurantWithOffers() {
  return {
    ...restaurant(),
    makesOffer: eventServices().map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@id': s['@id'] },
    })),
  }
}

export function faqPage() {
  return {
    '@type': 'FAQPage',
    '@id': `${SITE_URL}/events#faq`,
    mainEntity: FAQ.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  }
}

// Un solo blocco JSON-LD per pagina. "<" escapato: il JSON finisce dentro <script>.
export const toJsonLd = (nodes) =>
  JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }).replace(/</g, '\\u003c')
