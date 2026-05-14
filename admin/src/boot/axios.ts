import { defineBoot } from '#q-app/wrappers'
import axios, { type AxiosResponse, type AxiosInstance } from 'axios'
import { cachedRoute, type CachedRoute } from 'boot/cachedRoute'
import { LocalStorage } from 'quasar'
import { Toast } from 'src/composable/useToast'

import { getDecryptedLocalStorage, setEncryptedLocalStorage } from 'src/utils/storage'

declare module 'vue' {
  interface ComponentCustomProperties {
    $axios: AxiosInstance
    $api: AxiosInstance
  }
}

interface CachedData {
  name: string
  expiry: string
  data: any
}

const api = axios.create({
  baseURL: process.env.VITE_API_URL,
  headers: {
    'X-Requested-With': 'XMLHttpRequest',
    ...(import.meta.env.MODE === 'development' && {
      'SC-Tenant': process.env.VITE_SC_TENANT_ID as string,
    }),
  },
})

const chatApi = axios.create({
  baseURL: process.env.VITE_CHAT_API_URL,
  headers: {
    'X-Requested-With': 'XMLHttpRequest',
  },
})

chatApi.interceptors.request.use((config) => {
  const token = getDecryptedLocalStorage('access_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  else delete config.headers.Authorization
  return config
})

api.interceptors.request.use((config) => {
  const token = getDecryptedLocalStorage('access_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  else delete config.headers.Authorization

  const checkIndex = cachedRoute.findIndex((elem: CachedRoute) => elem.url === config.url)
  if (checkIndex > -1) {
    const cachedRouteItem = cachedRoute[checkIndex]
    if (cachedRouteItem) {
      const cachedData = getDecryptedLocalStorage(cachedRouteItem.name) as CachedData | null
      if (cachedData) {
        const now = new Date()
        const expiry = new Date(cachedData.expiry)
        if (expiry > now) {
          config.adapter = function (config) {
            return new Promise((resolve) => {
              const res: AxiosResponse = {
                data: cachedData.data,
                status: 200,
                statusText: 'OK',
                headers: {},
                config: config,
                request: {},
              }
              resolve(res)
            })
          }
        }
      }
    }
  }
  return config
})

api.interceptors.response.use(
  (response: AxiosResponse) => {
    const checkIndex = cachedRoute.findIndex(
      (elem: CachedRoute) => elem.url === response.config.url,
    )
    if (checkIndex > -1) {
      const cachedRouteItem = cachedRoute[checkIndex]
      if (cachedRouteItem) {
        const date = new Date()
        const expiry = date.setHours(date.getHours() + (cachedRouteItem.duration ?? 0))
        setEncryptedLocalStorage(cachedRouteItem.name, {
          name: cachedRouteItem.name,
          expiry: new Date(expiry).toISOString(),
          data: response.data,
        })
      }
    }
    return response
  },
  (error) => {
    const status = error.response?.status
    const message = error.response?.data?.message || error.message

    if (status === 401) {
      // Toast.error(message, {
      //   position: 'top-right',
      // })
      LocalStorage.remove('access_token')
      window.location.href = '/login'
      //  || status === 500 || status === 401
    } else if (status === 422 || status === 400) {
      Toast.error(message, {
        position: 'top-right tw-z-15000',
      })
    } else if (status === 413) {
      Toast.error('File size is too large', {
        position: 'top-right tw-z-15000',
      })
    } else if (status === 403) {
      Toast.error('Unauthorized, Please contact administrator.', {
        position: 'top-right tw-z-15000',
      })
    }

    return Promise.reject(error)
  },
)
export default defineBoot(({ app }) => {
  // for use inside Vue files (Options API) through this.$axios and this.$api

  app.config.globalProperties.$axios = axios
  app.config.globalProperties.$api = api

  app.config.globalProperties.$chatApi = chatApi
})

export { api, axios, chatApi }
