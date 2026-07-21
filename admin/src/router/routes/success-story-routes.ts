import type { RouteRecordRaw } from 'vue-router'
import { RouterView } from 'vue-router'
import blog_routes from './blog-routes'
import events_routes from './events-routes'

const success_story_routes: RouteRecordRaw[] = [
  {
    path: 'successstories',
    name: 'SuccessStories',
    component: RouterView,
    redirect: { name: 'SuccessStoriesList' },
    children: [
      {
        path: '',
        name: 'SuccessStoriesList',
        component: () => import('pages/successStory/index.vue'),
      },
      {
        path: 'add',
        name: 'SuccessStoriesAdd',
        component: () => import('pages/successStory/add.vue'),
      },
      {
        path: ':id/edit',
        name: 'SuccessStoriesEdit',
        component: () => import('pages/successStory/edit.vue'),
      },
      {
        path: ':id',
        name: 'SuccessStoriesDetail',
        component: () => import('pages/successStory/detail.vue'),
        children: [
          {
            name: 'SuccessStoryOverview',
            path: '',
            component: () => import('pages/successStory/common/SuccessStoryOverview.vue'),
          },
        ],
      },
    ],
  },
]

export default success_story_routes
