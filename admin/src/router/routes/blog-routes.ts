import type { RouteRecordRaw } from 'vue-router'
import { RouterView } from 'vue-router'

const blog_routes: RouteRecordRaw[] = [
  {
    path: 'blogs',
    name: 'Blogs',
    component: RouterView,
    redirect: { name: 'BlogsList' },
    children: [
      {
        path: '',
        name: 'BlogsList',
        component: () => import('pages/blog/index.vue'),
      },
      {
        path: 'add',
        name: 'BlogsAdd',
        component: () => import('pages/blog/add.vue'),
      },
      {
        path: ':id/edit',
        name: 'BlogsEdit',
        component: () => import('pages/blog/edit.vue'),
      },
      {
        path: ':id',
        name: 'BlogsDetail',
        component: () => import('pages/blog/detail.vue'),
        children: [
          {
            name: 'BlogOverview',
            path: '',
            component: () => import('pages/blog/common/BlogOverview.vue'),
          },
        ],
      },
    ],
  },
]

export default blog_routes
