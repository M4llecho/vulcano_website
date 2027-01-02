import test from 'node:test'
import assert from 'node:assert/strict'
import { statoMenu } from '../src/data/orari-menu.js'

// Gennaio 2027, ora solare: Roma = UTC+1. Il 5 è martedì, l'8 venerdì.
const roma = (giorno, ora) => new Date(`2027-01-${giorno}T${ora}:00+01:00`)

const CASI = [
  // quando, giorno, ora, evidenza, apericena, vini, cocktail notturni
  ['ven 20:59', '08', '20:59', 'cena', true, 'cena', false],
  ['ven 21:00', '08', '21:00', 'cena', false, 'cena', false],
  ['sab 20:59', '09', '20:59', 'cena', true, 'cena', false],
  ['sab 21:00', '09', '21:00', 'cena', false, 'cena', false],
  ['mar 19:59', '05', '19:59', 'apericena', true, 'cena', false],
  ['mar 20:00', '05', '20:00', 'cena', true, 'cena', false],
  ['mar 22:29', '05', '22:29', 'cena', true, 'cena', false],
  ['mar 22:30', '05', '22:30', 'dopocena', false, 'dopocena', false],
  ['ven 01:00', '08', '01:00', 'dopocena', false, 'dopocena', false],
  ['sab 00:29', '09', '00:29', 'dopocena', false, 'dopocena', false],
  ['sab 00:30', '09', '00:30', 'dopocena', false, 'dopocena', true],
  ['sab 01:00', '09', '01:00', 'dopocena', false, 'dopocena', true],
  ['sab 02:59', '09', '02:59', 'dopocena', false, 'dopocena', true],
  ['sab 03:00', '09', '03:00', 'dopocena', false, 'dopocena', false],
  ['dom 00:29', '10', '00:29', 'dopocena', false, 'dopocena', false],
  ['dom 00:30', '10', '00:30', 'dopocena', false, 'dopocena', true],
  ['dom 02:59', '10', '02:59', 'dopocena', false, 'dopocena', true],
  ['dom 03:00', '10', '03:00', 'dopocena', false, 'dopocena', false],
  ['lun 01:00', '11', '01:00', 'dopocena', false, 'dopocena', false],
  ['dom 05:59', '10', '05:59', 'dopocena', false, 'dopocena', false],
  ['dom 06:00', '10', '06:00', 'cena', true, 'cena', false],
  ['ven 18:29', '08', '18:29', 'cena', true, 'cena', false],
  ['ven 18:30', '08', '18:30', 'apericena', true, 'cena', false],
  ['ven 19:59', '08', '19:59', 'apericena', true, 'cena', false],
  ['ven 20:00', '08', '20:00', 'cena', true, 'cena', false],
  ['mar 18:30', '05', '18:30', 'apericena', true, 'cena', false],
]

for (const [quando, giorno, ora, evidenza, apericenaVisibile, fasciaVini, cocktailNotte] of CASI) {
  test(quando, () => {
    assert.deepEqual(statoMenu(roma(giorno, ora)), {
      evidenza,
      tema: fasciaVini === 'dopocena' ? 'notte' : 'giorno',
      apericenaVisibile,
      fasciaVini,
      cocktailNotte,
    })
  })
}

test('ora legale: a luglio Roma è UTC+2', () => {
  assert.equal(statoMenu(new Date('2027-07-06T20:29:00Z')).fasciaVini, 'cena')
  assert.equal(statoMenu(new Date('2027-07-06T20:30:00Z')).fasciaVini, 'dopocena')
})
