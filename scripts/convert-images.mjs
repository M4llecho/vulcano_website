// Conversione una tantum delle illustrazioni del design-handoff in WebP,
// più copia di icone allergeni e PDF del menu in public/.
// Uso: node scripts/convert-images.mjs
import sharp from 'sharp'
import { copyFile, mkdir, readdir } from 'node:fs/promises'

const HANDOFF = 'design-handoff'

// larghezza massima ≈ 2× la dimensione mostrata
const ILLUSTRAZIONI = [
  { file: 'tavola.jpg', width: 920 },
  { file: 'carrello.jpg', width: 640 },
  { file: 'cameriere.jpg', width: 320 },
  { file: 'leone.jpg', width: 560 },
  { file: 'ballerini.png', width: 477, alpha: true },
]

await mkdir('public/img/illustrazioni', { recursive: true })
for (const { file, width, alpha } of ILLUSTRAZIONI) {
  const name = file.replace(/\.(jpe?g|png)$/, '.webp')
  const info = await sharp(`${HANDOFF}/assets/illustrazioni/${file}`)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 80, alphaQuality: alpha ? 90 : 100 })
    .toFile(`public/img/illustrazioni/${name}`)
  console.log(`${name}\t${info.width}x${info.height}\t${(info.size / 1024).toFixed(0)} KB`)
}

await mkdir('public/img/allergeni', { recursive: true })
for (const svg of await readdir(`${HANDOFF}/assets/allergeni`)) {
  await copyFile(`${HANDOFF}/assets/allergeni/${svg}`, `public/img/allergeni/${svg}`)
}
console.log('allergeni copiati')

await mkdir('public/menu', { recursive: true })
await copyFile(
  `${HANDOFF}/riferimenti/Menu_Vulcano_La_Cena_A4.pdf`,
  'public/menu/Menu_Vulcano_La_Cena.pdf'
)
console.log('PDF copiato')
