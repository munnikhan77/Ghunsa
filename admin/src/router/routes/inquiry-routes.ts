import type { RouteRecordRaw } from 'vue-router'
import { RouterView } from 'vue-router'

const inquiry_routes: RouteRecordRaw[] = [
  {
    path: 'inquiries',
    name: 'Inquiries',
    component: RouterView,
    redirect: { name: 'InquiryList' },
    children: [
      {
        path: '',
        name: 'InquiryList',
        component: () => import('pages/inquiry/index.vue'),
      },
      {
        path: 'add',
        name: 'InquiryAdd',
        component: () => import('pages/inquiry/add.vue'),
      },
      {
        path: ':id/edit',
        name: 'InquiryEdit',
        component: () => import('pages/inquiry/edit.vue'),
      },
      {
        path: ':id',
        name: 'InquiryDetail',
        component: () => import('pages/inquiry/detail.vue'),
        children: [
          {
            name: 'InquiryOverview',
            path: '',
            component: () => import('pages/inquiry/common/inquiryOverview.vue'),
          },
        ],
      },
    ],
  },
]

export default inquiry_routes
