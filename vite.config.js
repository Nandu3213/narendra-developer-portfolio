import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  let siteUrl = ''
  if (env.VITE_SITE_URL) {
    const url = new URL(env.VITE_SITE_URL)
    if (!['https:', 'http:'].includes(url.protocol)) throw new Error('VITE_SITE_URL must be an HTTP(S) URL.')
    siteUrl = url.origin
  }
  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'portfolio-metadata',
        transformIndexHtml(html) {
          if (!siteUrl) return html.replace(/^.*__SITE_ORIGIN__.*\n/gm, '')
          return html.replaceAll('__SITE_ORIGIN__', siteUrl)
        },
      },
    ],
  }
})
