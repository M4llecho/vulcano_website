import Seo from './Seo'
import Hero, { POSTER_SRC } from './Hero'
import EveningBand from './EveningBand'
import Contact from './Contact'
import { ILLUSTRAZIONI } from '../data/illustrazioni'

const META_TITLE = 'Vulcano Ponte Milvio | Cucina, Cocktail Bar ed Eventi a Roma'
const META_DESCRIPTION =
  'Vulcano, Dinner to Club a Ponte Milvio: cucina mediterranea con pizza, terrazza, cocktail bar, eventi privati e DJ set nel weekend a Roma nord.'

const DJ_LINKS = [
  { name: 'Federico Kay', href: 'https://www.instagram.com/federico.kay' },
  { name: 'Lauren', href: 'https://www.instagram.com/djlauren_official' },
  { name: 'Phebo', href: 'https://www.instagram.com/phebomusic' },
]

function Dj({ index }) {
  const { name, href } = DJ_LINKS[index]
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {name}
    </a>
  )
}

export default function Home() {
  return (
    <>
      <Seo path="/" title={META_TITLE} description={META_DESCRIPTION}>
        <link rel="preload" as="image" href={POSTER_SRC} type="image/webp" fetchpriority="high" />
      </Seo>
      <Hero />

      <EveningBand
        id="drinks"
        time="18:30"
        moment="Aperitivo"
        title="Alchimia Liquida"
        cta="Scopri i cocktail"
        ctaTo="/cocktails"
        illustration={ILLUSTRAZIONI.carrello}
        variant="crema"
      >
        Dal pre-dinner ai cocktail d'autore per il dopocena, la nostra mixology è
        il filo conduttore che scandisce ogni fase della serata. Un viaggio
        sensoriale che ti accompagna nella notte.
      </EveningBand>

      <EveningBand
        id="cucina"
        time="20:00"
        moment="Cena"
        title="Cucina Mediterranea e Terrazza"
        cta="Esplora il menu"
        ctaTo="/food"
        illustration={ILLUSTRAZIONI.tavola}
        variant="sabbia"
      >
        Un viaggio tra i sapori autentici del Mediterraneo, che prende vita nel
        calore elegante delle nostre sale e sulla suggestiva terrazza.
        Un'atmosfera sospesa dove la tradizione incontra l'eleganza
        contemporanea.
      </EveningBand>

      <EveningBand
        id="club"
        time="23:30"
        moment="Dopocena"
        title="Soft Clubbing e DJ Set"
        cta="Vivi l'esperienza"
        ctaTo="#prenota"
        illustration={ILLUSTRAZIONI.ballerini}
        variant="caffe"
      >
        Ogni Venerdì, Sabato e Domenica, l'atmosfera di Vulcano si accende. Dopo
        la cena, il battito accelera con i resident DJ <Dj index={0} />,{' '}
        <Dj index={1} /> e <Dj index={2} />. Ritmi Reggaeton, Italiana e Techno
        per un'esperienza immersiva dove il sound incontra l'eleganza del
        soft-clubbing d'avanguardia.
      </EveningBand>

      <Contact />
    </>
  )
}
