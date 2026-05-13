export interface AttachmentPayload {
  model_type: string
  model_id: string
  media_id: number | null
  tag?: string
  featured_tag?: string
  binary?: File
}

export interface Attachment {
  id: number
  filename: string
  path: string
  tag: string
  aggregate_type: string
}

export interface MediaFile {
  id?: number
  path: string
  caption?: string | null
  size?: number
  mime_type?: string
  extension?: string
  aggregate_type?: string
  filename?: string
  alt?: string
  tag?: string | null
  reference_name?: string | null
  created_at?: string
}
