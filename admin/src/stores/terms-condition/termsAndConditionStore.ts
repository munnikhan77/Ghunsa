import { defineStore } from 'pinia'
import { api } from 'boot/axios'

export const useTermsAndConditionStore = defineStore('termsAndConditionStore', {
  state: () => ({
    termsAndCondition: null as {
      id?: number
      title?: string
      key?: string
      value?: string
      is_default?: boolean
    } | null,
  }),

  actions: {
    async fetchTermsAndCondition() {
      try {
        const res = await api.get('central/website/terms-and-conditions')
        this.termsAndCondition = res.data?.data ?? null
      } catch (error) {
        console.error('Error fetching Terms & Conditions:', error)
      }
    },

    async saveTermsAndCondition(payload: any) {
      try {
        const res = await api.post('central/website/terms-and-conditions', payload)
        this.termsAndCondition = res.data?.data ?? payload
      } catch (error) {
        console.error('Error saving Terms & Conditions:', error)
      }
    },
  },
})
