export interface TagForm {
  name: string
  type: string
  color: string
}

export interface AssignTags {
  model_type: string
  model_id: string
  tags: number[]
}
