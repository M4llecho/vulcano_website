import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import './NotFound.css'

// Pagina 404: in build diventa dist/404.html, che Vercel serve con stato 404
// per ogni URL che non esiste (vedi scripts/prerender.mjs e vercel.json).
export default function NotFound() {
  return (
    <section className="not-found">
      <Helmet>
        <title>Pagina non trovata | Vulcano Ponte Milvio</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <img src="/logo_vulcano.svg" alt="" className="not-found__mark" width="56" height="47" />
      <h1 className="not-found__title">Pagina non trovata</h1>
      <p className="not-found__text">
        L'indirizzo che hai aperto non esiste o è stato spostato.
      </p>
      <div className="not-found__links">
        <Link to="/" className="pill pill--lava">Torna alla home</Link>
        <Link to="/events" className="pill pill--outline-light">Feste ed eventi</Link>
      </div>
    </section>
  )
}
