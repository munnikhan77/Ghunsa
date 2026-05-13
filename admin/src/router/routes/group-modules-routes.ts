import type { RouteRecordRaw } from 'vue-router'

const group_modules_routes: RouteRecordRaw[] = [
    {
        path: 'modules/modules-groups',
        name: 'ModulesGroups',
        component: () => import('pages/modules/ModuleLayouts.vue'),
        redirect: { name: 'ModulesGroupsList' },
        children: [
            {
                path: '',
                name: 'ModulesGroupsList',
                component: () => import('pages/modulesGroups/index.vue'),
            },
            {
                path: 'add',
                name: 'ModulesGroupsAdd',
                component: () => import('pages/modulesGroups/add.vue'),
            },
            {
                path: ':id/edit',
                name: 'ModulesGroupsEdit',
                component: () => import('pages/modulesGroups/edit.vue'),
            },
            {
                path: ':id',
                name: 'ModulesGroupsDetail',
                component: () => import('pages/modulesGroups/detail.vue'),
            },
        ],
    },
]

export default group_modules_routes


