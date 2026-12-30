import { resolve } from 'node:path'

import { cloudflare } from '@cloudflare/vite-plugin'
import { defineConfig } from 'vite'

/** The Worker, over the web app `apps/web` builds first. */
export default defineConfig({
  plugins: [cloudflare()],
  publicDir: '../web/dist',
  resolve: {
    alias: {
      '@': resolve(import.meta.dirname, './src')
    }
  },
  server: {
    host: '127.0.0.1',
    port: 8788,
    strictPort: true
  }
})
