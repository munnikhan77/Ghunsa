export interface Profile {
  id: number
  raw_id: string
  name: string
  photo: string
  profile_type: string
  expiry_date: string
  ai_configure: number
  categoryIcon: string
  is_expired?: boolean
  group?: { id: number; name: string }
}
export interface Column {
  name: string
  required?: boolean
  label: string
  align?: 'left' | 'center' | 'right'
  field: string | ((row: any) => any)
  format?: (val: any) => string
  sortable?: boolean
  sort?: (a: any, b: any) => number
  type?: string
}

export interface FilterField {
  name: string
  column?: string
  type: string
  relation?: string
  label: string
  field?: string
  dense?: boolean
  options?: { label: string; value: number }[]
  wrapper?: { class?: string }
}
export interface CallFilter {
  category_id?: number
  search?: string
}
export interface SocialMediaData {
  id: number
  record_id: string
  facebook_link: string
  content: string
  enable_webhook: number
  reach: number
  reach_organic: number
  reach_paid: number
  clicks: number
  like_count: number
  comments: number
  shares: number
  full_picture: string | null
  created_at: string
  createdBy: CreatedBy | null
}

export interface CreatedBy {
  name: string | null
  photo: string | null
}

interface Attachment {
  url: string
  type: string
  media: {
    image: {
      src: string
      width: number
      height: number
    }
  }
  target: {
    id: number
    url: string
  }
}

export interface Profile {
  id: number
  raw_id: string
  name: string
  photo: string
  profile_type: string
  expiry_date: string
  ai_configure: number
}
export interface PostOverview {
  id: number
  record_id: string
  createdBy: {
    id: number
    name: string
    photo: string
  }
  profile: Profile
  third_party_link: string
  content: string
  enable_webhook: number
  full_picture?: string
  media?: {
    url: string
    type: string
  }
  reach: number
  impressions: number
  saved: number
  interactions: number
  like_count: number
  comments: number
  created_at: string
  created_at_parsed: string
  reach_paid?: number
  reach_organic?: number
  clicks?: number
  shares?: number
  attachments?: Attachment[]
  module_name: string
}

export interface SocialSettings {
  ai_configure: string
}
