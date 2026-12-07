import { Helmet } from 'react-helmet-async'
import MenuSection from './food/MenuSection'
import AllergenLegend from './food/AllergenLegend'
import menu from '../data/menu-cena.json'
import { ILLUSTRAZIONI } from '../data/illustrazioni'
import { MENU_FONTS } from './food/menuFonts'
import SectionLink from './SectionLink'
import './food/MenuPage.css'

const PDF_URL = '/menu/Menu_Vulcano_La_Cena.pdf'

const sections = [...menu.columns.left, ...menu.columns.right].filter((b) => b.id)

function Illustration({ name }) {
  const { src, width, height } = ILLUSTRAZIONI[name]
  return (
    <img
      className={`menu-page__illustration menu-page__illustration--${name}`}
      src={src}
      width={width}
      height={height}
      alt=""
      loading="lazy"
      decoding="async"
    />
  )
}

function Column({ blocks }) {
  return (
    <div className="menu-page__column">
      {blocks.map((block) =>
        block.illustration ? (
          <Illustration key={block.illustration} name={block.illustration} />
        ) : (
          <MenuSection key={block.id} {...block} />
        )
      )}
    </div>
  )
}

export default function Food() {
  const META_DESCRIPTION =
    'Antipasti gourmet, primi della tradizione romana e una selezione di pizze romane. Prenota il tuo tavolo per una cena indimenticabile a Roma Nord.'
  const META_TITLE = 'Il Menu di Vulcano | Cucina con Pizza a Ponte Milvio'

  return (
    <div className="menu-page">
      <Helmet>
        <title>{META_TITLE}</title>
        <meta name="description" content={META_DESCRIPTION} />
        <link rel="canonical" href="https://www.vulcanopontemilvio.com/food" />
        <link rel="stylesheet" href={MENU_FONTS} />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.vulcanopontemilvio.com/food" />
        <meta property="og:title" content={META_TITLE} />
        <meta property="og:description" content={META_DESCRIPTION} />
        <meta property="og:image" content="https://www.vulcanopontemilvio.com/logo_vulcano.png" />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://www.vulcanopontemilvio.com/food" />
        <meta property="twitter:title" content={META_TITLE} />
        <meta property="twitter:description" content={META_DESCRIPTION} />
        <meta property="twitter:image" content="https://www.vulcanopontemilvio.com/logo_vulcano.png" />
      </Helmet>

      <div className="menu-page__inner">
        <header className="menu-page__intro">
          <p className="menu-page__kicker">Delirio sensoriale</p>
          <h1 className="menu-page__title">La Cena</h1>
          <img
            className="menu-page__illustration menu-page__illustration--tavola"
            src={ILLUSTRAZIONI.tavola.src}
            width={ILLUSTRAZIONI.tavola.width}
            height={ILLUSTRAZIONI.tavola.height}
            alt=""
            fetchpriority="high"
          />
        </header>

        <nav aria-label="Sezioni del menu" className="menu-page__nav">
          <ul>
            {sections.map(({ id, title }) => (
              <li key={id}>
                <SectionLink to={`#${id}`}>{title}</SectionLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="menu-page__columns">
          <Column blocks={menu.columns.left} />
          <Column blocks={menu.columns.right} />
        </div>

        <AllergenLegend />

        <footer className="menu-page__footer">
          <p className="menu-page__service">I prezzi sono in euro; il servizio è di 3 euro a persona.</p>
          <a href={PDF_URL} download className="menu-page__pdf">
            Scarica il menu in PDF
          </a>
        </footer>
      </div>
    </div>
  )
}
