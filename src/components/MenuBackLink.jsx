import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { normalizePath } from '../qr-pages'
import './MenuHub.css'

// "Tutti i menù" su /food e /afterdinner, solo per chi arriva dalla hub /menu
// (state del Link in MenuHub.jsx). Compare dopo il mount: /food è
// prerenderizzata e l'HTML statico non deve contenerlo.
const VARIANTS = { '/food': 'food', '/afterdinner': 'afterdinner' }

export default function MenuBackLink() {
  const { pathname, state } = useLocation()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  const variant = VARIANTS[normalizePath(pathname)]
  if (!mounted || !variant || !state?.fromMenu) return null

  return (
    <p className={`menu-back menu-back--${variant}`}>
      <Link to="/menu">Tutti i menù</Link>
    </p>
  )
}
