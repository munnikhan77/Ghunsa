import type { RouteRecordRaw } from 'vue-router'
import { RouterView } from 'vue-router'

const founder_routes: RouteRecordRaw[] = [
  {
    path: 'founders',
    name: 'Founders',
    component: RouterView,
    redirect: { name: 'FoundersList' },
    children: [
      {
        path: '',
        name: 'FoundersList',
        component: () => import('pages/founder/index.vue'),
      },
      {
        path: 'add',
        name: 'FoundersAdd',
        component: () => import('pages/founder/add.vue'),
      },
      {
        path: ':id/edit',
        name: 'FoundersEdit',
        component: () => import('pages/founder/edit.vue'),
      },
      {
        path: ':id',
        name: 'FoundersDetail',
        component: () => import('pages/founder/detail.vue'),
        children: [
          {
            name: 'FounderOverview',
            path: '',
            component: () => import('pages/founder/common/FounderOverview.vue'),
          },
        ],
      },
    ],
  },
]

export default founder_routes
