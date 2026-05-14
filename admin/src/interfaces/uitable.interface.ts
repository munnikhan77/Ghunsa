export interface TableColumn {
  name: string
  required?: boolean
  label: string
  align?: 'left' | 'center' | 'right'
  field: string | ((row: any) => any)
  format?: (val: any) => string
  sortable?: boolean
  sort?: (a: any, b: any) => number
  type?: string
  style?: string
  headerStyle?: string
  classes?: string
}

