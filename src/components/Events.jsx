import { Link } from 'react-router-dom'
import Seo from './Seo'
import { FORMULE } from '../data/formule-eventi'
import { OCCASIONI, FAQ, eventWhatsappUrl } from '../data/eventi'
import { restaurantWithOffers, eventServices, faqPage } from '../seo/schema'
import { track } from '../analytics'
import { CAPODANNO_PATH } from '../data/capodanno'
import { ILLUSTRAZIONI } from '../data/illustrazioni'
import './Events.css'

const META_TITLE = 'Feste di Laurea, Aziendali e Private | Vulcano Ponte Milvio'
const META_DESCRIPTION =
  'Feste di laurea, aziendali, compleanni e feste private a Ponte Milvio: formule da 20€, location in esclusiva e DJ set. Organizza il tuo evento da Vulcano.'

// Dati strutturati: ristorante con le offerte evento, servizi e FAQ
const SCHEMA = [restaurantWithOffers(), ...eventServices(), faqPage()]

// Spazio indivisibile attorno ai numeri: "ogni 4", "2 Cocktail" non si
// spezzano mai su due righe.
const NBSP = ' '
const glueNumbers = (text) =>
    text.replace(/ (\d+)\b/g, `${NBSP}$1`).replace(/\b(\d+) /g, `$1${NBSP}`)

function FormulaGroup({ id, title, items }) {
    return (
        <section className="events__group" aria-labelledby={`${id}-title`}>
            <h2 id={`${id}-title`} className="events__group-title">{title}</h2>
            <ul className="events__list">
                {items.map(({ includes, price }) => (
                    <li key={includes.join('|')} className="events__formula">
                        <ul className="events__includes">
                            {includes.map((voce) => (
                                <li key={voce}>{glueNumbers(voce)}</li>
                            ))}
                        </ul>
                        <p className="events__price">
                            {price}€ <span>a persona</span>
                        </p>
                    </li>
                ))}
            </ul>
        </section>
    )
}

export default function Events() {
    return (
        <div className="events">
            <Seo
                path="/events"
                title={META_TITLE}
                description={META_DESCRIPTION}
                breadcrumb="Eventi"
                schema={SCHEMA}
            />

            <div className="events__inner">
                <header className="events__intro">
                    <h1 className="events__title">Feste ed eventi a Ponte Milvio</h1>
                    <p className="events__lead">
                        Lauree, compleanni, feste aziendali e private: da Vulcano la serata comincia con l'aperitivo, prosegue a cena e finisce sulle note del DJ set. Scegli una delle formule oppure contattaci per un evento su misura.
                    </p>
                    <p className="events__condition">
                        Le formule sono applicabili solo per tavoli{NBSP}da{NBSP}8+{NBSP}persone.
                    </p>
                </header>

                {/* Capodanno 2027: statico nel prerender, da togliere a gennaio */}
                <section className="events__capodanno" aria-labelledby="capodanno-title">
                    <img
                        className="events__capodanno-img"
                        src={ILLUSTRAZIONI.ballerini.src}
                        width={ILLUSTRAZIONI.ballerini.width}
                        height={ILLUSTRAZIONI.ballerini.height}
                        alt=""
                        loading="lazy"
                        decoding="async"
                    />
                    <div className="events__capodanno-body">
                        <p className="events__capodanno-kicker">Cenone · 31 dicembre</p>
                        <h2 id="capodanno-title" className="events__capodanno-title">Capodanno 2027</h2>
                        <p>
                            Cenone alle 21, brindisi di mezzanotte e DJ set fino a notte fonda. €100{NBSP}a{NBSP}persona, posti limitati.
                        </p>
                        <Link
                            to={CAPODANNO_PATH}
                            className="pill events__capodanno-cta"
                            onClick={() => track('capodanno_events_card')}
                        >
                            Scopri il Capodanno
                        </Link>
                    </div>
                </section>

                <div className="events__groups">
                    {FORMULE.map((gruppo) => (
                        <FormulaGroup key={gruppo.id} {...gruppo} />
                    ))}
                </div>

                <section className="events__occasions" aria-labelledby="occasioni-title">
                    <h2 id="occasioni-title" className="events__section-title">Ogni occasione, la sua serata</h2>
                    <div className="events__occasion-grid">
                        {OCCASIONI.map(({ id, title, text, whatsapp }) => (
                            <article key={id} id={id} className="events__occasion">
                                <h3 className="events__occasion-title">{title}</h3>
                                <p>{text}</p>
                                <a
                                    href={eventWhatsappUrl(whatsapp)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="events__occasion-link"
                                    onClick={() => track('event_contact', { occasion: id })}
                                >
                                    Scrivici su WhatsApp
                                </a>
                            </article>
                        ))}
                    </div>
                </section>

                <section className="events__faq" aria-labelledby="faq-title">
                    <h2 id="faq-title" className="events__section-title">Domande frequenti</h2>
                    {FAQ.map(({ q, a }) => (
                        <details key={q} className="events__faq-item">
                            <summary>{q}</summary>
                            <p>{a}</p>
                        </details>
                    ))}
                </section>

                <section className="events__private" aria-labelledby="privati-title">
                    <h2 id="privati-title" className="events__group-title">Organizza il tuo evento</h2>
                    <p>
                        Raccontaci la tua idea: la data, quanti sarete e che festa hai in mente. Ti rispondiamo su WhatsApp con la proposta più adatta, dal tavolo riservato all'intera location.
                    </p>
                    <a
                        href={eventWhatsappUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pill pill--lava"
                        onClick={() => track('event_contact', { occasion: 'generale' })}
                    >
                        Prenota il tuo evento
                    </a>
                </section>
            </div>
        </div>
    )
}
