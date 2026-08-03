export interface NewsUpdate {
  id?: number
  title: string
  content: string
  image_url?: string | null
  created_at?: string
  updated_at?: string
}

export interface CreateNewsPayload {
  title: string
  content: string
  image_url?: string | null
}

export interface UpdateNewsPayload {
  title?: string
  content?: string
  image_url?: string | null
}
