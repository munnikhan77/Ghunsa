import type { RouteRecordRaw } from 'vue-router'

import blog_routes from './blog-routes'
import project_routes from './project-routes'
import inquiry_routes from './inquiry-routes'
import events_routes from './events-routes'
import gallery_routes from './gallery-routes'
import voices_routes from './voices-routes'
import founder_routes from './founder-routes'
import schedule_visit_routes from './schedule-visit-routes'
import settings_routes from './settings-routes'


const admin_routes: RouteRecordRaw[] = [
  {
    path: 'admin',
    name: 'Admin',
    // component: () => import('pages/website/WebsiteLayout.vue'),
    redirect: { name: 'BlogsList'},
    children: [
      ...blog_routes,
      ...project_routes,
      ...inquiry_routes,
      ...events_routes,
      ...gallery_routes,
      ...voices_routes,
      ...founder_routes,
      ...schedule_visit_routes,
      ...settings_routes,

    ],
  },
]

export default admin_routes
