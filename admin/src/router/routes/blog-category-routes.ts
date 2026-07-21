import type { RouteRecordRaw } from 'vue-router'
import { RouterView } from 'vue-router'

const blogCategory_routes: RouteRecordRaw[] = [
  {
    path: 'blogcategories',
    name: 'BlogCategories',
    component: RouterView,
    redirect: { name: 'BlogCategoriesList' },
    children: [
      {
        path: '',
        name: 'BlogCategoriesList',
        component: () => import('pages/BlogCategory/index.vue'),
      },
      {
        path: 'add',
        name: 'BlogCategoriesAdd',
        component: () => import('pages/BlogCategory/add.vue'),
      },
      {
        path: ':id/edit',
        name: 'BlogCategoriesEdit',
        component: () => import('pages/BlogCategory/edit.vue'),
      },
      {
        path: ':id',
        name: 'BlogCategoriesDetail',
        component: () => import('pages/BlogCategory/detail.vue'),
        children: [
          {
            name: 'BlogCategoryOverview',
            path: '',
            component: () => import('pages/blog/common/BlogOverview.vue'),
          },
        ],
      },
    ],
  },
]

export default blogCategory_routes
