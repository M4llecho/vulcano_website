import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import {
  BANNER_CLOSED_KEY,
  BANNER_ONLY_PATHS,
  CAPODANNO_DEADLINE,
  NOTICE_EXCLUDED_PATHS,
  SEEN_KEY,
} from './src/data/capodanno.js'

// Banner di Capodanno senza salti: React lo monta dopo l'idratazione, quindi
// lo spazio va riservato prima del primo paint. Questo script inline (stesse
// regole di src/components/CapodannoNotice.jsx, costanti da
// src/data/capodanno.js) mette data-capodanno="banner" su <html> e il CSS
// aggiunge il padding in cima. Finisce in ogni pagina prerenderizzata.
const capodannoBannerScript = `(function(){try{var p=location.pathname.replace(/\\/+$/,'')||'/';if(Date.now()<=${CAPODANNO_DEADLINE}&&${JSON.stringify(NOTICE_EXCLUDED_PATHS)}.indexOf(p)<0&&(${JSON.stringify(BANNER_ONLY_PATHS)}.indexOf(p)>=0||localStorage.getItem(${JSON.stringify(SEEN_KEY)})==='1')&&!sessionStorage.getItem(${JSON.stringify(BANNER_CLOSED_KEY)}))document.documentElement.setAttribute('data-capodanno','banner')}catch(e){}})()`

const capodannoBanner = () => ({
  name: 'capodanno-banner',
  transformIndexHtml: () => [{ tag: 'script', children: capodannoBannerScript, injectTo: 'head-prepend' }],
})

export default defineConfig({
  plugins: [react(), capodannoBanner()],
})
