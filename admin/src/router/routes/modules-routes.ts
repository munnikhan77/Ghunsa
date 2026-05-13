import type { RouteRecordRaw } from 'vue-router'


const modules_routes: RouteRecordRaw[] = [
  {
    path: 'modules/list',
    name: 'Modules',
    component: () => import('pages/modules/ModuleLayouts.vue'),
    redirect: { name: 'ModulesList' },
    children: [
      {
        path: '',
        name: 'ModulesList',
        component: () => import('pages/modules/index.vue'),
      },
      {
        path: 'add',
        name: 'ModulesAdd',
        component: () => import('pages/modules/add.vue'),
      },
      {
        path: ':id',
        name: 'ModulesDetail',
        component: () => import('pages/modules/detail.vue'),
      },
      {
        path: ':id/edit',
        name: 'ModulesEdit',
        component: () => import('pages/modules/edit.vue'),
      },
    ],
  },
]

export default modules_routes
