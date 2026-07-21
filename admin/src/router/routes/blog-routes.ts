import type { RouteRecordRaw } from 'vue-router'
import { RouterView } from 'vue-router'
import blogCategory_routes from './blog-category-routes'

const blog_routes: RouteRecordRaw[] = [
  {
    path: 'blogs',
    name: 'Blogs',
    component: () => import('pages/blog/BlogLayout.vue'),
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
      ...blogCategory_routes,
    ],
  },
]

export default blog_routes
