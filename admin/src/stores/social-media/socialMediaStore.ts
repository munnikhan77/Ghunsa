import { ref } from 'vue'
import { defineStore } from 'pinia'

import { api } from 'src/boot/axios'

import type {
  Profile,
  Column,
  FilterField,
  SocialMediaData,
  PostOverview,
} from 'src/interfaces/social/social-media.interface.ts'
// import type { CallFilter } from 'src/interfaces/call/call.interface'
import { useQuasar } from 'quasar'

export const useSocialMediaStore = defineStore('socialMedia', () => {
  // Profiles list
  const profiles = ref<Profile[]>([])
  const filterFields = ref<FilterField[]>([])
  const columns = ref<Column[]>([])
  const post = ref<SocialMediaData[]>([])
  const profileType = ref<string | undefined>()
  const profileId = ref()
  const profileName = ref()
  const profileImage = ref()
  // const filters = ref({} as CallFilter)
  const detail = ref({} as PostOverview)
  const comments = ref()
  const isLoading = ref(false)
  const errorMessage = ref('')
  const id = ref()
  const q = useQuasar()
  const profilesMetaData = ref(null)

  const selectedProfile = ref(null)

  interface AnalyticsFilterData {
    dateRange?: any
  }

  const filterData = ref<AnalyticsFilterData>({})

  const pageInsight = ref(null)
  const pagination = ref({
    page: 1,
    rowsPerPage: 10,
    totalRows: 1,
  })
  // Holds dynamic filters
  // Holds dynamic filters

  // Loading and error states

  // Fetch metadata and generate filters based on it

  // Fetch filtered profiles based on filters

  const isFilterLoading = ref(false)
  const isColumnLoading = ref(false)

  // Fetch metadata and set filters
  const fetchMetaData = async (): Promise<void> => {
    if (isFilterLoading.value) return

    isFilterLoading.value = true
    try {
      const res = await api.get('/smm/posts/meta-data')
      filterFields.value = res.data.data.filters
    } finally {
      isFilterLoading.value = false
    }
  }
  const fetchColumnsMetaData = async (): Promise<void> => {
    if (isColumnLoading.value) return

    try {
      isColumnLoading.value = true
      const res = await api.get('/smm/posts/meta-data')

      columns.value = res.data.data.columns || []
    } catch (error) {
      console.error('Error fetching columns:', error)
    } finally {
      isColumnLoading.value = false
    }
  }

  // Fetch all profiles without filters
  const fetchProfiles = async (
    isExpired = false,
    search: string = null,
    profile_type: string = null,
  ): Promise<void> => {
    isLoading.value = true
    const filters = { is_expired: isExpired, search: search, profile_type: profile_type }
    try {
      const response = await api.get(`/smm/profiles`, {
        params: { filters: JSON.stringify(filters), rowsPerPage: 100 },
      })

      profiles.value = response.data.data.map((profile: Profile) => ({
        ...profile,
        categoryIcon: profileTypeToIcon(profile.profile_type),
      }))
    } catch (error) {
      console.error('Error fetching profiles:', error)
      errorMessage.value = 'Failed to load profiles.'
    } finally {
      isLoading.value = false
    }
  }

  const fetchProfilesMetaData = async (): Promise<void> => {
    try {
      const response = await api.get(`/smm/profiles/meta-data`)
      profilesMetaData.value = response.data.data
    } catch (error) {
      console.error('Error fetching profile metadata:', error)
    }
  }

  // const buildQueryString = (params: { filters: CallFilter }) => {
  //   console.log(filters)
  //   if (filters.value?.profiles) {
  //     profileId.value = filters.value?.profiles?.[0]?.id
  //     profileType.value = filters.value?.profile_type
  //   }
  //   const queryParams = new URLSearchParams()
  //   queryParams.set('filters', JSON.stringify(params.filters))

  //   queryParams.set('page', pagination.value.page.toString())
  //   queryParams.set('rowsPerPage', pagination.value.rowsPerPage.toString())

  //   return `/smm/${profileType.value}/posts/${profileId.value}/fetch?${queryParams.toString()}`
  // }

  //fetch posts
  // const fetchPost = async (): Promise<void> => {
  //   isLoading.value = true
  //   // console.log('Filters', filters.value)
  //   const queryString = buildQueryString({ filters: filters.value })
  //   try {
  //     const response = await api.get(queryString)
  //     post.value = response.data.data
  //     pagination.value.totalRows = response?.data?.meta?.total
  //   } catch (error) {
  //     console.error('Error fetching posts:', error)
  //     errorMessage.value = 'Failed to load posts.'
  //   } finally {
  //     isLoading.value = false
  //   }
  // }

  //sync posts
  const syncPosts = async (): Promise<void> => {
    isLoading.value = true
    try {
      const response = await api.get(`/smm/posts/${profileId.value}/sync-posts`)
      q.notify({
        type: 'positive',
        message: response.data.message ?? 'Sync has been queued',
      })
    } finally {
      isLoading.value = false
    }
  }

  // Map profile types to icons
  const profileTypeToIcon = (profileType: string): string => {
    switch (profileType.toLowerCase()) {
      case 'facebook':
        return '/assets/svgs/fb.svg'
      case 'instagram':
        return '/assets/svgs/instagram.svg'
      case 'microsoft':
        return '/assets/svgs/outlook.svg'
      case 'ag':
        return '/assets/svgs/AmbitionIcon.svg'
      default:
        return '/assets/svgs/default.svg'
    }
  }

  const fetchComments = async () => {
    const filters = JSON.stringify({
      smm_Profile_id: [profileId.value],
      smmPostId: id.value,
    })
    await api
      .get(`/smm/${profileType.value}/comments/fetch?filters=${filters}`)
      .then((response: any) => {
        comments.value = response.data.data
      })
  }

  // watch(
  //   () => filters,
  //   () => {
  //     fetchPost()
  //   },
  //   { deep: true },
  // )

  return {
    profiles,
    // filters,
    columns,
    post,
    syncPosts,
    fetchProfiles,
    fetchMetaData,
    // fetchPost,
    fetchColumnsMetaData,
    profileTypeToIcon,
    fetchProfilesMetaData,
    isLoading,
    errorMessage,
    profileId,
    profileType,
    filterFields,
    detail,
    comments,
    id,
    fetchComments,
    profileName,
    pagination,
    profileImage,
    selectedProfile,
    pageInsight,
    filterData,
    profilesMetaData,
  }
})
