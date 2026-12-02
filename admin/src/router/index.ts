import { defineRouter } from '#q-app/wrappers'
import {
  createMemoryHistory,
  createRouter,
  createWebHashHistory,
  createWebHistory,
} from 'vue-router'
import routes from './routes'
import { useAuthStore } from 'src/stores/auth/authStore'

export default defineRouter(function ({ store }) {
  const createHistory = process.env.SERVER
    ? createMemoryHistory
    : process.env.VUE_ROUTER_MODE === 'history'
      ? createWebHistory
      : createWebHashHistory

  const Router = createRouter({
    scrollBehavior: () => ({ left: 0, top: 0 }),
    routes,
    history: createHistory(process.env.VUE_ROUTER_BASE),
  })

  let isFetchingProfile = false

  Router.beforeEach(async (to, from, next) => {
    const auth = useAuthStore(store)

    if (to.meta.requiresGuest && auth.isLoggedIn) {
      return next({ name: 'Home' })
    }

    if (to.meta.requiresAuth && !auth.isLoggedIn) {
      return next({ path: '/login' })
    }

    if (auth.isLoggedIn && (!auth.user || !auth.user.id) && !isFetchingProfile) {
      isFetchingProfile = true
      try {
        await auth.fetchProfile()
      } catch (error) {
        console.error('Failed to fetch profile:', error)
        auth.clearTokens()
        isFetchingProfile = false
        return next({ path: '/login' })
      }
      isFetchingProfile = false
    }

    return next()
  })

  return Router
})
