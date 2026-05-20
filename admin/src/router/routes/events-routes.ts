import type { RouteRecordRaw } from 'vue-router'
import { RouterView } from 'vue-router'
import blog_routes from './blog-routes'

const events_routes: RouteRecordRaw[] = [
  {
    path: 'events',
    name: 'Events',
    component: RouterView,
    redirect: { name: 'EventsList' },
    children: [
      {
        path: '',
        name: 'EventsList',
        component: () => import('pages/events/index.vue'),
      },
      {
        path: 'add',
        name: 'EventsAdd',
        component: () => import('pages/events/add.vue'),
      },
      {
        path: ':id/edit',
        name: 'EventsEdit',
        component: () => import('pages/events/edit.vue'),
      },
      {
        path: ':id',
        name: 'EventsDetail',
        component: () => import('pages/events/detail.vue'),
        children: [
          {
            name: 'EventOverview',
            path: '',
            component: () => import('pages/events/common/EventOverview.vue'),
          },
        ],
      },
    ],
  },
]

export default events_routes
