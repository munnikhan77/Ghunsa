interface Queues {
  name?: string
}

export interface User {
  id: number
  name: string
  mobile_no?: string
  username: string
  email?: string
  photo?: any
  permissions?: Permissions
  is_owner: number
  created_at?: string
  extension_code?: string
  extension_state?: string
  queues?: Queues[]
  trunks?: any
  expire_page_count?: number
}
export interface Permissions {
  permission: Array<string>
  id: number
  name?: string
  display_name?: string
  module_id: string
  group?: string | null
  guard_name?: string
  created_at?: string
  updated_at?: string
}
