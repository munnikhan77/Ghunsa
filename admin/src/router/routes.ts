import type { RouteRecordRaw } from 'vue-router'

import profile_routes from './routes/profile-routes'
import website_routes from './routes/website-routes'
import admin_routes from './routes/admin'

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
      ...admin_routes,
      {
        path: '',
        name: 'Dashboard',
        component: () => import('pages/dashboard/DashboardLayout.vue'),
        redirect: { name: 'Home' },
        children: [
          {
            path: '',
            name: 'Home',
            component: () => import('pages/dashboard/visitors.vue'),
          },
          {
            path: 'success-stories',
            name: 'DashboardSuccessStories',
            component: () => import('pages/successStory/index.vue'),
          },
          {
            path: 'physical-visits',
            name: 'DashboardScheduleVisitsList',
            component: () => import('pages/scheduleVisit/index.vue'),
          },
        ],
      },
      {
        path: 'contact',
        name: 'Contact',
        children: [
          {
            path: '',
            name: 'ContactList',
            component: () => import('pages/contact/index.vue'),
          },
          {
            path: ':id',
            name: 'ContactDetail',
            component: () => import('pages/contact/detail.vue'),
          },
        ],
      },
      {
        path: 'donation',
        name: 'Donation',
        children: [
          {
            path: '',
            name: 'DonationList',
            component: () => import('pages/donation/index.vue'),
          },
          {
            path: ':id',
            name: 'DonationDetail',
            component: () => import('pages/donation/detail.vue'),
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
