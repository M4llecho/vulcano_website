import Seo from './Seo'
import MenuSection from './food/MenuSection'
import AllergenLegend from './food/AllergenLegend'
import menu from '../data/menu-cena.json'
import { ILLUSTRAZIONI } from '../data/illustrazioni'
import { MENU_FONTS } from './food/menuFonts'
import SectionLink from './SectionLink'
import './food/MenuPage.css'

const META_TITLE = 'Menù: Cucina Mediterranea e Pizza a Ponte Milvio | Vulcano'
const META_DESCRIPTION =
  'Il menù di Vulcano a Ponte Milvio: antipasti, primi, secondi e la nostra pizza, la pinsa romana. Cucina mediterranea in sala o in terrazza, a Roma nord.'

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
  return (
    <div className="menu-page">
      <Seo path="/food" title={META_TITLE} description={META_DESCRIPTION} breadcrumb="Cucina">
        <link rel="stylesheet" href={MENU_FONTS} />
      </Seo>

      <div className="menu-page__inner">
        <header className="menu-page__intro">
          <p className="menu-page__kicker">Delirio sensoriale</p>
          <h1 className="menu-page__title">
            La Cena
            <span className="visually-hidden"> · cucina mediterranea e pizza a Ponte Milvio</span>
          </h1>
          <img
            className="menu-page__illustration menu-page__illustration--tavola"
            src={ILLUSTRAZIONI.tavola.src}
            width={ILLUSTRAZIONI.tavola.width}
            height={ILLUSTRAZIONI.tavola.height}
            alt="Illustrazione ad acquerello di una tavola imbandita con ospiti eleganti a cena"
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
