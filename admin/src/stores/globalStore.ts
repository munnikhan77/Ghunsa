import { defineStore } from 'pinia'
import { api } from 'boot/axios'

import type { AssignTags, TagForm } from 'src/interfaces/global/tags.interface.ts'
import type { ActivityComment } from 'src/interfaces/global/activity-comments.interface'
import type { AssignUsers } from 'src/interfaces/global/users.interface'
import type { AttachmentPayload } from 'src/interfaces/global/attachments.interface'
// import type { AssignProducts } from 'src/interfaces/central/products.interface'
// import type { AssignDepartments } from 'src/interfaces/global/departments.interface'

export interface UserForm {
  name: string
  email: string
  username: string
  mobile_no: number | null
  is_owner: number | null
  address: string
  role_id: number | null
  type: string
}

interface StoreViewDetailPayload {
  model: string
  model_id: number
}

interface ApiResponse<T = any> {
  data: T
  [key: string]: any // Add other response fields if needed
}

export const useGlobalStore = defineStore('global', () => {
  function postTag(payload: TagForm): Promise<ApiResponse> {
    return new Promise((resolve, reject) => {
      api
        .post('/central/tags', payload)
        .then((res) => {
          resolve(res)
        })
        .catch((err) => {
          reject(err)
        })
    })
  }

  function postUser(payload: UserForm): Promise<ApiResponse> {
    return new Promise((resolve, reject) => {
      api
        .post('/central/users', payload)
        .then((res) => {
          resolve(res)
        })
        .catch((err) => {
          reject(err)
        })
    })
  }

  function fetchAssignedTags(model_type: string, model_id: string): Promise<ApiResponse> {
    return new Promise((resolve, reject) => {
      api
        .get(`central/tags-list/assigned-list?model_type=${model_type}&model_id=${model_id}`)
        .then((res) => {
          resolve(res)
        })
        .catch((err) => {
          reject(err)
        })
    })
  }

  function assignTags(payload: AssignTags): Promise<ApiResponse> {
    return new Promise((resolve, reject) => {
      api
        .post('/central/tags-list/assign-tags', payload)
        .then((res) => {
          resolve(res)
        })
        .catch((err) => {
          reject(err)
        })
    })
  }

  function removeTags(payload: AssignTags): Promise<ApiResponse> {
    return new Promise((resolve, reject) => {
      api
        .post('/central/tags-list/remove-tags', payload)
        .then((res) => {
          resolve(res)
        })
        .catch((err) => {
          reject(err)
        })
    })
  }

  function fetchActivityTimeline(model_type: string, model_id: string): Promise<ApiResponse> {
    return new Promise((resolve, reject) => {
      api
        .get(`central/activity-timeline/list?model_type=${model_type}&model_id=${model_id}`)
        .then((res) => {
          resolve(res)
        })
        .catch((err) => {
          reject(err)
        })
    })
  }

  function addActivityComment(payload: ActivityComment): Promise<ApiResponse> {
    return new Promise((resolve, reject) => {
      api
        .post('/central/activity-timeline/add-comment', payload)
        .then((res) => {
          resolve(res)
        })
        .catch((err) => {
          reject(err)
        })
    })
  }

  function removeActivityComment(payload: ActivityComment): Promise<ApiResponse> {
    return new Promise((resolve, reject) => {
      api
        .post('/central/activity-timeline/remove-comment', payload)
        .then((res) => {
          resolve(res)
        })
        .catch((err) => {
          reject(err)
        })
    })
  }

  function fetchAssignedUsers(model_type: string, model_id: string): Promise<ApiResponse> {
    return new Promise((resolve, reject) => {
      api
        .get(`central/users-list/assigned-list?model_type=${model_type}&model_id=${model_id}`)
        .then((res) => {
          resolve(res)
        })
        .catch((err) => {
          reject(err)
        })
    })
  }

  function fetchAssignedDepartments(model_type: string, model_id: string): Promise<ApiResponse> {
    return new Promise((resolve, reject) => {
      api
        .get(`central/department/assigned-list?model_type=${model_type}&model_id=${model_id}`)
        .then((res) => {
          resolve(res)
        })
        .catch((err) => {
          reject(err)
        })
    })
  }

  function assignUsers(payload: AssignUsers): Promise<ApiResponse> {
    return new Promise((resolve, reject) => {
      api
        .post('/central/users-list/assign-users', payload)
        .then((res) => {
          resolve(res)
        })
        .catch((err) => {
          reject(err)
        })
    })
  }

  function removeUsers(payload: AssignUsers): Promise<ApiResponse> {
    return new Promise((resolve, reject) => {
      api
        .post('/central/users-list/remove-users', payload)
        .then((res) => {
          resolve(res)
        })
        .catch((err) => {
          reject(err)
        })
    })
  }

  function fetchAttachments(model_type: string, model_id: string): Promise<ApiResponse> {
    return new Promise((resolve, reject) => {
      api
        .get(`/central/attachments/list?model_type=${model_type}&model_id=${model_id}`)
        .then((res) => {
          resolve(res)
        })
        .catch((err) => {
          reject(err)
        })
    })
  }

  function addAttachments(payload: FormData): Promise<ApiResponse> {
    return new Promise((resolve, reject) => {
      api
        .post('/central/attachments/add', payload)
        .then((res) => {
          resolve(res)
        })
        .catch((err) => {
          reject(err)
        })
    })
  }

  function removeAttachments(payload: AttachmentPayload): Promise<ApiResponse> {
    return new Promise((resolve, reject) => {
      api
        .post('/central/attachments/remove', payload)
        .then((res) => {
          resolve(res)
        })
        .catch((err) => {
          reject(err)
        })
    })
  }
  function updateFeaturedMedia(payload: AttachmentPayload): Promise<ApiResponse> {
    return new Promise((resolve, reject) => {
      api
        .post('/central/attachments/update-featured', payload)
        .then((res) => {
          resolve(res)
        })
        .catch((err) => {
          reject(err)
        })
    })
  }

  const handleStoreViewDetailTrack = async (payload: StoreViewDetailPayload) => {
    if (!payload.model || !payload.model_id) return
    if (window?.history?.state?.forward) return
    try {
      await api.post(
        `central/store-view-detail-track?model=${payload.model}&model_id=${payload.model_id}`,
      )
    } catch (error) {
      console.log('Error while trying to send view history', error)
    }
  }

  return {
    postTag,
    postUser,
    fetchAssignedTags,
    assignTags,
    removeTags,
    fetchActivityTimeline,
    addActivityComment,
    removeActivityComment,
    fetchAssignedUsers,
    assignUsers,
    removeUsers,
    fetchAttachments,
    addAttachments,
    removeAttachments,
    updateFeaturedMedia,
    handleStoreViewDetailTrack,
    fetchAssignedDepartments,
  }
})
