import type { RouteRecordRaw } from 'vue-router'
import { RouterView } from 'vue-router'

const stories_routes: RouteRecordRaw[] = [
  {
    path: 'stories',
    name: 'Stories',
    component: RouterView,
    redirect: { name: 'StoriesList' },
    children: [
      {
        path: '',
        name: 'StoriesList',
        component: () => import('pages/stories/index.vue'),
      },
      {
        path: 'add',
        name: 'StoriesAdd',
        component: () => import('pages/stories/add.vue'),
      },
      {
        path: ':id/edit',
        name: 'StoriesEdit',
        component: () => import('pages/stories/edit.vue'),
      },
      {
        path: ':id',
        name: 'StoriesDetail',
        component: () => import('pages/stories/detail.vue'),
        children: [
          {
            name: 'StoriesOverview',
            path: '',
            component: () => import('pages/stories/common/StoriesOverview.vue'),
          },
        ],
      },
    ],
  },
]

export default stories_routes
