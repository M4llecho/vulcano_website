import Seo from './Seo'
import MenuSection from './food/MenuSection'
import { MENU_FONTS } from './food/menuFonts'
import SectionLink from './SectionLink'
import { DRINK_MENU, MINIMUM_SPEND_NOTE } from '../data/drink-list'
import { ILLUSTRAZIONI } from '../data/illustrazioni'
import './food/MenuPage.css'

const META_TITLE = "Cocktail Bar e Mixology d'autore a Ponte Milvio | Vulcano"
const META_DESCRIPTION =
  "Signature cocktail, classici rivisitati, spritz e analcolici: la drink list del cocktail bar di Vulcano a Ponte Milvio, per l'aperitivo e il dopocena."

// Dalla lista di /afterdinner prendiamo solo Cocktails, Spritz e Analcolici,
// in tre sezioni separate. Niente fascia notturna: qui i cocktail sono sempre
// la lista normale (signature + classici).
const category = (id) => DRINK_MENU.find((c) => c.id === id)
const group = (id, title) => category(id).groups.find((g) => g.title === title)

const sections = [
  { id: 'cocktails', title: 'Cocktails', items: category('cocktails').groups[0].items },
  { id: 'spritz', title: 'Spritz', items: group('spritz', 'Spritz').items },
  { id: 'analcolici', title: 'Analcolici', items: group('spritz', 'Analcolici').items },
]
const byId = Object.fromEntries(sections.map((s) => [s.id, s]))

// Due colonne su desktop come La Cena (su mobile: una colonna, in ordine)
const COLUMNS = [['cocktails'], ['spritz', 'analcolici']]

export default function Cocktails() {
  return (
    <div className="menu-page">
      <Seo path="/cocktails" title={META_TITLE} description={META_DESCRIPTION} breadcrumb="Cocktail">
        <link rel="stylesheet" href={MENU_FONTS} />
      </Seo>

      <div className="menu-page__inner">
        <header className="menu-page__intro">
          <p className="menu-page__kicker">I nostri cocktail d'autore</p>
          <h1 className="menu-page__title">
            Alchimia Liquida
            <span className="visually-hidden"> · cocktail bar e mixology a Ponte Milvio</span>
          </h1>
          <img
            className="menu-page__illustration menu-page__illustration--ballerini"
            src={ILLUSTRAZIONI.ballerini.src}
            width={ILLUSTRAZIONI.ballerini.width}
            height={ILLUSTRAZIONI.ballerini.height}
            alt="Illustrazione ad acquerello di quattro ospiti eleganti che ballano"
            fetchpriority="high"
          />
        </header>

        <nav aria-label="Sezioni della drink list" className="menu-page__nav">
          <ul>
            {sections.map(({ id, title }) => (
              <li key={id}>
                <SectionLink to={`#${id}`}>{title}</SectionLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="menu-page__columns">
          {COLUMNS.map((ids, i) => (
            <div className="menu-page__column" key={i}>
              {ids.map((id) => (
                <MenuSection key={id} {...byId[id]} />
              ))}
            </div>
          ))}
        </div>

        <footer className="menu-page__footer menu-page__footer--ruled">
          <p className="menu-page__note">{MINIMUM_SPEND_NOTE}</p>
        </footer>
      </div>
    </div>
  )
}
