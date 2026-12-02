import type { RouteRecordRaw } from 'vue-router'
import { RouterView } from 'vue-router'

const social_routes: RouteRecordRaw[] = [
  {
    path: 'social-links',
    name: 'SocialLink',
    component: RouterView,
    redirect: { name: 'SocialLinks' },
    children: [
      {
        path: '',
        name: 'SocialLinks',
        component: () => import('pages/socialLinks/index.vue'),
      },
    ],
  },
]

export default social_routes
