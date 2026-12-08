// Immagine di anteprima per i link condivisi (Open Graph / Twitter), 1200×630:
// un fotogramma del video dell'hero, sfumato in basso, con logo e scritta.
// Uso (una tantum, richiede ffmpeg): node scripts/make-og.mjs
import sharp from 'sharp'
import { execFileSync } from 'node:child_process'
import { mkdir } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'

const W = 1200
const H = 630
const CREMA = '#FBEED9'
const FRAME_AT = '2.5' // secondi: il momento in cui la lava è più visibile

const frame = path.join(tmpdir(), 'vulcano-og-frame.png')
execFileSync('ffmpeg', ['-v', 'error', '-y', '-ss', FRAME_AT, '-i', 'design-handoff/VULCANO_ERUPTION.mp4', '-frames:v', '1', frame])

// Logo e scritta con i loro colori (rosso lava e oro), come nell'hero
const svg = (file, width) => sharp(file, { density: 300 }).resize({ width }).png().toBuffer()

const mark = await svg('public/logo_vulcano.svg', 120)
const wordmark = await svg('public/scritta_vulcano.svg', 560)
const markMeta = await sharp(mark).metadata()
const wordMeta = await sharp(wordmark).metadata()

const shade = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0.35" stop-color="#000" stop-opacity="0"/>
    <stop offset="1" stop-color="#000" stop-opacity="0.85"/>
  </linearGradient></defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
</svg>`)

const tagline = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="40">
  <text x="50%" y="28" text-anchor="middle" fill="${CREMA}" font-family="Georgia, serif"
    font-size="26" letter-spacing="6">DINNER TO CLUB · PONTE MILVIO</text>
</svg>`)

const wordTop = H - 70 - wordMeta.height
const markTop = wordTop - 24 - markMeta.height

await mkdir('public/og', { recursive: true })
const info = await sharp(frame)
  .resize(W, H, { fit: 'cover', position: 'top' })
  .composite([
    { input: shade },
    { input: mark, left: Math.round((W - markMeta.width) / 2), top: markTop },
    { input: wordmark, left: Math.round((W - wordMeta.width) / 2), top: wordTop },
    { input: tagline, left: 0, top: H - 56 },
  ])
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile('public/og/vulcano-og.jpg')

console.log(`public/og/vulcano-og.jpg\t${info.width}x${info.height}\t${(info.size / 1024).toFixed(0)} KB`)
