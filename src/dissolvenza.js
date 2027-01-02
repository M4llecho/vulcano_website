import { flushSync } from 'react-dom'

// Cambio di fascia a pagina aperta: una copia della pagina com'era resta sopra
// a quella nuova e sfuma via. Nessun passaggio dal nero o dal bianco.
export function dissolvi(applica) {
  const root = document.getElementById('root')
  if (document.hidden || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    applica()
    return
  }
  const prima = root.cloneNode(true)
  prima.removeAttribute('id')
  prima.setAttribute('aria-hidden', 'true')
  prima.inert = true
  prima.className = 'qr-dissolvenza'
  prima.querySelectorAll('img').forEach((img) => (img.decoding = 'sync'))
  document.body.appendChild(prima)
  flushSync(applica)
  const via = () => prima.remove()
  prima
    .animate([{ opacity: 1 }, { opacity: 0 }], { duration: 600, easing: 'ease-in-out', fill: 'forwards' })
    .finished.then(via, via)
}

// Scarica e decodifica un'immagine prima di mostrarla (al massimo 4 secondi)
export function caricaImmagine(src) {
  const img = new Image()
  img.src = src
  return Promise.race([
    img.decode().catch(() => {}),
    new Promise((resolve) => setTimeout(resolve, 4000)),
  ])
}
