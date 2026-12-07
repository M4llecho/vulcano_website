import { Helmet } from 'react-helmet-async'
import { FORMULE, EVENTS_WHATSAPP_URL } from '../data/formule-eventi'
import './Events.css'

const META_TITLE = 'Le formule di Vulcano: La Location per le tue Serate Speciali'
const META_DESCRIPTION =
    'Compleanni, lauree o cene aziendali? Scopri le nostre formule dedicate con drink list esclusiva e DJ set. Rendi unica la tua festa a Ponte Milvio.'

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
            <Helmet>
                <title>{META_TITLE}</title>
                <meta name="description" content={META_DESCRIPTION} />
                <link rel="canonical" href="https://www.vulcanopontemilvio.com/events" />

                {/* Open Graph / Facebook */}
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://www.vulcanopontemilvio.com/events" />
                <meta property="og:title" content={META_TITLE} />
                <meta property="og:description" content={META_DESCRIPTION} />
                <meta property="og:image" content="https://www.vulcanopontemilvio.com/logo_vulcano.png" />

                {/* Twitter */}
                <meta property="twitter:card" content="summary_large_image" />
                <meta property="twitter:url" content="https://www.vulcanopontemilvio.com/events" />
                <meta property="twitter:title" content={META_TITLE} />
                <meta property="twitter:description" content={META_DESCRIPTION} />
                <meta property="twitter:image" content="https://www.vulcanopontemilvio.com/logo_vulcano.png" />
            </Helmet>

            <div className="events__inner">
                <header className="events__intro">
                    <h1 className="events__title">Formule Evento</h1>
                    <p className="events__lead">
                        Scegli la formula perfetta per il tuo evento, oppure contattaci per organizzare al meglio il tuo evento privato come lauree e compleanni: ogni dettaglio è pensato per offrirti una serata indimenticabile.
                    </p>
                    <p className="events__condition">
                        Le formule sono applicabili solo per tavoli{NBSP}da{NBSP}8+{NBSP}persone.
                    </p>
                </header>

                <div className="events__groups">
                    {FORMULE.map((gruppo) => (
                        <FormulaGroup key={gruppo.id} {...gruppo} />
                    ))}
                </div>

                <section className="events__private" aria-labelledby="privati-title">
                    <h2 id="privati-title" className="events__group-title">Eventi Privati</h2>
                    <p>
                        Per eventi in esclusiva, con la possibilità di riservare l'intera location o sale dedicate, e per cene private, offriamo la massima flessibilità. Contattateci per concordare menu personalizzati su misura, studiati per soddisfare ogni esigenza specifica e garantire un'esperienza indimenticabile.
                    </p>
                    <a
                        href={EVENTS_WHATSAPP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pill pill--lava"
                    >
                        Prenota il tuo evento
                    </a>
                </section>
            </div>
        </div>
    )
}
