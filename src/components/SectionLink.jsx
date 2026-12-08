import { Link, useLocation } from 'react-router-dom'

// Link a una sezione (#id), anche di un'altra pagina (/#prenota).
// Se la sezione è nella pagina corrente scorre lì SENZA aggiungere voci alla
// cronologia: così lo swipe indietro su iPhone porta alla pagina precedente,
// non alla sezione precedente. Se è in un'altra pagina è un normale cambio
// pagina (ci pensa ScrollToTop in App.jsx).
export function scrollToSection(id) {
  const el = document.getElementById(id)
  if (!el) return false
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  return true
}

export default function SectionLink({ to, children, onClick, ...props }) {
  const { pathname } = useLocation()
  const [path, id] = to.split('#')
  const samePage = !path || path === pathname

  if (samePage) {
    return (
      <a
        href={`#${id}`}
        onClick={(e) => {
          onClick?.(e)
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
          if (scrollToSection(id)) e.preventDefault()
        }}
        {...props}
      >
        {children}
      </a>
    )
  }

  return (
    <Link to={to} onClick={onClick} {...props}>
      {children}
    </Link>
  )
}
