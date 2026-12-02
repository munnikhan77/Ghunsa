import type { RouteRecordRaw } from 'vue-router'

// import blog_routes from './blog-routes'
import testimonial_routes from './testimonial-routes'
import clients_routes from './clients-routes'
import faqs_routes from './faqs-routes'
import contact_routes from './contact-route'
import social_routes from './social-link-routes'
import terms_condition_routes from './terms-condition-routes'
import privacy_policy_routes from './privacy-policy-route'
import stories_routes from './story-routes'

const website_routes: RouteRecordRaw[] = [
  {
    path: 'website',
    name: 'Website',
    component: () => import('pages/website/WebsiteLayout.vue'),
    redirect: { name: 'BlogsList' },
    children: [
      // ...blog_routes,
      ...testimonial_routes,
      ...clients_routes,
      ...faqs_routes,
      ...contact_routes,
      ...social_routes,
      ...terms_condition_routes,
      ...privacy_policy_routes,
      ...stories_routes,
    ],
  },
]

export default website_routes
