import { Navigate } from 'react-router-dom'
import { useStatoMenu } from '../useStatoMenu'
import QrPage from './QrPage'

const INCLUDES = [
  'Un cocktail classico',
  'Uno sfizio a scelta: frittini, bruschettine o lingotto di parmigiana',
  'Una pinsa: da condividere in due',
  'Acqua e servizio inclusi',
]

// Fuori orario (src/data/orari-menu.js) rimanda alla hub, anche a pagina aperta.
export default function Apericena() {
  const { apericenaVisibile } = useStatoMenu()
  if (!apericenaVisibile) return <Navigate to="/menu" replace />

  return (
    <QrPage metaTitle="Apericena" title="Apericena">
      <div className="apericena">
        <p className="apericena__price">25 € a persona</p>
        <ul className="apericena__list">
          {INCLUDES.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </QrPage>
  )
}
