import { defineStore } from 'pinia'
import { api } from 'boot/axios'

type ModuleGroup = {
  id: number
  name: string
  rank: number
  status: number
  modules: string[]
}

type ModuleGroupDetail = {
  id: number
  name: string
  slug?: string
  icon: string | null
  rank: number
  status: number
  description: string | null
  extras: unknown | null
  deleted_at: string | null
  created_at: string
  updated_at: string
  modules: string[]
  created_by?: {
    id: number
    name: string
    username?: string
    email?: string
    created_at?: string
    photo?: string
  }
  updated_by?: {
    id: number
    name: string
    username?: string
    email?: string
    created_at?: string
    photo?: string
  }
}

type PaginationLinks = {
  first: string | null
  last: string | null
  prev: string | null
  next: string | null
}

type PaginationMeta = {
  current_page: number
  from: number
  last_page: number
  links: Array<{ url: string | null; label: string; active: boolean }>
  path: string
  per_page: number
  to: number
  total: number
}

export const useGroupModulesStore = defineStore('groupModules', {
  state: () => ({
    groups: [] as ModuleGroup[],
    links: null as PaginationLinks | null,
    meta: null as PaginationMeta | null,
    isLoading: false as boolean,
    errorMessage: '' as string,
    groupDetail: null as ModuleGroupDetail | null,
    isDetailLoading: false as boolean,
  }),

  actions: {
    async fetchGroupModules(params?: Record<string, unknown>) {
      this.isLoading = true
      this.errorMessage = ''
      try {
        const res = await api.get('/central/module-groups', { params })
        this.groups = res.data?.data ?? []
        this.links = res.data?.links ?? null
        this.meta = res.data?.meta ?? null
      } catch (error: any) {
        console.error('Error fetching module groups:', error)
        this.errorMessage = error?.message ?? 'Failed to load module groups'
      } finally {
        this.isLoading = false
      }
    },

    async fetchGroupModuleDetail(id: number | string) {
      this.isDetailLoading = true
      this.errorMessage = ''
      try {
        const res = await api.get(`/central/module-groups/${id}`)
        this.groupDetail = res.data?.data ?? res.data ?? null
      } catch (error: any) {
        console.error('Error fetching module group detail:', error)
        this.errorMessage = error?.message ?? 'Failed to load module group detail'
      } finally {
        this.isDetailLoading = false
      }
    },
  },
})
