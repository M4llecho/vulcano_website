import { Link } from 'react-router-dom'
import { track } from '../analytics'
import { VINI_ATTIVI } from '../data/orari-menu'
import { useStatoMenu } from '../useStatoMenu'
import QrPage from './QrPage'

// Hub del QR unico da tavolo: /menu?utm_source=qr&utm_medium=tavolo
// Niente parametri UTM sui link interni.
const MENUS = [
  { id: 'apericena', label: 'Apericena', to: '/apericena' },
  { id: 'cena', label: 'La Cena', to: '/food' },
  { id: 'dopocena', label: 'Dopocena', to: '/afterdinner' },
  { id: 'vini', label: 'Carta dei vini', to: '/vini' },
]

export default function MenuHub() {
  const { evidenza, apericenaVisibile } = useStatoMenu()
  const nascosti = { apericena: !apericenaVisibile, vini: !VINI_ATTIVI }

  return (
    <QrPage metaTitle="Menù" title="I nostri menù" backLink={false}>
      <nav aria-label="Menù">
        <ul className="hub-list">
          {MENUS.filter(({ id }) => !nascosti[id]).map(({ id, label, to }) => (
            <li key={id}>
              <Link
                to={to}
                state={{ fromMenu: true }}
                className={`hub-link${id === evidenza ? ' hub-link--now' : ''}`}
                onClick={() => track('menu_click', { destinazione: id, fascia: evidenza })}
              >
                <span className="hub-link__label">{label}</span>
                {id === evidenza && <span className="hub-link__now">Adesso</span>}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </QrPage>
  )
}
