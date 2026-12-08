import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import { HelmetProvider } from 'react-helmet-async'
import { AppRoutes } from './App.jsx'

// Usato solo in build da scripts/prerender.mjs: HTML della pagina + tag <head>
// raccolti da Helmet (title, meta, canonical, JSON-LD).
export function render(url) {
  const helmetContext = {}
  const html = renderToString(
    <HelmetProvider context={helmetContext}>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </HelmetProvider>
  )
  const { helmet } = helmetContext
  const head = ['title', 'meta', 'link', 'script']
    .map((key) => helmet[key].toString())
    .filter(Boolean)
    .join('\n    ')
  return { html, head }
}
