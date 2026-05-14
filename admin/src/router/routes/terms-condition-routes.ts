import type { RouteRecordRaw } from 'vue-router'
import { RouterView } from 'vue-router'

const terms_condition_routes: RouteRecordRaw[] = [
  {
    path: 'terms-and-conditions',
    name: 'TermAndCondition',
    component: RouterView,
    redirect: { name: 'TermsAndConditions' },
    children: [
      {
        path: '',
        name: 'TermsAndConditions',
        component: () => import('pages/termsAndCondition/index.vue'),
      },
    ],
  },
]

export default terms_condition_routes
