import Seo from './Seo'
import MenuSection from './food/MenuSection'
import { ILLUSTRAZIONI } from '../data/illustrazioni'
import { CAPODANNO_PATH, INFO, MENU, PHONE, WHATSAPP_URL } from '../data/capodanno'
import { track } from '../analytics'
import './food/MenuPage.css'
import './capodanno/Capodanno.css'

const META_TITLE = 'Capodanno 2027 a Ponte Milvio — Cenone e DJ set | Vulcano'
const META_DESCRIPTION =
  'Capodanno 2027 da Vulcano, Ponte Milvio: cenone alle 21, brindisi di mezzanotte e DJ set fino a notte fonda. €100 a persona, posti limitati — prenota.'

// Pagina evento nello stile dei menù (/food): carta, bordeaux, Sacramento e
// Courier. Niente schema Event: solo ristorante e breadcrumb, come le altre.
export default function Capodanno() {
  const { src, width, height } = ILLUSTRAZIONI.ballerini

  return (
    <div className="menu-page capodanno">
      <Seo path={CAPODANNO_PATH} title={META_TITLE} description={META_DESCRIPTION} breadcrumb="Capodanno" />

      <div className="menu-page__inner">
        <header className="menu-page__intro">
          <p className="menu-page__kicker">{'Cenone di Capodanno\u00a0· 31\u00a0dicembre'}</p>
          <h1 className="menu-page__title">Capodanno</h1>
          <img
            className="menu-page__illustration menu-page__illustration--ballerini"
            src={src}
            width={width}
            height={height}
            alt="Illustrazione ad acquerello di quattro ballerini eleganti in abito da sera"
            fetchpriority="high"
          />
          <p className="capodanno__lead">
            Capodanno 2027 da Vulcano, a Ponte Milvio: cenone alle 21, brindisi di mezzanotte e DJ
            set fino a notte fonda.
          </p>
        </header>

        <ul className="capodanno__info">
          {INFO.map(({ title, text }) => (
            <li key={title}>
              <strong>{title}</strong>
              <span>{text}</span>
            </li>
          ))}
        </ul>

        <div className="capodanno__menu">
          {MENU.map((section) => (
            <MenuSection key={section.id} {...section} />
          ))}
        </div>

        <footer className="capodanno__footer">
          <p className="capodanno__included">Una bottiglia di vino ogni due persone</p>
          <p className="capodanno__price">€100 a persona</p>
          <p className="capodanno__limited">Posti limitati · prenotazione obbligatoria</p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="pill capodanno__cta"
            onClick={() => track('capodanno_prenota', { channel: 'whatsapp' })}
          >
            Prenota il tuo Capodanno
          </a>
          <p className="capodanno__phone">
            oppure chiama il{' '}
            <a href={`tel:${PHONE.tel}`} onClick={() => track('capodanno_prenota', { channel: 'telefono' })}>
              {PHONE.label}
            </a>
          </p>
        </footer>
      </div>
    </div>
  )
}
