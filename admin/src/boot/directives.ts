import { boot } from 'quasar/wrappers'
import longpress from 'src/directives/v-longpress'
import rightclick from 'src/directives/v-rightclick'

import type { App } from 'vue'

export default boot(({ app }: { app: App }) => {
  app.directive('longpress', longpress)
  app.directive('rightclick', rightclick)
})
