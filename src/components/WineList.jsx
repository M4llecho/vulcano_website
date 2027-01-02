import { useEffect, useRef } from 'react'
import { Navigate } from 'react-router-dom'
import { track } from '../analytics'
import { VINI_ATTIVI, VINI_DOPOCENA } from '../data/orari-menu'
import { VINI } from '../data/vini'
import { dissolvi } from '../dissolvenza'
import { useStatoMenu } from '../useStatoMenu'
import QrPage from './QrPage'

const CATEGORIE = [...new Set(VINI.map((v) => v.categoria))]

const cambiaCarta = (_, applica) => dissolvi(applica)

function Carta() {
  const { fasciaVini, tema } = useStatoMenu(cambiaCarta)
  const dopocena = fasciaVini === 'dopocena'
  const titolo = `Carta dei vini · ${dopocena ? 'Dopocena' : 'Cena'}`

  // Una visita = un evento, con la fascia trovata all'apertura
  const fasciaIniziale = useRef(fasciaVini)
  useEffect(() => {
    track('wine_list_view', { fascia: fasciaIniziale.current })
  }, [])

  return (
    <QrPage tema={tema} metaTitle={titolo} className="vini">
      <h1 className="vini__titolo">{titolo}</h1>
      {!dopocena && <p className="vini__avviso">Dalle {VINI_DOPOCENA} prezzi dopocena</p>}
      {CATEGORIE.map((categoria) => (
        <section className="vini__categoria" key={categoria}>
          <h2>{categoria}</h2>
          <ul>
            {VINI.filter((v) => v.categoria === categoria).map((v) => (
              <li key={`${v.cantina} ${v.nome}`}>
                <p className="vini__nome">{v.nome}</p>
                <p className="vini__prezzo">€ {dopocena ? v.prezzoDopocena : v.prezzoCena}</p>
                <p className="vini__cantina">{v.cantina}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </QrPage>
  )
}

export default function WineList() {
  return VINI_ATTIVI ? <Carta /> : <Navigate to="/menu" replace />
}
