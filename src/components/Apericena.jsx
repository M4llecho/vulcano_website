import { Navigate } from 'react-router-dom'
import { COPERTINE } from '../data/copertine'
import { useStatoMenu } from '../useStatoMenu'
import QrPage from './QrPage'

const INCLUDES = [
  'Un cocktail classico',
  'Uno sfizio a scelta: frittini, bruschettine o lingotto di parmigiana',
  'Una pinsa: da condividere in due',
  'Acqua e servizio inclusi',
]

// Sempre nel tema di /food: di notte non c'è. Fuori orario (src/data/orari-menu.js) rimanda alla hub, anche a pagina aperta.
export default function Apericena() {
  const { apericenaVisibile } = useStatoMenu()
  if (!apericenaVisibile) return <Navigate to="/menu" replace />

  const { src, width, height } = COPERTINE.apericena

  return (
    <QrPage tema="giorno" metaTitle="Apericena" className="apericena">
      <h1 className="qr-nome">Apericena</h1>
      <img className="apericena__figura" src={src} width={width} height={height} alt="" fetchpriority="high" />
      <p className="apericena__prezzo">25 € a persona</p>
      <ul className="apericena__lista">
        {INCLUDES.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <p className="apericena__nota">Per allergie e intolleranze chiedi al nostro staff.</p>
    </QrPage>
  )
}
