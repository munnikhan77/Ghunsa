import type { RouteRecordRaw } from 'vue-router'
import { RouterView } from 'vue-router'

const guidelines_routes: RouteRecordRaw[] = [
  {
    path: 'guidelines',
    name: 'Guidelines',
    component: RouterView,
    redirect: { name: 'GuidelinesList' },
    children: [
      {
        path: '',
        name: 'GuidelinesList',
        component: () => import('pages/guidelines/index.vue'),
      },
      {
        path: 'add',
        name: 'GuidelinesAdd',
        component: () => import('pages/guidelines/add.vue'),
      },
      {
        path: ':id/edit',
        name: 'GuidelinesEdit',
        component: () => import('pages/guidelines/edit.vue'),
      },
      {
        path: ':id',
        name: 'GuidelinesDetail',
        component: () => import('pages/guidelines/detail.vue'),
      },
    ],
  },
]

export default guidelines_routes
