import { storeToRefs } from 'pinia'
import { useAuthStore } from 'src/stores/auth/authStore'
import type { NavigationGuardNext } from 'vue-router'

export async function authGuard(next: NavigationGuardNext) {
  const authStore = useAuthStore()
  const { user } = storeToRefs(authStore)

  try {
    if (!user.value) {
      try {
        await authStore.fetchProfile()
      } catch (error) {
        console.error('Failed to fetch profile:', error)
        next('/login')
        return
      }
    }

    next()
  } catch (error) {
    console.error('Unexpected error in authGuard:', error)
    next('/login')
  }
}
