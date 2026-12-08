import { Helmet } from 'react-helmet-async'
import { SITE_URL, SITE_NAME } from '../data/site'
import { RESTAURANT_ID, restaurant, breadcrumb as breadcrumbNode, toJsonLd } from '../seo/schema'

const OG_IMAGE = {
  url: `${SITE_URL}/og/vulcano-og.jpg`,
  width: 1200,
  height: 630,
  alt: 'Vulcano Ponte Milvio, Dinner to Club: logo sopra un vulcano in eruzione',
}

// Title, description, canonical, Open Graph e Twitter card di una pagina.
// path: percorso della pagina ("/", "/events"...), da cui l'URL canonico.
// breadcrumb: nome della pagina nel percorso Home › pagina (pagine interne).
// schema: altri nodi JSON-LD della pagina; il ristorante c'è sempre (se la
// pagina non ne passa una versione sua, con lo stesso @id).
// children: altri tag per <head> della pagina (es. il foglio dei font menu).
export default function Seo({ title, description, path, type = 'website', breadcrumb, schema = [], children }) {
  const url = `${SITE_URL}${path}`
  const nodes = [
    ...(schema.some((n) => n['@id'] === RESTAURANT_ID) ? [] : [restaurant()]),
    ...(breadcrumb ? [breadcrumbNode(path, breadcrumb)] : []),
    ...schema,
  ]

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />

      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="it_IT" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={OG_IMAGE.url} />
      <meta property="og:image:width" content={String(OG_IMAGE.width)} />
      <meta property="og:image:height" content={String(OG_IMAGE.height)} />
      <meta property="og:image:alt" content={OG_IMAGE.alt} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={OG_IMAGE.url} />
      <meta name="twitter:image:alt" content={OG_IMAGE.alt} />

      <script type="application/ld+json">{toJsonLd(nodes)}</script>

      {children}
    </Helmet>
  )
}
