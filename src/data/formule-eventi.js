// Formule evento (pagina /events). Prezzi in euro a persona.

export const FORMULE = [
  {
    id: 'apericena',
    title: 'Apericena',
    items: [
      {
        includes: [
          'Cocktail classico',
          '1 a scelta tra frittini, bruschettine o lingotto di parmigiana',
          '1 pinsa da condividere in 2',
          'Acqua e servizio',
        ],
        price: 25,
      },
    ],
  },
  {
    id: 'dopocena',
    title: 'Dopocena',
    items: [
      { includes: ['Cocktail classico o bottiglia di vino ogni 4', 'Chips di patate', 'Servizio torta'], price: 20 },
      { includes: ['Cocktail classico o bottiglia di vino ogni 4', 'Servizio torta', 'Bollicine'], price: 20 },
      { includes: ['2 Cocktail classici', 'Servizio torta'], price: 25 },
      { includes: ['Cocktail classico o bottiglia di vino ogni 4', 'Frittini misti', 'Bollicine', 'Servizio torta'], price: 28 },
      { includes: ['2 Signature Cocktail', 'Chips', 'Servizio torta'], price: 28 },
    ],
  },
]
