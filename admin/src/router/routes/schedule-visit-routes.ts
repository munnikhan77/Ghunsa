import type { RouteRecordRaw } from 'vue-router'
import { RouterView } from 'vue-router'
import inquiry_routes from './inquiry-routes'

const schedule_visit_routes: RouteRecordRaw[] = [
  {
    path: 'schedulevisits',
    name: 'ScheduleVisits',
    component: RouterView,
    redirect: { name: 'ScheduleVisitsList' },
    children: [
      {
        path: '',
        name: 'ScheduleVisitsList',
        component: () => import('pages/scheduleVisit/index.vue'),
      },
      {
        path: 'add',
        name: 'ScheduleVisitsAdd',
        component: () => import('pages/scheduleVisit/add.vue'),
      },
      {
        path: ':id/edit',
        name: 'ScheduleVisitsEdit',
        component: () => import('pages/scheduleVisit/edit.vue'),
      },
      {
        path: ':id',
        name: 'ScheduleVisitsDetail',
        component: () => import('pages/scheduleVisit/detail.vue'),
        children: [
          {
            name: 'ScheduleVisitsOverview',
            path: '',
            component: () => import('pages/scheduleVisit/common/ScheduleVisitOverview.vue'),
          },
        ],
      },
    ],
  },
]

export default schedule_visit_routes
