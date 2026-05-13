import { defineStore } from 'pinia'
import { api } from 'boot/axios'
import { ref, computed } from 'vue'
import CryptoJS from 'crypto-js'

import type { AcceptInviteRequest, LoginRequest } from 'src/types/api'
import type {
  ModuleInfo,
  TenantInfo,
  TenantModuleInfo,
  TenantVerify,
} from 'src/interfaces/mis.interface'
import type { Permissions, User } from 'src/interfaces/profile/profile.interface'

const SECRET_KEY = import.meta.env.VITE_LOCAL_STORAGE_ENCRYPTION_KEY
if (!SECRET_KEY) throw new Error('VITE_LOCAL_STORAGE_ENCRYPTION_KEY not defined!')

function encryptData(data: any): string {
  const jsonData = JSON.stringify(data)
  return CryptoJS.AES.encrypt(jsonData, SECRET_KEY).toString()
}

function decryptData(cipherText: string): any {
  const bytes = CryptoJS.AES.decrypt(cipherText, SECRET_KEY)
  const decrypted = bytes.toString(CryptoJS.enc.Utf8)
  return JSON.parse(decrypted)
}

function setEncryptedLocalStorage(key: string, data: any): void {
  const encrypted = encryptData(data)
  localStorage.setItem(key, encrypted)
}

function getDecryptedLocalStorage(key: string): any | null {
  const encrypted = localStorage.getItem(key)
  if (!encrypted) return null
  try {
    return decryptData(encrypted)
  } catch (e) {
    console.error('Decryption error:', e)
    return null
  }
}

function removeLocalStorageKey(key: string): void {
  localStorage.removeItem(key)
}

interface ApiResponse<T = any> {
  data: T
  [key: string]: any
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User>({} as User)
  const tenantInfo = ref<TenantInfo>()
  const tenantModules = ref<TenantModuleInfo[]>([])
  const moduleInfo = ref<ModuleInfo>()
  const verifiedTenantInfo = ref<TenantVerify>({} as TenantVerify)
  const userPermission = ref<Permissions[]>([])
  const userTenants = ref<any[]>([])
  const userTenantsCount = ref(0)

  const isLoggedIn = computed(() => !!getToken())

  function storeToken(token: string) {
    setEncryptedLocalStorage('access_token', token)
  }

  function getToken(): string | null {
    return getDecryptedLocalStorage('access_token')
  }

  function clearTokens(): void {
    removeLocalStorageKey('access_token')
  }

  function login(payload: LoginRequest): Promise<ApiResponse> {
    return new Promise((resolve, reject) => {
      api
        .post('/auth/login', payload)
        .then((res) => {
          storeToken(res.data.data)
          resolve(res)
        })
        .catch((err) => reject(err))
    })
  }

  function logout(): Promise<ApiResponse> {
    return new Promise((resolve, reject) => {
      api
        .post('/auth/logout')
        .then((res) => {
          clearTokens()
          user.value = {} as User
          resolve(res)
        })
        .catch((err) => reject(err))
    })
  }

  function fetchProfile(): Promise<ApiResponse> {
    return new Promise((resolve, reject) => {
      api
        .get('/auth/profile')
        .then((res) => {
          user.value = res.data.data
          resolve(res)
        })
        .catch((err) => {
          reject(err)
        })
    })
  }

  function fetchTenantInfo(): Promise<ApiResponse> {
    return new Promise((resolve, reject) => {
      api
        .get('/auth/tenant')
        .then((res) => {
          tenantInfo.value = res.data.data
          tenantModules.value = res.data.data.modules
          resolve(res)
        })
        .catch((err) => reject(err))
    })
  }

  function fetchModuleInformation(): Promise<ApiResponse> {
    return new Promise((resolve, reject) => {
      api
        .get('/auth/module-information')
        .then((res) => {
          moduleInfo.value = res.data.data
          resolve(res)
        })
        .catch((err) => reject(err))
    })
  }

  function updateProfile(payload: FormData): Promise<ApiResponse> {
    return new Promise((resolve, reject) => {
      api
        .post('/auth/update/profile', payload, {
          headers: { 'Content-Type': 'multipart/form-data' },
        })
        .then((res) => {
          user.value = res.data.data
          resolve(res)
        })
        .catch((err) => reject(err))
    })
  }

  function fetchPermission(): Promise<ApiResponse> {
    return new Promise((resolve, reject) => {
      api
        .get('/auth/permissions')
        .then((res) => {
          userPermission.value = res.data.data
          resolve(res)
        })
        .catch((err) => reject(err))
    })
  }

  function changePassword(payload: Record<string, any>): Promise<ApiResponse> {
    return new Promise((resolve, reject) => {
      api
        .post('/auth/change-password', payload)
        .then((res) => resolve(res))
        .catch((err) => reject(err))
    })
  }

  function forgotPasswordRequest(payload: Record<string, any>): Promise<ApiResponse> {
    return new Promise((resolve, reject) => {
      api
        .post('/auth/forgot-password', payload)
        .then((res) => resolve(res))
        .catch((err) => reject(err))
    })
  }

  function resetPasswordGuest(payload: Record<string, any>): Promise<ApiResponse> {
    return new Promise((resolve, reject) => {
      api
        .post('/auth/verify/forgot-password', payload)
        .then((res) => resolve(res))
        .catch((err) => reject(err))
    })
  }

  function acceptInvitation(payload: AcceptInviteRequest, id: string): Promise<ApiResponse> {
    return new Promise((resolve, reject) => {
      api
        .post(`/auth/accept-invitation/${id}`, payload)
        .then((res) => resolve(res))
        .catch((err) => reject(err))
    })
  }

  function resendInvitation(id: string): Promise<ApiResponse> {
    return new Promise((resolve, reject) => {
      api
        .post(`/auth/resend-invitation/${id}`)
        .then((res) => resolve(res))
        .catch((err) => reject(err))
    })
  }

  function verifyTenant(): Promise<ApiResponse> {
    return new Promise((resolve, reject) => {
      api
        .get('/auth/verify/tenant')
        .then((res) => {
          verifiedTenantInfo.value = res.data.tenant
          resolve(res)
        })
        .catch((err) => reject(err))
    })
  }

  return {
    user,
    tenantInfo,
    tenantModules,
    moduleInfo,
    verifiedTenantInfo,
    userPermission,
    userTenants,
    userTenantsCount,
    isLoggedIn,

    login,
    logout,
    fetchProfile,
    fetchTenantInfo,
    fetchModuleInformation,
    clearTokens,
    updateProfile,
    fetchPermission,
    changePassword,
    forgotPasswordRequest,
    resetPasswordGuest,
    acceptInvitation,
    resendInvitation,
    verifyTenant,
  }
})
