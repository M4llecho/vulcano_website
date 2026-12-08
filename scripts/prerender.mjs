// Prerender in build: ogni route pubblica diventa un file HTML statico con
// contenuto e <head> (title, meta, canonical, JSON-LD) già risolti, così i
// crawler li leggono senza eseguire JavaScript. Nel browser React poi si
// aggancia a quell'HTML (hydrateRoot in src/main.jsx).
//
// Gira dopo `vite build`: legge dist/index.html come template, fa una build
// SSR di src/entry-server.jsx in una cartella temporanea e scrive
//   dist/index.html, dist/<route>/index.html
// Il template originale (#root vuoto) resta in dist/spa.html: serve alle
// route non prerenderizzate (/afterdinner), vedi la rewrite in vercel.json.

import { build } from 'vite'
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'
import path from 'node:path'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const ssrOut = path.join(root, 'node_modules/.prerender')

export const ROUTES = ['/', '/food', '/cocktails', '/events', '/info']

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
await writeFile(path.join(dist, 'spa.html'), template)

for (const route of ROUTES) {
  const { html, head } = render(route)
  const page = template
    .replace(/<title>[\s\S]*?<\/title>/, head)
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`)

  const dir = path.join(dist, route)
  await mkdir(dir, { recursive: true })
  await writeFile(path.join(dir, 'index.html'), page)
  console.log(`prerender: ${route}`)
}

await rm(ssrOut, { recursive: true, force: true })
