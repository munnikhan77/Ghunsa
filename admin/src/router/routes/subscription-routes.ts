import type { RouteRecordRaw } from 'vue-router'
import { RouterView } from 'vue-router'

const subscription_routes: RouteRecordRaw[] = [
    {
        path: 'subscriptions',
        name: 'Subscriptions',
        component: RouterView,
        redirect: { name: 'SubscriptionsList' },
        children: [
            {
                path: '',
                name: 'SubscriptionsList',
                component: () => import('pages/subscription/index.vue'),
            },
            {
                path: 'add',
                name: 'SubscriptionsAdd',
                component: () => import('pages/subscription/add.vue'),
            },
            {
                path: ':id/edit',
                name: 'SubscriptionsEdit',
                component: () => import('pages/subscription/edit.vue'),
            },
            {
                path: ':id',
                name: 'SubscriptionsDetail',
                component: () => import('pages/subscription/detail.vue'),
            },
        ],
    },
]

export default subscription_routes

