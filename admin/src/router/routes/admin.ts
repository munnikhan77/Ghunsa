import type { RouteRecordRaw } from 'vue-router'

import blog_routes from './blog-routes'
import project_routes from './project-routes'
import blogCategory_routes from './blog-category-routes'
import inquiry_routes from './inquiry-routes'
import events_routes from './events-routes'
import success_story_routes from './success-story-routes'


const admin_routes: RouteRecordRaw[] = [
  {
    path: 'admin',
    name: 'Admin',
    // component: () => import('pages/website/WebsiteLayout.vue'),
    redirect: { name: 'BlogsList'},
    children: [
      ...blog_routes,
      ...project_routes,
      ...blogCategory_routes,
      ...inquiry_routes,
      ...events_routes,
      ...success_story_routes,
    ],
  },
]

export default admin_routes
