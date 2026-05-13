import { useAuthStore } from 'src/stores/auth/authStore'

import type { ModuleInfo, TenantModuleInfo } from 'src/interfaces/mis.interface'
import { getDecryptedLocalStorage } from './storage'
// import _ from 'lodash'

export const checkIfDefaultModuleEnabled = (module_ids: string | string[]): boolean => {
  const authStore = useAuthStore()
  const tenantModules = authStore.tenantModules

  if (!Array.isArray(tenantModules) || tenantModules.length === 0) return false
  if (Array.isArray(module_ids) && module_ids.length === 0) return true

  const ids = Array.isArray(module_ids) ? module_ids : [module_ids]

  return tenantModules.some((module: TenantModuleInfo) => ids.includes(module.module_id))
}

export const checkIfModuleEnabled = (module_names: string | string[]): boolean => {
  const authStore = useAuthStore()
  const moduleInfo = authStore.moduleInfo

  if (!Array.isArray(moduleInfo) || moduleInfo.length === 0) return false
  if (Array.isArray(module_names) && module_names.length === 0) return true

  const names = Array.isArray(module_names) ? module_names : [module_names]

  return moduleInfo.some((module: any) => names.includes(module.name))
}

export const findDefaultModuleAliasName = (module_name: string): string => {
  const authStore = useAuthStore()

  const storeTenantModules = authStore.tenantModules
  const modules = storeTenantModules

  if (modules?.length > 0) {
    return (
      modules.find((module: TenantModuleInfo) => {
        return module.name === module_name
      })?.alias || module_name
    )
  } else {
    return module_name
  }
}

export const getModuleByName: any = (module_name: string) => {
  const authStore = useAuthStore()

  const parsedData = getDecryptedLocalStorage('module_info')

  const storeTenantInfo = authStore.moduleInfo
  const modules = storeTenantInfo ?? parsedData?.data?.data

  if (modules && typeof modules === 'object') {
    return Object.values(modules).find((module: any) => module.name === module_name) || null
  }

  return null
}

export const findModuleMetaData = (module_name: string) => {
  const authStore = useAuthStore()

  const parsedData = getDecryptedLocalStorage('module_info')

  const storeTenantInfo = authStore.moduleInfo
  const modules = storeTenantInfo ?? parsedData?.data?.data

  if (modules && typeof modules === 'object') {
    const matched = Object.values(modules).find(
      (module: unknown): module is ModuleInfo =>
        typeof module === 'object' &&
        module !== null &&
        'name' in module &&
        'meta_data' in module &&
        module.name === module_name,
    )

    const metaData = matched?.meta_data
    if (metaData) {
      metaData.alias = matched?.alias || ''
    }

    return matched ? metaData : null
  }
  return false
}

export const findModuleAliasName = (module_name: string): string => {
  const authStore = useAuthStore()

  const parsedData = getDecryptedLocalStorage('module_info')

  const storeTenantInfo = authStore.moduleInfo
  const modules: ModuleInfo[] = storeTenantInfo ?? parsedData?.data?.data

  // console.log(modules, typeof modules)

  if (modules && typeof modules === 'object') {
    return (
      Object.values(modules).find((module: ModuleInfo) => {
        return module.name === module_name
      })?.alias || module_name
    )
  } else {
    return module_name
  }
}

// export const checkIfHasPermissions = (permissions: any) => {
//   const authStore = useAuthStore()
//   const userData = authStore.userPermission

//   if (Array.isArray(permissions) && permissions.length === 0) return true

//   if (userData) {
//     let p = _.clone(userData)
//     p = p.map((r) => {
//       return r.name
//     })
//     return _.intersection(p, permissions)?.length > 0
//   } else {
//     return false
//   }
// }

export const checkIfHasPermissions = (permissions: string[]) => {
  const authStore = useAuthStore()
  const userData = authStore.user.permissions

  if (Array.isArray(permissions) && permissions.length === 0) return true

  if (userData && Array.isArray(userData)) {
    const userPermissionNames = userData.map((r) => r.name)

    return permissions.some((perm) => userPermissionNames.includes(perm))
  } else {
    return false
  }
}

// export const checkIfHasRoles = (requiredRoles: Array<{ module_id: string; name: string }>) => {
//   const authStore = useAuthStore()
//   const userRoles = authStore.user?.roles

//   if (!requiredRoles || requiredRoles.length === 0) return true

//   if (!userRoles) return false

//   const userRoleMap = userRoles.reduce((acc: any, r: any) => {
//     if (!acc[r.module_id]) acc[r.module_id] = []
//     acc[r.module_id].push(r.name)
//     return acc
//   }, {})

//   return requiredRoles.some((req) => {
//     const rolesForModule = userRoleMap[req.module_id]
//     if (!rolesForModule) return false

//     return rolesForModule.includes(req.name)
//   })
// }

// export const checkIfHasRolesModuleId = (requiredModuleIds: string[]) => {
//   const authStore = useAuthStore()
//   const userRoles = authStore.user?.roles

//   if (!requiredModuleIds || requiredModuleIds.length === 0) return true

//   if (!userRoles) return false

//   const userModuleIds = new Set(userRoles.map((r: any) => r.module_id))

//   return requiredModuleIds.some((moduleId) => userModuleIds.has(moduleId))
// }
