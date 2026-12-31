import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { site } from './src/site.config.ts'

/**
 * Runs before the first paint on both pages: picks the theme (the visitor's
 * own choice if they made one, otherwise the system setting) and marks the
 * document as scripted so that scroll reveals only hide content when a script
 * is there to show it again.
 */
const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');try{var t=localStorage.getItem('theme');var m=matchMedia('(prefers-color-scheme: dark)').matches;if(t==='dark'||(t!=='light'&&m))d.classList.add('dark')}catch(e){}setTimeout(function(){if(!window.__ready)d.classList.remove('js')},5000)})()`

/** Fills the product name and other site facts into the two HTML files. */
function siteHtml(): Plugin {
  const values: Record<string, string> = {
    SITE_NAME: site.name,
    SITE_FORMER_NAME: site.formerName,
    SITE_TAGLINE: site.tagline,
    SITE_DESCRIPTION: site.description,
    SITE_URL: site.origin + site.base,
  }
  return {
    name: 'site-html',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        const filled = html.replace(/%(SITE_[A-Z_]+)%/g, (whole, key: string) => values[key] ?? whole)
        return {
          html: filled,
          tags: [{ tag: 'script', children: bootScript, injectTo: 'head-prepend' }],
        }
      },
    },
  }
}

export default defineConfig({
  base: site.base,
  plugins: [react(), tailwindcss(), siteHtml()],
  resolve: { alias: { '@': path.resolve(import.meta.dirname, './src') } },
  build: {
    rollupOptions: {
      input: {
        index: path.resolve(import.meta.dirname, 'index.html'),
        privacy: path.resolve(import.meta.dirname, 'privacy.html'),
      },
    },
  },
})
