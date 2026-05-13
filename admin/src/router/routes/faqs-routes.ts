import type { RouteRecordRaw } from 'vue-router'
import { RouterView } from 'vue-router'

const faqs_routes: RouteRecordRaw[] = [
  {
    path: 'faqs',
    name: 'Faqs',
    component: RouterView,
    redirect: { name: 'FaqsList' },
    children: [
      {
        path: '',
        name: 'FaqsList',
        component: () => import('pages/faqs/index.vue'),
      },
      {
        path: 'add',
        name: 'FaqsAdd',
        component: () => import('pages/faqs/add.vue'),
      },
      {
        path: ':id/edit',
        name: 'FaqsEdit',
        component: () => import('pages/faqs/edit.vue'),
      },
      {
        path: ':id',
        name: 'FaqsDetail',
        component: () => import('pages/faqs/detail.vue'),
        children: [
          {
            name: 'FaqsOverview',
            path: '',
            component: () => import('pages/faqs/common/FaqsOverview.vue'),
          },
        ],
      },
    ],
  },
]

export default faqs_routes
