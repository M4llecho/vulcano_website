// Media ottimizzati per le prestazioni (Core Web Vitals). Una tantum, richiede ffmpeg:
//   node scripts/make-media.mjs
// Sorgente: design-handoff/VULCANO_ERUPTION.mp4 (il video originale, 2 MB,
// tenuto fuori da public/ perché non va servito).
//  - public/video/vulcano-hero.mp4   video dell'hero: H.264, senza audio,
//                                    faststart (parte prima di essere scaricato)
//  - public/video/hero-poster.webp   primo fotogramma, mostrato subito (LCP)
//  - public/icons/apple-touch-icon.png, public/icons/logo-512.png  logo quadrato
//  - public/logo_vulcano.png         stessa immagine, ricompressa
import sharp from 'sharp'
import { execFileSync } from 'node:child_process'
import { mkdir, stat } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'

const SOURCE = 'design-handoff/VULCANO_ERUPTION.mp4'
const kb = async (file) => `${((await stat(file)).size / 1024).toFixed(0)} KB`

await mkdir('public/video', { recursive: true })
await mkdir('public/icons', { recursive: true })

// CRF 26: a confronto con l'originale le scintille restano; 28 le impastava
execFileSync('ffmpeg', [
  '-v', 'error', '-y', '-i', SOURCE,
  '-an', '-c:v', 'libx264', '-preset', 'slow', '-crf', '26',
  '-pix_fmt', 'yuv420p', '-movflags', '+faststart',
  'public/video/vulcano-hero.mp4',
])
console.log(`public/video/vulcano-hero.mp4\t${await kb('public/video/vulcano-hero.mp4')}`)

const frame = path.join(tmpdir(), 'vulcano-hero-frame.png')
execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', SOURCE, '-frames:v', '1', frame])
await sharp(frame).webp({ quality: 70 }).toFile('public/video/hero-poster.webp')
console.log(`public/video/hero-poster.webp\t${await kb('public/video/hero-poster.webp')}`)

// Logo su fondo nero, con margine: icona iOS 180×180 e logo per lo schema 512×512
for (const [file, size] of [['public/icons/apple-touch-icon.png', 180], ['public/icons/logo-512.png', 512]]) {
  const mark = await sharp('public/logo_vulcano.svg', { density: 600 })
    .resize({ width: Math.round(size * 0.62) })
    .png()
    .toBuffer()
  await sharp({ create: { width: size, height: size, channels: 3, background: '#000000' } })
    .composite([{ input: mark, gravity: 'center' }])
    .png({ palette: true, compressionLevel: 9 })
    .toFile(file)
  console.log(`${file}\t${await kb(file)}`)
}

const logo = await sharp('public/logo_vulcano.png').png({ palette: true, compressionLevel: 9 }).toBuffer()
await sharp(logo).toFile('public/logo_vulcano.png')
console.log(`public/logo_vulcano.png\t${await kb('public/logo_vulcano.png')}`)
