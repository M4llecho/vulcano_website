import { Link } from 'react-router-dom'
import SectionLink from './SectionLink'
import './EveningBand.css'

// Una fascia della serata in home: orario, titolo + testo + pulsante, illustrazione.
// illustration: { src, width, height } (WebP in /img/illustrazioni)
export default function EveningBand({
  id,
  time,
  moment,
  title,
  children,
  cta,
  ctaTo,
  illustration,
  variant = 'crema',
}) {
  const isAnchor = ctaTo.startsWith('#')

  return (
    <section id={id} className={`band band--${variant}`} aria-labelledby={`${id}-title`}>
      <div className="band__inner">
        <p className="band__time">
          <span className="band__clock">{time}</span>
          <span className="band__moment">{moment}</span>
        </p>

        <div className="band__body">
          <h2 id={`${id}-title`} className="band__title">{title}</h2>
          <p className="band__text">{children}</p>
          {isAnchor ? (
            <SectionLink to={ctaTo} className="band__cta">{cta}</SectionLink>
          ) : (
            <Link to={ctaTo} className="band__cta">{cta}</Link>
          )}
        </div>

        <img
          className="band__illustration"
          src={illustration.src}
          width={illustration.width}
          height={illustration.height}
          alt=""
          loading="lazy"
          decoding="async"
        />
      </div>
    </section>
  )
}
