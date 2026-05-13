import type { RouteRecordRaw } from 'vue-router'

const profile_routes: RouteRecordRaw[] = [
  {
    path: 'profile',
    component: () => import('pages/profile/ProfileLayout.vue'),
    children: [
      {
        path: '',
        name: 'UserProfile',
        component: () => import('pages/profile/UserProfile.vue'),
      },
      {
        path: 'user',
        name: 'User',
        children: [
          {
            path: '',
            name: 'UserList',
            component: () => import('pages/profile/index.vue'),
          },
          {
            path: 'add',
            name: 'UserAdd',
            component: () => import('pages/profile/add.vue'),
          },
          {
            path: ':id',
            name: 'UserDetail',
            component: () => import('pages/profile/detail.vue'),
            children: [
              {
                name: 'UserOverview',
                path: '',
                component: () => import('pages/profile/common/UserOverview.vue'),
              },
              // Uncomment additional child routes if needed
              // {
              //   name: 'UserCalls',
              //   path: 'calls',
              //   component: () => import('pages/setup/user/common/UserCalls.vue'),
              // },
            ],
          },
          {
            path: ':id/edit',
            name: 'UserEdit',
            component: () => import('pages/profile/edit.vue'),
          },
        ],
      },
    ],
  },
]

export default profile_routes
