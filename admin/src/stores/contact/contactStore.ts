import { defineStore } from 'pinia'
import { api } from 'boot/axios'

export const useContactStore = defineStore('contact', {
  state: () => ({
    contactInfo: null as {
      email: string
      address: string
      map_link: string
      contact_numbers: string[]
    } | null,
  }),

  actions: {
    // async fetchContactInfo() {
    //   try {
    //     const res = await api.get('central/website/manager/contact-info')
    //     this.contactInfo = res.data?.data ?? null
    //   } catch (error) {
    //     console.error('Error fetching contact info:', error)
    //   }
    // },

    async saveContactInfo(payload: any) {
      try {
        const res = await api.post('central/website/manager/contact-info', payload)
        this.contactInfo = res.data?.data ?? payload
      } catch (error) {
        console.error('Error saving contact info:', error)
      }
    },
  },
})
