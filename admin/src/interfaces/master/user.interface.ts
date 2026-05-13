export interface UserPreviewDetail {
  id: number
  name: string
  email: string
  mobile_no: string
}

export interface UserDetail {
  id: number
  mobile_no: string
  name: string
  email: string
  username: string
  pwd_reset: number
  address: string | null
  description: string | null
  last_active_at: string | null
  parent_id: number | null
  status: number
  email_verified_at: string | null
  is_owner: number
  deleted_at: string | null
  created_at: string
  updated_at: string
  created_by: {
    id: number
    name: string
    photo: string
    username: string
  }
  media: any[]
  tags: any[]
  edit_button?: boolean
  delete_button?: boolean
  employee?: {
    id: number
    hris_applicant_id: number | null
    user_id: number
    mst_company_id: number
    mst_designation_id: number
    mst_department_id: number
    mst_level_id: number
    reference_id: number | null
    employee_code: string
    salutation: string | null
    date_of_birth: string
    date_of_joining: string
    gender: string
    marital_status: string
    status: string | null
    nationality: string
    permanent_address: string
    current_address: string
    blood_group: string
    custom_field: any | null
    created_by: number
    updated_by: number | null
    extra: any | null
    deleted_at: string | null
    created_at: string
    updated_at: string
    mst_number_series_id: number
    naming_series: string
    date_of_birth_native: string
    date_of_joining_native: string
    hris_shift_location_id: number | null
    employee_status: string | null
    employee_type: string | null
    full_name: string
    user: {
      id: number
      mobile_no: string
      name: string
      email: string
      username: string
      pwd_reset: number
      address: string | null
      description: string | null
      last_active_at: string | null
      parent_id: number | null
      status: number
      email_verified_at: string | null
      is_owner: number
      deleted_at: string | null
      created_at: string
      updated_at: string
      created_by: number
    }
  }

  module_name: string
  email_verified_at_parsed: string | null
  created_at_parsed: string
  updated_at_parsed: string
}
