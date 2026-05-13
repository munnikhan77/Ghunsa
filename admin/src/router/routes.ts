import type { RouteRecordRaw } from 'vue-router'

import profile_routes from './routes/profile-routes'
import website_routes from './routes/website-routes'
import group_modules_routes from './routes/group-modules-routes'
import modules_routes from './routes/modules-routes'
import subscription_routes from './routes/subscription-routes'
import guidelines_routes from './routes/guidelines-routes'

const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    component: () => import('pages/auth/LoginPage.vue'),
    meta: { requiresGuest: true },
  },
  {
    path: '/user/invitation',
    component: () => import('pages/auth/RegisterPage.vue'),
    meta: { requiresGuest: true },
  },
  {
    path: '/reset-password-request',
    component: () => import('pages/auth/ForgotPassword.vue'),
    meta: { requiresGuest: true },
  },
  {
    path: '/password-reset/:token',
    component: () => import('pages/auth/ResetPassword.vue'),
  },
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    meta: { requiresAuth: true },

    children: [
      ...profile_routes,
      ...website_routes,
      ...group_modules_routes,
      ...modules_routes,
      ...subscription_routes,
      ...guidelines_routes,
      {
        path: '',
        name: 'Home',
        component: () => import('pages/dashboard/DashboardIndex.vue'),
      },
      {
        path: 'contact-form',
        name: 'ContactForm',
        children: [
          {
            path: '',
            name: 'ContactList',
            component: () => import('pages/contactFormTable/index.vue'),
          },
          {
            path: ':id',
            name: 'ContactDetail',
            component: () => import('pages/contactFormTable/detail.vue'),
          },
        ],
      },
      {
        path: 'demo-request',
        name: 'DemoRequest',
        children: [
          {
            path: '',
            name: 'DemoList',
            component: () => import('pages/demoRequest/index.vue'),
          },
          {
            path: ':id',
            name: 'DemoDetail',
            component: () => import('pages/demoRequest/detail.vue'),
          },
        ],
      },
    ],
  },

  {
    path: '/:catchAll(.*)*',
    component: () => import('src/components/layouts/ErrorNotFound.vue'),
  },
]

export default routes