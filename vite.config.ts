import fs from 'node:fs'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// BASE_PATH lets the app live under a sub-path (e.g. GitHub Pages: /xue/)
const base = process.env.BASE_PATH || '/'
// Version affichée dans les feedbacks : version du paquet + commit publié
const version = `${process.env.npm_package_version ?? '1'}+${process.env.GITHUB_SHA?.slice(0, 7) ?? 'local'}`

/**
 * En local seulement (npm run dev) : laissez-passer Azure lu dans azure.env, pour essayer la prononciation
 * sans le script Google. La clé reste sur l'ordinateur ; ce point d'accès n'existe pas dans l'app publiée.
 */
function jetonLocal(): Plugin {
  return {
    name: 'jeton-azure-local',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/__jeton', async (_req, res) => {
        res.setHeader('Content-Type', 'application/json')
        try {
          const env = Object.fromEntries(
            fs
              .readFileSync('azure.env', 'utf8')
              .split(/\r?\n/)
              .filter((l) => /^[A-Z_]+=/.test(l))
              .map((l) => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1).trim()]),
          )
          const region = env.AZURE_SPEECH_REGION || 'francecentral'
          const r = await fetch(`https://${region}.api.cognitive.microsoft.com/sts/v1.0/issueToken`, { method: 'POST', headers: { 'Ocp-Apim-Subscription-Key': env.AZURE_SPEECH_KEY } })
          res.end(JSON.stringify(r.ok ? { ok: true, jeton: await r.text(), region } : { ok: false, error: `Azure a refusé (${r.status})` }))
        } catch (e) {
          res.end(JSON.stringify({ ok: false, error: (e as Error).message }))
        }
      })
    },
  }
}

export default defineConfig({
  base,
  define: { __APP_VERSION__: JSON.stringify(version) },
  server: { host: true, port: 5173 },
  plugins: [
    react(),
    jetonLocal(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['apple-touch-icon.png', 'icon-192.png', 'icon-512.png'],
      manifest: {
        name: 'Xué 学 — Mandarin HSK 3',
        short_name: 'Xué',
        description: 'Lire, tracer, écrire le pinyin et prononcer le mandarin, 10 minutes par jour.',
        lang: 'fr',
        display: 'standalone',
        orientation: 'portrait',
        background_color: '#F3EEE2',
        theme_color: '#F3EEE2',
        start_url: base,
        scope: base,
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,png,svg,json,woff2}'],
        maximumFileSizeToCacheInBytes: 4 * 1024 * 1024,
      },
    }),
  ],
})
