import { readFileSync } from 'node:fs'
import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

const pkg = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf-8'))
const buildId = Date.now().toString()

function versionManifestPlugin() {
  return {
    name: 'version-manifest',
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'version.json',
        source: JSON.stringify({ version: pkg.version, buildId })
      })
    }
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    define: {
      __APP_VERSION__: JSON.stringify(pkg.version),
      __APP_BUILD_ID__: JSON.stringify(buildId)
    },
    esbuild: {
      drop: ['console', 'debugger']
    },
    plugins: [
      vue(),
      tailwindcss(),
      versionManifestPlugin(),
      VitePWA({
        registerType: 'autoUpdate',
        devOptions: {
          enabled: false
        },
        includeAssets: ['favicon.ico', 'icons/*.png'],
        manifest: {
          name: 'SAPA RSTN - Portal Pasien',
          short_name: 'SAPA RSTN',
          description: 'Sistem Aplikasi Pasien RSUD R.A.A. Tjokronegoro',
          theme_color: '#059669',
          background_color: '#f8fffe',
          display: 'standalone',
          orientation: 'portrait-primary',
          start_url: '/',
          icons: [
            {
              src: '/icons/icon-192x192.png',
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any'
            },
            {
              src: '/icons/icon-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any'
            },
            {
              src: '/icons/icon-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable'
            }
          ]
        },
        workbox: {
          cleanupOutdatedCaches: true,
          skipWaiting: true,
          clientsClaim: true,
          navigateFallbackDenylist: [/^\/api/, /^\/version\.json/],
          globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
          runtimeCaching: [
            {
              urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'google-fonts-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365
                },
                cacheableResponse: {
                  statuses: [0, 200]
                }
              }
            }
          ]
        }
      })
    ],
    server: {
      port: 5173,
      host: true,
      allowedHosts: true,
      proxy: {
        '/api': {
          target: env.VITE_DEV_TARGET_URL || 'http://194.169.46.193',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, '/gos2_plus/web/rsudapi')
        },
        '/rstn-api': {
          target: env.VITE_DEV_CONSENT_TARGET_URL || 'http://127.0.0.1:8088',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/rstn-api/, '/api')
        }
      }
    },
    preview: {
      port: 4173,
      host: true,
      proxy: {
        '/api': {
          target: env.VITE_DEV_TARGET_URL || 'http://194.169.46.193',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, '/gos2_plus/web/rsudapi')
        },
        '/rstn-api': {
          target: env.VITE_DEV_CONSENT_TARGET_URL || 'http://127.0.0.1:8088',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/rstn-api/, '/api')
        }
      }
    }
  }
})

