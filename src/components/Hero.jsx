import { useEffect, useRef } from 'react'
import SectionLink from './SectionLink'
import { track } from '../analytics'
import './Hero.css'

// Video compresso e primo fotogramma come poster (scripts/make-media.mjs): il
// poster compare subito ed è l'elemento LCP della home, il video parte sopra.
// Il poster è precaricato da Home.jsx.
export const VIDEO_SRC = '/video/vulcano-hero.mp4'
export const POSTER_SRC = '/video/hero-poster.webp'

export default function Hero() {
  const videoRef = useRef(null)

  // autoPlay come nel vecchio hero (il più affidabile su iPhone); se l'utente
  // ha chiesto di ridurre il movimento il video viene fermato.
  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')

    const apply = () => {
      if (media.matches) {
        video.pause()
      } else {
        video.muted = true
        video.play().catch(() => {})
      }
    }

    apply()
    media.addEventListener('change', apply)
    return () => media.removeEventListener('change', apply)
  }, [])

  return (
    <section className="hero">
      <video
        ref={videoRef}
        className="hero__video"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster={POSTER_SRC}
        aria-hidden="true"
      >
        <source src={VIDEO_SRC} type="video/mp4" />
      </video>
      <div className="hero__shade" />

      <div className="hero__content">
        <h1 className="hero__title">
          <span className="visually-hidden">VULCANO Ponte Milvio - Dinner to Club</span>
          <img
            src="/logo_vulcano.svg"
            alt=""
            className="hero__mark"
            width="96"
            height="80"
          />
          <img
            src="/scritta_vulcano.svg"
            alt=""
            className="hero__wordmark"
            width="420"
            height="42"
          />
          <span className="hero__tagline" aria-hidden="true">Dinner to Club</span>
        </h1>
        <h2 className="visually-hidden">Cucina mediterranea con pizza, cocktail bar, terrazza, eventi e DJ set a Ponte Milvio</h2>
        <SectionLink
          to="#prenota"
          className="pill pill--lava hero__cta"
          onClick={() => track('cta_prenota', { location: 'hero' })}
        >
          Prenota l'esperienza
        </SectionLink>
      </div>
    </section>
  )
}
