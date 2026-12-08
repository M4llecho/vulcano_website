import Seo from './Seo'
import { ADDRESS, HOURS, WHATSAPP_URL, formatHours } from '../data/site'
import { track } from '../analytics'
import './BookingInfo.css'

const META_TITLE = 'Orari, Prenotazioni e Dress Code | Vulcano Ponte Milvio'
const META_DESCRIPTION =
  'Orari di apertura, prenotazioni su WhatsApp, dress code e policy di ingresso di Vulcano. Come arrivare in Via Flaminia 479, a Ponte Milvio, Roma nord.'

export function InfoBlock({ id, title, children }) {
    return (
        <section className="info__block" aria-labelledby={`${id}-title`}>
            <h2 id={`${id}-title`} className="info__block-title">{title}</h2>
            <div className="info__block-body">{children}</div>
        </section>
    )
}

export default function BookingInfo() {
    return (
        <div className="info">
            <Seo path="/info" title={META_TITLE} description={META_DESCRIPTION} breadcrumb="Info" />

            <div className="info__inner">
                <header className="info__intro">
                    <h1 className="info__title">Orari, prenotazioni e policy</h1>
                    <p className="info__lead">
                        Per garantire a tutti i nostri ospiti un'esperienza piacevole e sicura, ti invitiamo a leggere le seguenti informazioni.
                    </p>
                </header>

                <div className="info__blocks">
                    <InfoBlock id="orari" title="Orari">
                        <dl className="info__hours">
                            {HOURS.map((h) => (
                                <div key={h.label}>
                                    <dt>{h.label}</dt>
                                    <dd>{formatHours(h)}</dd>
                                </div>
                            ))}
                        </dl>
                    </InfoBlock>

                    <InfoBlock id="come-arrivare" title="Come arrivare">
                        <p>
                            Vulcano è in {ADDRESS.street}, {ADDRESS.postalCode} {ADDRESS.city}, nel quartiere di Ponte Milvio, a Roma nord.
                        </p>
                        <p>
                            <a href={ADDRESS.mapsUrl} target="_blank" rel="noopener noreferrer">
                                Apri il percorso su Google Maps
                            </a>
                        </p>
                    </InfoBlock>

                    <InfoBlock id="ingresso" title="Ingresso & Selezione">
                        <p>
                            Durante il fine settimana (Venerdì e Sabato) e in occasione di eventi speciali, l'ingresso è riservato esclusivamente a un pubblico maggiorenne (+18) e soggetto a selezione per garantire un ambiente curato e sicuro, in linea con lo stile del locale.
                        </p>
                        <p>
                            La direzione si riserva il diritto di verificare l'età all'ingresso tramite documento d'identità valido (solo cartaceo).
                        </p>
                    </InfoBlock>

                    <InfoBlock id="dress-code" title="Dress Code">
                        <p>
                            È richiesto un abbigliamento curato e adeguato al contesto serale (Smart Casual o Elegant).
                        </p>
                        <ul className="info__list">
                            <li>Non è consentito l'ingresso con abbigliamento sportivo, tute, ciabatte, costumi, borselli, pantalacci o pantaloni strappati.</li>
                            <li>Si sconsiglia l'utilizzo di cappelli e occhiali da sole all'interno del locale.</li>
                        </ul>
                        <p>
                            La cura del proprio aspetto è parte integrante dell'esperienza Vulcano.
                        </p>
                    </InfoBlock>

                    <InfoBlock id="prenotazioni" title="Prenotazioni">
                        <p>
                            La prenotazione è fortemente consigliata, specialmente nel fine settimana. Tuttavia, essa non garantisce automaticamente l'ingresso, che rimane subordinato al superamento della selezione alla porta.
                        </p>
                        <p>
                            Il tavolo è riservato per la durata della cena; in alcuni casi (durante i weekend) potrebbe essere richiesto il rilascio per il turno successivo (inizio ore 23:30). Chi desidera proseguire la serata nel dopocena è pregato di comunicarlo in fase di prenotazione.
                        </p>
                        <p>
                            Per gruppi numerosi (8+ persone) o eventi privati, vi invitiamo a contattarci direttamente per concordare un menu dedicato.
                        </p>
                    </InfoBlock>

                    <InfoBlock id="consumazione" title="Consumazione Minima">
                        <p>
                            Nelle serate evento e nel fine settimana, per il servizio dopocena è richiesta una consumazione minima al tavolo di 12€ a persona.
                        </p>
                    </InfoBlock>
                </div>

                <div className="info__cta">
                    <a
                        href={WHATSAPP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pill pill--lava"
                        onClick={() => track('whatsapp_click', { location: 'info' })}
                    >
                        Prenota su WhatsApp
                    </a>
                </div>
            </div>
        </div>
    )
}
