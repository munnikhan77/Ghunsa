import type { RouteRecordRaw } from 'vue-router'
import { RouterView } from 'vue-router'

const privacy_policy_routes: RouteRecordRaw[] = [
  {
    path: 'privacy-policy',
    name: 'PrivacyPolicy',
    component: RouterView,
    redirect: { name: 'PrivacyPolicyList' },
    children: [
      {
        path: '',
        name: 'PrivacyPolicyList',
        component: () => import('pages/privacyPolicy/index.vue'),
      },
    ],
  },
]

export default privacy_policy_routes
