import type { RouteRecordRaw } from 'vue-router'
import { RouterView } from 'vue-router'

const clients_routes: RouteRecordRaw[] = [
  {
    path: 'clients',
    name: 'Clients',
    component: RouterView,
    redirect: { name: 'ClientsList' },
    children: [
      {
        path: '',
        name: 'ClientsList',
        component: () => import('pages/clients/index.vue'),
      },
      {
        path: 'add',
        name: 'ClientsAdd',
        component: () => import('pages/clients/add.vue'),
      },
      {
        path: ':id/edit',
        name: 'ClientsEdit',
        component: () => import('pages/clients/edit.vue'),
      },
      {
        path: ':id',
        name: 'ClientsDetail',
        component: () => import('pages/clients/detail.vue'),
        children: [
          {
            name: 'ClientsOverview',
            path: '',
            component: () => import('pages/clients/common/ClientsOverview.vue'),
          },
        ],
      },
    ],
  },
]

export default clients_routes
