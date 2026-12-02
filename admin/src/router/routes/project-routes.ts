import type { RouteRecordRaw } from 'vue-router';
import { RouterView } from 'vue-router';

const project_routes: RouteRecordRaw[] = [
  {
    path: 'projects',
    name: 'Projects',
    component: RouterView,
    redirect: { name: 'ProjectsList' },
    children: [
      {
        path: '',
        name: 'ProjectsList',
        component: () => import('pages/project/index.vue'),
      },
      {
        path: 'add',
        name: 'ProjectsAdd',
        component: () => import('pages/project/add.vue'),
      },
      {
        path: ':id/edit',
        name: 'ProjectsEdit',
        component: () => import('pages/project/edit.vue'),
      },
      {
        path: ':id',
        name: 'ProjectsDetail',
        component: () => import('pages/project/detail.vue'),
        children: [
          {
            name: 'ProjectOverview',
            path: '',
            component: () => import('pages/project/common/ProjectOverview.vue'),
          },
        ],
      },
    ],
  },
];

export default project_routes;
