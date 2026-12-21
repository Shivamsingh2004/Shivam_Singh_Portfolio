import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * Injects absolute canonical / Open Graph URLs at build time, but only when the
 * real site URL is known. Vercel exposes VERCEL_PROJECT_PRODUCTION_URL during
 * builds; you can also set SITE_URL yourself (e.g. for a custom domain).
 * When neither is set, no placeholder URLs are emitted.
 */
function siteUrlTags(): Plugin {
  const raw =
    process.env.SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : '')
  const site = raw.replace(/\/+$/, '')

  return {
    name: 'site-url-tags',
    transformIndexHtml() {
      if (!site) return []
      return [
        { tag: 'link', attrs: { rel: 'canonical', href: `${site}/` }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:url', content: `${site}/` }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:image', content: `${site}/og-image.png` }, injectTo: 'head' },
        { tag: 'meta', attrs: { name: 'twitter:image', content: `${site}/og-image.png` }, injectTo: 'head' },
      ]
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), siteUrlTags()],
  build: {
    target: 'es2022',
    sourcemap: false,
    chunkSizeWarningLimit: 700,
  },
})
