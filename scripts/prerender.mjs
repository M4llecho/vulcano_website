// Prerender in build: ogni route pubblica diventa un file HTML statico con
// contenuto e <head> (title, meta, canonical, JSON-LD) già risolti, così i
// crawler li leggono senza eseguire JavaScript. Nel browser React poi si
// aggancia a quell'HTML (hydrateRoot in src/main.jsx).
//
// Gira dopo `vite build`: legge dist/index.html come template, fa una build
// SSR di src/entry-server.jsx in una cartella temporanea e scrive
//   dist/index.html, dist/<route>/index.html
// Il template originale (#root vuoto) resta in dist/spa.html: serve alle
// pagine da QR, non prerenderizzate (/menu, /apericena, /vini, /afterdinner):
// vedi le rewrite in vercel.json.
// La pagina 404 (route *) diventa dist/404.html: Vercel la serve con stato
// 404 a ogni URL che non corrisponde a un file.
// Scrive anche dist/sitemap.xml con le stesse route e la data della build,
// così la sitemap non resta mai indietro.

import { build } from 'vite'
import { readdir, readFile, writeFile, mkdir, rm } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'
import path from 'node:path'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const ssrOut = path.join(root, 'node_modules/.prerender')

const SITE_URL = 'https://www.vulcanopontemilvio.com'

// Route prerenderizzate. Le pagine da QR restano fuori; /privacy è
// una pagina di servizio: prerenderizzata ma non in sitemap.
const ROUTES = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/events', priority: '0.9', changefreq: 'weekly' },
  { path: '/food', priority: '0.8', changefreq: 'monthly' },
  { path: '/cocktails', priority: '0.8', changefreq: 'monthly' },
  { path: '/info', priority: '0.7', changefreq: 'monthly' },
  { path: '/privacy', sitemap: false },
]
const SITEMAP_ROUTES = ROUTES.filter((r) => r.sitemap !== false)

await build({
  root,
  logLevel: 'warn',
  // react-helmet-async è CommonJS senza named export per Node: va nel bundle
  ssr: { noExternal: ['react-helmet-async'] },
  build: {
    ssr: 'src/entry-server.jsx',
    outDir: ssrOut,
    emptyOutDir: true,
  },
})

const { render } = await import(pathToFileURL(path.join(ssrOut, 'entry-server.js')).href)
const template = await readFile(path.join(dist, 'index.html'), 'utf8')

// Script iniziale delle pagine da QR (src/avvio-qr.js), solo in spa.html
const assets = await readdir(path.join(dist, 'assets'))
const font = (name) => {
  const file = assets.find((f) => f.startsWith(`${name}-`) && f.endsWith('.woff2'))
  if (!file) throw new Error(`prerender: font ${name} non trovato`)
  return `/assets/${file}`
}
const [avvio] = await build({
  root,
  configFile: false,
  logLevel: 'warn',
  publicDir: false,
  define: {
    __QR_FONTS__: JSON.stringify({
      giorno: font('sacramento-latin-400-normal'),
      notte: font('playfair-display-latin-400-normal'),
    }),
  },
  build: {
    write: false,
    lib: { entry: 'src/avvio-qr.js', formats: ['iife'], name: 'avvioQr' },
  },
})
const spa = template.replace('</title>', () => `</title>\n  <script>${avvio.output[0].code.trim()}</script>`)
await writeFile(path.join(dist, 'spa.html'), spa)

// HTML completo di una route: tag di Helmet al posto del <title> del template,
// pagina renderizzata dentro #root
const pageHtml = (route) => {
  const { html, head } = render(route)
  return template
    .replace(/<title>[\s\S]*?<\/title>/, head)
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`)
}

for (const { path: route } of ROUTES) {
  const dir = path.join(dist, route)
  await mkdir(dir, { recursive: true })
  await writeFile(path.join(dir, 'index.html'), pageHtml(route))
  console.log(`prerender: ${route}`)
}

await writeFile(path.join(dist, '404.html'), pageHtml('/404'))
console.log('prerender: 404.html')

const lastmod = new Date().toISOString().slice(0, 10)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${SITEMAP_ROUTES.map(
  ({ path: route, priority, changefreq }) => `  <url>
    <loc>${SITE_URL}${route}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`
).join('\n')}
</urlset>
`
await writeFile(path.join(dist, 'sitemap.xml'), sitemap)
console.log(`sitemap: ${SITEMAP_ROUTES.length} URL, lastmod ${lastmod}`)

await rm(ssrOut, { recursive: true, force: true })
