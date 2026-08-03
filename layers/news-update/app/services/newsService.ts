import type { SupabaseClient } from '@supabase/supabase-js'
import type { Database } from '~~/shared/types/database.types'
import type { NewsUpdate, CreateNewsPayload, UpdateNewsPayload } from '../types/news'

export const newsService = {
  /**
   * Fetch all news updates ordered by created_at descending
   */
  async getAllNews(supabase: SupabaseClient<Database>): Promise<NewsUpdate[]> {
    const { data, error } = await supabase
      .from('news_update')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      throw new Error(`Failed to fetch news updates: ${error.message}`)
    }

    return (data || []) as NewsUpdate[]
  },

  /**
   * Fetch a single news update by ID
   */
  async getNewsById(supabase: SupabaseClient<Database>, id: number): Promise<NewsUpdate | null> {
    const { data, error } = await supabase
      .from('news_update')
      .select('*')
      .eq('id', id)
      .single()

    if (error) {
      throw new Error(`Failed to fetch news update with ID ${id}: ${error.message}`)
    }

    return data as NewsUpdate
  },

  /**
   * Create a new news update record in the database
   */
  async createNews(supabase: SupabaseClient<Database>, payload: CreateNewsPayload): Promise<NewsUpdate> {
    const { data: userData } = await supabase.auth.getUser()

    const { data, error } = await supabase
      .from('news_update')
      .insert([
        {
          title: payload.title.trim(),
          content: payload.content.trim(),
          image_url: payload.image_url?.trim() || null,
          author_id: userData.user?.id || null
        }
      ])
      .select()
      .single()

    if (error) {
      throw new Error(`Failed to create news update: ${error.message}`)
    }

    return data as NewsUpdate
  },

  /**
   * Update an existing news update record by ID
   */
  async updateNews(supabase: SupabaseClient<Database>, id: number, payload: UpdateNewsPayload): Promise<NewsUpdate> {
    const updateData: Partial<Database['public']['Tables']['news_update']['Update']> = {}
    if (payload.title !== undefined) updateData.title = payload.title.trim()
    if (payload.content !== undefined) updateData.content = payload.content.trim()
    if (payload.image_url !== undefined) updateData.image_url = payload.image_url?.trim() || null

    const { data, error } = await supabase
      .from('news_update')
      .update(updateData)
      .eq('id', id)
      .select()
      .single()

    if (error) {
      throw new Error(`Failed to update news item #${id}: ${error.message}`)
    }

    return data as NewsUpdate
  },

  /**
   * Delete a news update record by ID
   */
  async deleteNews(supabase: SupabaseClient<Database>, id: number): Promise<boolean> {
    const { error } = await supabase
      .from('news_update')
      .delete()
      .eq('id', id)

    if (error) {
      throw new Error(`Failed to delete news item #${id}: ${error.message}`)
    }

    return true
  }
}
