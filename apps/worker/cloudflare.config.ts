import { bindings, defineConfig, exports } from 'cf/config'

import * as entrypoint from './src/index.ts' with { type: 'cf-worker' }

/** What `pnpm dev` reads from `.dev.vars`: a key declared nowhere never reaches the Worker, and one declared for production is one it cannot deploy without. */
const LOCAL_FEDERATION_SETTINGS = {
  SMARTPING_APP_ID: bindings.secret(),
  SMARTPING_FAKE: bindings.secret(),
  SMARTPING_PASSWORD: bindings.secret(),
  SMARTPING_SERIAL: bindings.secret()
}

export default defineConfig(({ mode }) => ({
  worker: {
    // Pages go through the worker so an unknown address answers 404; built files skip it.
    assets: {
      notFoundHandling: 'single-page-application',
      runWorkerFirst: [
        '/*',
        '!/assets/*',
        '!/fonts/*',
        '!/favicon.svg',
        '!/apple-touch-icon.png',
        '!/og.png',
        '!/robots.txt',
        '!/sitemap.xml'
      ]
    },
    compatibilityDate: '2026-11-05',
    domains: ['scoreboard.adrienlcp.com'],
    entrypoint,
    env: {
      ASSETS: bindings.assets(),
      ...(mode === 'development' ? LOCAL_FEDERATION_SETTINGS : {})
    },
    // The free plan only offers Durable Objects backed by SQLite.
    exports: {
      ClubRoom: exports.durableObject({
        storage: 'sqlite'
      }),
      EventRoom: exports.durableObject({
        storage: 'sqlite'
      }),
      WallPairingRoom: exports.durableObject({
        storage: 'sqlite'
      })
    },
    name: 'scoreboard',
    observability: {
      enabled: true
    },
    workersDev: false
  }
}))
