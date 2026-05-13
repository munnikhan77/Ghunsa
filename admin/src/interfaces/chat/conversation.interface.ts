import type { User } from '../profile/profile.interface'

export interface ConversationFiltersType {
  level: 1 | 2 | 3
  state: 0 | 1 | 2 //0 is not actual state, 1 is sales, 2 is support
  search?: string
  dateRange?: string
  searchMessage?: string
  reviewing_by?: Array<any>
  profiles?: any
  id?: number
  assigned?: Array<any>
  pipeline?: any
  pipelineStage?: any
  profile_group?: any
  profile_type?: string
  user?: any
}

export interface Customer {
  id: number
  first_name: string
  middle_name: string | null
  last_name: string | null
  salutation: string | null
  mobile_no: string | null
  email: string | null
  photo: any | null
}

export interface ConversationMessageItem {
  sticker?: string
  is_ai_reply: number
  id: number
  content: string
  status: number
  short_content?: string
  attachments?: any[]
  mst_saved_reply_id: number | null
  mst_customer_meta_id: number | null
  customer: Customer | null
  createdBy: any | null
  created_at: string
  photo: string | null
  subject?: string
  type?: number
  shares?: any
  refetch_url?: string
  referral_post?: any
  reaction?: any
}

export interface ConversationMessageSentItem {
  content: string
  attachments?: any[]
  saved_reply_id?: number
}

export interface Profile {
  id: number
  raw_id: string
  name: string
  photo: string
  profile_type: string
  expiry_date: string
  ai_configure: number
  is_expired: boolean
}

export interface ReviewedBy {
  id: number
  name: string
  photo: string
}

export interface ConversationItemType {
  created_at: any
  conversation_id: number
  id: number
  mst_customer_meta_id: number
  profile_type: string
  short_content: string
  profile: Profile
  customer: Customer
  content: string
  has_attachment: number
  reviewingBy: ReviewedBy | null
  reviewedBy: ReviewedBy | null
  updated_at: string
  third_party_link: string
  is_expired: boolean
  module_name?: string
  assigned_members: User[]
  reviewed_at?: string
  expired_message?: string
  is_banned: boolean
  banned_message: string
  state?: number
  related_contacts?: string[]
}

export interface ConversationLevels {
  value: number
  label: string
  quantity: number
}

export interface ConversationState {
  value: number
  label: string
  quantity: number
}

export interface AssignedProductsDataType {
  id: number
  name: string
  code: string
  price: number
  status: number
  created_at: string
}
