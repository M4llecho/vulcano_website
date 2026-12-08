import Seo from './Seo'
import { FORMULE, EVENTS_WHATSAPP_URL } from '../data/formule-eventi'
import './Events.css'

const META_TITLE = 'Feste di Laurea, Aziendali e Private | Vulcano Ponte Milvio'
const META_DESCRIPTION =
  'Feste di laurea, aziendali, compleanni e feste private a Ponte Milvio: formule da 20€, location in esclusiva e DJ set. Organizza il tuo evento da Vulcano.'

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
            <Seo path="/events" title={META_TITLE} description={META_DESCRIPTION} />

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
