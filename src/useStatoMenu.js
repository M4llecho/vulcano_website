import { useEffect, useState } from 'react'
import { statoMenu } from './data/orari-menu'

// Solo in sviluppo (npm run dev) si può simulare un'ora di Roma, ferma, con
// ?ora=2027-01-08T20:59. In produzione conta esclusivamente l'orario vero.
const ORA_SIMULATA = import.meta.env.DEV
  ? new URLSearchParams(window.location.search).get('ora')
  : null

const adesso = () =>
  ORA_SIMULATA ? statoMenu(new Date(`${ORA_SIMULATA}Z`), 'UTC') : statoMenu()

const uguali = (a, b) => Object.keys(a).every((key) => a[key] === b[key])

// Fascia corrente (src/data/orari-menu.js). Si aggiorna allo scoccare di ogni
// minuto e quando il telefono o la scheda tornano attivi. Solo per pagine non
// prerenderizzate: in build l'ora sarebbe quella della build.
export function useStatoMenu() {
  const [stato, setStato] = useState(adesso)

  useEffect(() => {
    let timer
    const aggiorna = () => {
      clearTimeout(timer)
      timer = setTimeout(aggiorna, 60_000 - (Date.now() % 60_000))
      const nuovo = adesso()
      setStato((prima) => (uguali(prima, nuovo) ? prima : nuovo))
    }
    aggiorna()
    document.addEventListener('visibilitychange', aggiorna)
    window.addEventListener('pageshow', aggiorna)
    window.addEventListener('focus', aggiorna)
    return () => {
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', aggiorna)
      window.removeEventListener('pageshow', aggiorna)
      window.removeEventListener('focus', aggiorna)
    }
  }, [])

  return stato
}
