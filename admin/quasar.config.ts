// Configuration for your app
// https://v2.quasar.dev/quasar-cli-vite/quasar-config-file

import { defineConfig } from '#q-app/wrappers'
import { fileURLToPath } from 'node:url'
import { loadEnv } from 'vite'

export default defineConfig((ctx) => {
  let env = loadEnv('production', process.cwd(), '')
  if (ctx.dev) {
    env = loadEnv('dev', process.cwd(), '')
  }
  if (process.argv.includes('--dev')) {
    env = loadEnv('dev', process.cwd(), '')
  }
  if (process.argv.includes('--staging')) {
    env = loadEnv('staging', process.cwd(), '')
  }
  if (process.argv.includes('--development')) {
    env = loadEnv('development', process.cwd(), '')
  }

  return {
    boot: ['i18n', 'axios', 'directives'],

    css: ['app.scss'],

    extras: [
      'mdi-v7',
      'eva-icons',
      'roboto-font',
      'material-icons',
    ],

    build: {
      target: {
        browser: ['es2022', 'firefox115', 'chrome115', 'safari14'],
        node: 'node22',
      },

      vueRouterMode: 'history',

      env: {
        ...env,
      },

      minify: false,

      extendViteConf(viteConf) {
        viteConf.optimizeDeps = {
          include: ['vuedraggable'],
        }

        viteConf.plugins = viteConf.plugins || []
        viteConf.plugins.push({
          name: 'hide-pdf-export-format',
          enforce: 'pre',
          transform(code: string, id: string) {
            if (!id.replace(/\\/g, '/').includes('sociair-quasar-crud/src/templates/UiTable.vue')) {
              return null
            }

            return code.replace(
              /<div class="tw-flex tw-flex-col tw-gap-2 tw-col-span-4">\s*<UiFormLabel label="Export Format" \/>[\s\S]*?<\/RadioField>\s*<\/div>/,
              '',
            )
          },
        })
      },

      vitePlugins: [
        [
          '@intlify/unplugin-vue-i18n/vite',
          {
            ssr: ctx.modeName === 'ssr',
            include: [fileURLToPath(new URL('./src/i18n', import.meta.url))],
          },
        ]
      ],
    },

    devServer: {
      port: 9000,
      open: true,
    },

    framework: {
      config: {},

      plugins: ['Notify', 'LocalStorage', 'Loading', 'Dialog', 'Meta'],
    },

    animations: [],

    ssr: {
      prodPort: 3000,
      middlewares: ['render'],
      pwa: false,
    },

    pwa: {
      workboxMode: 'GenerateSW',
    },

    cordova: {},

    capacitor: {
      hideSplashscreen: true,
    },

    electron: {
      preloadScripts: ['electron-preload'],
      inspectPort: 5858,
      bundler: 'packager',
      packager: {},
      builder: {
        appId: 'ghunsa-foundation-frontend',
      },
    },

    bex: {
      extraScripts: [],
    },
  }
})