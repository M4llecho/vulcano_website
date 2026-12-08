import Seo from './Seo'
import { InfoBlock } from './BookingInfo'
import { openCookiePreferences } from '../analytics'
import './BookingInfo.css'

// Testo definitivo fornito dal titolare: non riscriverlo. Unici interventi:
// email e indirizzi web resi cliccabili, "Preferenze cookie" apre il banner.
const META_TITLE = 'Privacy & Cookie Policy | Vulcano Ponte Milvio'
const META_DESCRIPTION =
  'Informativa privacy e cookie del sito di Vulcano Ponte Milvio: titolare, cookie di Google Analytics 4, base giuridica, gestione del consenso e diritti.'

const EMAIL = 'pontemilviofood@gmail.com'
const Email = () => <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
const Web = ({ href }) => (
  <a href={`https://${href}`} target="_blank" rel="noopener noreferrer">
    {href}
  </a>
)

export default function Privacy() {
  return (
    <div className="info">
      <Seo path="/privacy" title={META_TITLE} description={META_DESCRIPTION} breadcrumb="Privacy" />

      <div className="info__inner">
        <header className="info__intro">
          <h1 className="info__title">Privacy &amp; Cookie Policy</h1>
          <p className="info__lead">Ultimo aggiornamento: 8 dicembre 2026</p>
        </header>

        <div className="info__blocks">
          <InfoBlock id="titolare" title="Titolare del trattamento">
            <p>
              Il titolare del trattamento è PONTE MILVIO FOOD S.r.l., P.IVA e C.F. 16909211001, con
              sede in Via Flaminia 479, 00191 Roma (RM), che gestisce il locale Vulcano. Per
              richieste sui tuoi dati: <Email />.
            </p>
          </InfoBlock>

          <InfoBlock id="dati" title="Quali dati raccogliamo tramite questo sito">
            <p>
              Questo è un sito vetrina: non richiede registrazione, non vende online e non
              raccoglie dati tramite moduli di contatto. Le prenotazioni avvengono via telefono o
              WhatsApp. Misuriamo l'uso del sito in due modi: con statistiche anonime senza cookie
              (Umami, vedi sotto) e con i cookie analitici di Google Analytics 4, questi solo se
              presti il consenso tramite l'apposito banner (dati di navigazione in forma
              aggregata: pagine viste, provenienza del traffico, tipo di dispositivo).
            </p>
          </InfoBlock>

          <InfoBlock id="statistiche-anonime" title="Statistiche anonime (Umami)">
            <p>
              Per contare le visite e i click sui pulsanti di prenotazione e WhatsApp usiamo Umami
              Cloud, con dati ospitati nell'Unione europea. Umami non installa cookie, non usa
              altri identificativi salvati sul tuo dispositivo e non conserva il tuo indirizzo IP:
              raccoglie solo dati aggregati (pagina visitata, sito di provenienza, tipo di
              browser e dispositivo, Paese) che non permettono di identificarti né di seguirti tra
              una visita e l'altra. Per questo è attivo senza consenso, sulla base del nostro
              legittimo interesse a capire come viene usato il sito (art. 6, par. 1, lett. f,
              GDPR). Maggiori informazioni: <Web href="umami.is/privacy" />.
            </p>
          </InfoBlock>

          <InfoBlock id="cookie" title="Cookie utilizzati">
            <p>
              Alla prima visita il sito non installa alcun cookie di analisi o profilazione. Un
              banner ti chiede se accettare o rifiutare i cookie analitici; la scelta viene
              conservata nel browser (localStorage) per non riproporti il banner a ogni visita,
              senza tracciare la navigazione. Solo dopo "Accetta" vengono installati i cookie di
              Google Analytics 4: _ga (distinzione degli utenti, durata fino a 24 mesi) e _ga_[ID]
              (stato della sessione, durata fino a 24 mesi). Non usiamo cookie di marketing,
              pubblicità o profilazione, né strumenti di terze parti diversi da Google Analytics e
              Umami. I caratteri tipografici sono serviti dal nostro sito, senza richieste a Google.
            </p>
          </InfoBlock>

          <InfoBlock id="base-giuridica" title="Base giuridica">
            <p>
              Il trattamento tramite Google Analytics si fonda esclusivamente sul tuo consenso
              (art. 6, par. 1, lett. a, Regolamento UE 2016/679 - GDPR), che puoi prestare, negare
              e revocare liberamente in qualsiasi momento.
            </p>
          </InfoBlock>

          <InfoBlock id="consenso" title="Come gestire o revocare il consenso">
            <p>
              Puoi cambiare idea in qualsiasi momento cliccando su{' '}
              <button type="button" className="info__inline-button" onClick={openCookiePreferences}>
                "Preferenze cookie"
              </button>{' '}
              nel piè di pagina. Scegliendo "Rifiuta", i cookie di Google Analytics vengono
              disattivati e rimossi.
            </p>
          </InfoBlock>

          <InfoBlock id="destinatari" title="Destinatari dei dati e trasferimenti">
            <p>
              I dati di Google Analytics sono trattati da Google Ireland Limited e possono essere
              trasferiti negli Stati Uniti a Google LLC, che aderisce al EU-U.S. Data Privacy
              Framework. Maggiori informazioni: <Web href="policies.google.com/privacy" /> e{' '}
              <Web href="support.google.com/analytics/answer/6004245" />.
            </p>
          </InfoBlock>

          <InfoBlock id="conservazione" title="Periodo di conservazione">
            <p>
              I dati raccolti tramite Google Analytics sono conservati per il periodo impostato
              nella proprietà (massimo 14 mesi a livello di utente), poi eliminati o aggregati
              automaticamente.
            </p>
          </InfoBlock>

          <InfoBlock id="diritti" title="I tuoi diritti">
            <p>
              Puoi esercitare i diritti previsti dagli artt. 15-22 del GDPR (accesso, rettifica,
              cancellazione, limitazione, opposizione, portabilità, revoca del consenso)
              scrivendo a <Email />. Hai inoltre diritto di proporre reclamo al Garante per la
              protezione dei dati personali (<Web href="www.garanteprivacy.it" />).
            </p>
          </InfoBlock>
        </div>
      </div>
    </div>
  )
}
