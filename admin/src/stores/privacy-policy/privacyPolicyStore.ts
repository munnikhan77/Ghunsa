import { defineStore } from 'pinia'
import { api } from 'boot/axios'

export const usePrivacyPolicyStore = defineStore('privacyPolicyStore', {
  state: () => ({
    privacyPolicy: null as {
      id?: number
      title?: string
      key?: string
      value?: string
      is_default?: boolean
    } | null,
  }),

  actions: {
    async fetchPrivacyPolicy() {
      try {
        const res = await api.get('central/website/manager/privacy-policy')
        this.privacyPolicy = res.data?.data ?? null
      } catch (error) {
        console.error('Error fetching Privacy Policy:', error)
      }
    },

    async savePrivacyPolicy(payload: any) {
      try {
        const res = await api.post('central/website/manager/privacy-policy', payload)
        this.privacyPolicy = res.data?.data ?? payload
      } catch (error) {
        console.error('Error saving Privacy Policy:', error)
      }
    },
  },
})
