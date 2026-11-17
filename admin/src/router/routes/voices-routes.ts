import type { RouteRecordRaw } from 'vue-router'
import voiceCategory_routes from './voice-category-routes'

const voices_routes: RouteRecordRaw[] = [
  {
    path: 'voices',
    name: 'Voices',
    component: () => import('pages/voices/VoicesLayout.vue'),
    redirect: { name: 'VoicesList' },
    children: [
      {
        path: '',
        name: 'VoicesList',
        component: () => import('pages/voices/index.vue'),
      },
      {
        path: 'add',
        name: 'VoicesAdd',
        component: () => import('pages/voices/add.vue'),
      },
      {
        path: ':id/edit',
        name: 'VoicesEdit',
        component: () => import('pages/voices/edit.vue'),
      },
      {
        path: ':id',
        name: 'VoicesDetail',
        component: () => import('pages/voices/detail.vue'),
        children: [
          {
            name: 'VoiceOverview',
            path: '',
            component: () => import('pages/voices/common/VoiceOverview.vue'),
          },
        ],
      },
      ...voiceCategory_routes,
    ],
  },
]

export default voices_routes
