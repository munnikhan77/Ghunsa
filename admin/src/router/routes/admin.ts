import type { RouteRecordRaw } from 'vue-router'

import blog_routes from './blog-routes'
import project_routes from './project-routes'
import blogCategory_routes from './blog-category-routes'


const admin_routes: RouteRecordRaw[] = [
  {
    path: 'admin',
    name: 'Admin',
    // component: () => import('pages/website/WebsiteLayout.vue'),
    redirect: { name: 'BlogsList'},
    children: [
      ...blog_routes,
      ...project_routes,
      ...blogCategory_routes
    ],
  },
]

export default admin_routes
