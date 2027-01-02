// Pagine aperte dal QR al tavolo: niente navigazione del sito né banner cookie.
// Non sono prerenderizzate (vedi le rewrite in vercel.json) né in sitemap.
const QR_PAGES = ['/menu', '/apericena', '/vini', '/afterdinner']

// "/menu/" e "/menu" sono la stessa pagina
export const normalizePath = (pathname) => pathname.replace(/\/+$/, '') || '/'

export const isQrPage = (pathname) => QR_PAGES.includes(normalizePath(pathname))
