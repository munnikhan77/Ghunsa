import type { RouteRecordRaw } from 'vue-router'
import { RouterView } from 'vue-router'

const contact_routes: RouteRecordRaw[] = [
  {
    path: 'contact',
    name: 'WebsiteContact',
    component: RouterView,
    redirect: { name: 'ContactInfo' },
    children: [
      {
        path: '',
        name: 'ContactInfo',
        component: () => import('pages/contactInfo/index.vue'),
      },
    ],
  },
]

export default contact_routes
