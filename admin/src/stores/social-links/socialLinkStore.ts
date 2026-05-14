import { defineStore } from 'pinia'
import { api } from 'boot/axios'

export const useSocialLinksStore = defineStore('socialLinks', {
  state: () => ({
    socialLinks: null as {
      twitter: string
      youtube: string
      facebook: string
      linkedin: string
      instagram: string
    } | null,
  }),

  actions: {
    async fetchSocialLinks() {
      try {
        const res = await api.get('central/website/manager/social-links')
        this.socialLinks = res.data?.data ?? null
      } catch (error) {
        console.error('Error fetching social links:', error)
      }
    },

    async saveSocialLinks(payload: any) {
      try {
        const res = await api.post('central/website/manager/social-links', payload)
        this.socialLinks = res.data?.data ?? payload
      } catch (error) {
        console.error('Error saving social links:', error)
      }
    },
  },
})
