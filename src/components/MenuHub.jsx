import { Link } from 'react-router-dom'
import { track } from '../analytics'
import { COPERTINE } from '../data/copertine'
import { VINI_ATTIVI } from '../data/orari-menu'
import { caricaImmagine, dissolvi } from '../dissolvenza'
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

// A pagina aperta: prima l'illustrazione nuova, poi la dissolvenza
async function cambiaCopertina({ evidenza }, applica) {
  await caricaImmagine(COPERTINE[evidenza].src)
  dissolvi(applica)
}

// La copertina dei menù: quello del momento è titolo e illustrazione, gli
// altri restano in fondo. Regge da 2 a 4 voci.
export default function MenuHub() {
  const { evidenza, tema, apericenaVisibile } = useStatoMenu(cambiaCopertina)
  const nascosti = { apericena: !apericenaVisibile, vini: !VINI_ATTIVI }
  const visibili = MENUS.filter(({ id }) => !nascosti[id])
  const adesso = visibili.find(({ id }) => id === evidenza)
  const altri = visibili.filter((menu) => menu !== adesso)
  const illustrazione = COPERTINE[evidenza]

  const linkProps = ({ id, to }) => ({
    to,
    state: { fromMenu: true },
    onClick: () => track('menu_click', { destinazione: id, fascia: evidenza }),
  })

  return (
    <QrPage tema={tema} metaTitle="Menù" className="copertina" backLink={false}>
      <h1 className="copertina__titolo">I nostri menù</h1>
      <nav className="copertina__menu" aria-label="Menù">
        {adesso && (
          <Link className={`copertina__adesso copertina__adesso--${evidenza}`} {...linkProps(adesso)}>
            <span className="qr-nome">{adesso.label}</span>{' '}
            <span className="copertina__etichetta">Apri il menù</span>
            <span className={`copertina__figura copertina__figura--${evidenza}`} key={evidenza}>
              <img
                src={illustrazione.src}
                width={illustrazione.width}
                height={illustrazione.height}
                alt=""
                fetchpriority="high"
              />
            </span>
          </Link>
        )}
        <ul className="copertina__altri">
          {altri.map((menu) => (
            <li key={menu.id}>
              <Link {...linkProps(menu)}>{menu.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </QrPage>
  )
}
