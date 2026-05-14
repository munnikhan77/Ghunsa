export interface TenantModuleInfo {
  id: number | null
  name: string
  alias: string
  module_id: string
}

export interface TenantInfo {
  id: number
  modules: ModuleInfo[]
  name: string
  asterisk_domain?: string
  ami_domain?: string
  extension_password?: string
  no_of_profiles: number | null
  no_of_users: number | null
  user_limit_reached: string
  profile_link_limit_reached: string
  image?: {
    path: string
    id: number
  }
  sales_support_separation: number
  stepper_stage: number
  stepper_status: number
  profile_link_count?: number
  website_status?: number
  website_url?: string
  calendar_setting?: string
}

export interface ModuleMetaData {
  apiUrlPath?: string
  eloquentModel?: string
  routePath?: string
  exceptionRoutePath?: string
  storeName?: string
  alias?: string
}

export interface ModuleInfo {
  alias: string
  created_at: string
  deleted_at: string | null
  extras: string | null
  icon: string | null
  id: number | null
  is_enabled: number | null
  meta_data?: ModuleMetaData
  module_id: string
  module_template_id: number | null
  module_type: string
  name: string
  status: number | null
  updated_at: string
}

export interface TenantVerify {
  id: string
  name: string
  data: any
}
