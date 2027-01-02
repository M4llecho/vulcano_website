import { useEffect, useRef, useState } from 'react'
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
// transizione(nuovo, applica), facoltativa: decide come passare al nuovo stato
// (es. con una dissolvenza). Va definita fuori dal componente.
export function useStatoMenu(transizione) {
  const [stato, setStato] = useState(adesso)
  const ultimo = useRef(stato)

  useEffect(() => {
    let timer
    let montato = true
    const aggiorna = () => {
      clearTimeout(timer)
      timer = setTimeout(aggiorna, 60_000 - (Date.now() % 60_000))
      const nuovo = adesso()
      if (uguali(ultimo.current, nuovo)) return
      ultimo.current = nuovo
      const applica = () => {
        if (montato && ultimo.current === nuovo) setStato(nuovo)
      }
      if (transizione) transizione(nuovo, applica)
      else applica()
    }
    aggiorna()
    document.addEventListener('visibilitychange', aggiorna)
    window.addEventListener('pageshow', aggiorna)
    window.addEventListener('focus', aggiorna)
    return () => {
      montato = false
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', aggiorna)
      window.removeEventListener('pageshow', aggiorna)
      window.removeEventListener('focus', aggiorna)
    }
  }, [transizione])

  return stato
}
