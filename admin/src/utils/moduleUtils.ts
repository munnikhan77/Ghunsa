import { useAuthStore } from 'src/stores/auth/authStore'

export const checkIfHasPermissions = (permissions: string[]) => {
  const authStore = useAuthStore()
  const userData = authStore.user.permissions

  if (Array.isArray(permissions) && permissions.length === 0) return true

  if (userData && Array.isArray(userData)) {
    return permissions.some((perm) => userData.includes(perm))
  } else {
    return false
  }
}
