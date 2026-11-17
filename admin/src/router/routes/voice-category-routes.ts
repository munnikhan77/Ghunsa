import type { RouteRecordRaw } from 'vue-router'
import { RouterView } from 'vue-router'

const voiceCategory_routes: RouteRecordRaw[] = [
  {
    path: 'categories',
    name: 'VoiceCategories',
    component: RouterView,
    redirect: { name: 'VoiceCategoriesList' },
    children: [
      {
        path: '',
        name: 'VoiceCategoriesList',
        component: () => import('pages/voiceCategory/index.vue'),
      },
      {
        path: 'add',
        name: 'VoiceCategoriesAdd',
        component: () => import('pages/voiceCategory/add.vue'),
      },
      {
        path: ':id/edit',
        name: 'VoiceCategoriesEdit',
        component: () => import('pages/voiceCategory/edit.vue'),
      },
      {
        path: ':id',
        name: 'VoiceCategoriesDetail',
        component: () => import('pages/voiceCategory/detail.vue'),
        children: [
          {
            name: 'VoiceCategoryOverview',
            path: '',
            component: () => import('pages/voiceCategory/common/VoiceCategoryOverview.vue'),
          },
        ],
      },
    ],
  },
]

export default voiceCategory_routes
