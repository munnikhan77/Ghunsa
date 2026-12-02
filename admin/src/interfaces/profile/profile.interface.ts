export interface User {
  id: number
  name: string
  username: string
  email?: string
  mobile_no?: string
  photo?: any
  is_owner: boolean
  permissions: string[]
  created_at?: string
}

export interface Permissions {
  id: number
  name: string
  description?: string
}
