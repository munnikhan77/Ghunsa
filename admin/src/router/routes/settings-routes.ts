import type { RouteRecordRaw } from 'vue-router'

const settings_routes: RouteRecordRaw[] = [
  {
    path: 'settings',
    name: 'Settings',
    component: () => import('pages/settings/SettingsLayout.vue'),
    redirect: { name: 'SettingsList' },
    children: [
      {
        path: '',
        name: 'SettingsList',
        component: () => import('pages/settings/GeneralSettings.vue'),
      },
      {
        path: 'social',
        name: 'SettingsSocial',
        component: () => import('pages/settings/SocialSettings.vue'),
      },
      {
        path: 'popup',
        name: 'SettingsPopup',
        component: () => import('pages/settings/PopupSettings.vue'),
      },
      {
        path: 'home',
        name: 'SettingsHome',
        component: () => import('pages/settings/HomePageSettings.vue'),
      },
      {
        path: 'analytics',
        name: 'SettingsAnalytics',
        component: () => import('pages/settings/AnalyticsSettings.vue'),
      },
      {
        path: 'add',
        name: 'SettingsAdd',
        component: () => import('pages/settings/add.vue'),
      },
      {
        path: ':id/edit',
        name: 'SettingsEdit',
        component: () => import('pages/settings/edit.vue'),
      },
      {
        path: ':id',
        name: 'SettingsDetail',
        component: () => import('pages/settings/detail.vue'),
        children: [
          {
            name: 'SettingsOverview',
            path: '',
            component: () => import('pages/settings/common/SettingsOverview.vue'),
          },
        ],
      },
    ],
  },
]

export default settings_routes
