import { Helmet } from 'react-helmet-async'
import Hero from './Hero'
import EveningBand from './EveningBand'
import Contact from './Contact'
import StructuredData from './StructuredData'
import { ILLUSTRAZIONI } from '../data/illustrazioni'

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
      <Helmet>
        <title>VULCANO - Dinner to Club | Ponte Milvio Roma</title>
        <meta
          name="description"
          content="VULCANO - Dinner to Club. Cucina Mediterranea, ampia Terrazza a Ponte Milvio, Cocktail Bar e DJ Set. Il luogo ideale per aperitivo, cena e dopocena a Roma."
        />
        <link rel="canonical" href="https://www.vulcanopontemilvio.com/" />
      </Helmet>
      <StructuredData />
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
