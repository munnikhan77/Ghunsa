import type { RouteRecordRaw } from 'vue-router'
import { RouterView } from 'vue-router'

const gallery_routes: RouteRecordRaw[] = [
  {
    path: 'galleries',
    name: 'Gallery',
    component: RouterView,
    redirect: { name: 'GalleryList' },
    children: [
      {
        path: '',
        name: 'GalleryList',
        component: () => import('pages/gallery/index.vue'),
      },
      {
        path: 'add',
        name: 'GalleryAdd',
        component: () => import('pages/gallery/add.vue'),
      },
      {
        path: ':id/edit',
        name: 'GalleryEdit',
        component: () => import('pages/gallery/edit.vue'),
      },
      {
        path: ':id',
        name: 'GalleryDetail',
        component: () => import('pages/gallery/detail.vue'),
        children: [
          {
            name: 'GalleryOverview',
            path: '',
            component: () => import('pages/gallery/common/GalleryOverview.vue'),
          },
        ],
      },
    ],
  },
]

export default gallery_routes
