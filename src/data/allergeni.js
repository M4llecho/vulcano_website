// Gli 11 allergeni del menu "La Cena", nell'ordine della legenda.
// La chiave corrisponde al file /img/allergeni/<chiave>.svg e ai valori
// usati in menu-cena.json.
export const ALLERGENI = {
  glutine: 'Glutine',
  latte: 'Latte',
  uova: 'Uova',
  pesce: 'Pesce',
  crostacei: 'Crostacei',
  molluschi: 'Molluschi',
  soia: 'Soia',
  sesamo: 'Sesamo',
  senape: 'Senape',
  solfiti: 'Solfiti',
  frutta_a_guscio: 'Frutta a guscio',
}

export const allergenIcon = (key) => `/img/allergeni/${key}.svg`
