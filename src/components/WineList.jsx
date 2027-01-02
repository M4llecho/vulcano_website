import { useEffect, useRef } from 'react'
import { Navigate } from 'react-router-dom'
import { track } from '../analytics'
import { VINI_ATTIVI, VINI_DOPOCENA } from '../data/orari-menu'
import { VINI } from '../data/vini'
import { useStatoMenu } from '../useStatoMenu'
import QrPage from './QrPage'

const CATEGORIE = [...new Set(VINI.map((v) => v.categoria))]

function Carta() {
  const { fasciaVini } = useStatoMenu()
  const dopocena = fasciaVini === 'dopocena'
  const titolo = `Carta dei vini · ${dopocena ? 'Dopocena' : 'Cena'}`

  // Una visita = un evento, con la fascia trovata all'apertura
  const fasciaIniziale = useRef(fasciaVini)
  useEffect(() => {
    track('wine_list_view', { fascia: fasciaIniziale.current })
  }, [])

  return (
    <QrPage metaTitle={titolo} title={titolo}>
      {!dopocena && (
        <p className="ad-panel__subtitle">Dalle {VINI_DOPOCENA} prezzi dopocena</p>
      )}
      {CATEGORIE.map((categoria) => (
        <section className="ad-group" key={categoria}>
          <h2 className="ad-group__title">{categoria}</h2>
          <ul className="ad-list">
            {VINI.filter((v) => v.categoria === categoria).map((v) => (
              <li className="ad-item" key={`${v.cantina} ${v.nome}`}>
                <div className="ad-item__row">
                  <span className="ad-item__name">{v.nome}</span>
                  <span className="ad-item__leader" aria-hidden="true" />
                  <span className="ad-item__price">€ {dopocena ? v.prezzoDopocena : v.prezzoCena}</span>
                </div>
                <p className="ad-item__desc">{v.cantina}</p>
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
