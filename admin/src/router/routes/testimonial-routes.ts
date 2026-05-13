import type { RouteRecordRaw } from 'vue-router'
import { RouterView } from 'vue-router'

const testimonial_routes: RouteRecordRaw[] = [
  {
    path: 'testimonials',
    name: 'Testimonial',
    component: RouterView,
    redirect: { name: 'TestimonialList' },
    children: [
      {
        path: '',
        name: 'TestimonialList',
        component: () => import('pages/testimonial/index.vue'),
      },
      {
        path: 'add',
        name: 'TestimonialAdd',
        component: () => import('pages/testimonial/add.vue'),
      },
      {
        path: ':id/edit',
        name: 'TestimonialEdit',
        component: () => import('pages/testimonial/edit.vue'),
      },
      {
        path: ':id',
        name: 'TestimonialDetail',
        component: () => import('pages/testimonial/detail.vue'),
        children: [
          {
            name: 'TestimonialOverview',
            path: '',
            component: () => import('pages/testimonial/common/TestimonialOverview.vue'),
          },
        ],
      },
      {
        path: ':id/edit',
        name: 'TestimonialEdit',
        component: () => import('pages/testimonial/edit.vue'),
      },
    ],
  },
]

export default testimonial_routes
