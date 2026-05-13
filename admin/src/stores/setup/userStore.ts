import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { UserDetail, UserPreviewDetail } from 'src/interfaces/master/user.interface.ts'
import { api } from 'boot/axios'

interface ApiResponse<T = any> {
  data: T
  [key: string]: any
}

export const useUserStore = defineStore('user', () => {
  const userDetail = ref<UserDetail>()
  const userPreviewDetail = ref<UserPreviewDetail>({} as UserPreviewDetail)

  const fetchUserPreview = (id: number | null): Promise<ApiResponse> => {
    return new Promise((resolve, reject) => {
      api
        .get(`/central/users/preview/${id}`)
        .then((res) => {
          userPreviewDetail.value = res?.data?.data
          resolve(res)
        })
        .catch((err) => {
          reject(err)
        })
    })
  }

  const updateUserName = (id: number, payload: any): Promise<ApiResponse> => {
    return new Promise((resolve, reject) => {
      api
        .post(`/central/users/update-name/${id}`, payload)
        .then((res) => {
          resolve(res)
        })
        .catch((err) => {
          reject(err)
        })
    })
  }

  return {
    userDetail,
    userPreviewDetail,
    fetchUserPreview,
    updateUserName,
  }
})
