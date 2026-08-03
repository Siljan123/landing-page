import { ref } from 'vue'
import { createClient } from '@supabase/supabase-js'
import type { Database } from '~~/shared/types/database.types'
import type { NewsUpdate, CreateNewsPayload, UpdateNewsPayload } from '../types/news'
import { newsService } from '../services/newsService'

const LOCAL_SUPABASE_URL = 'http://127.0.0.1:54321'
const LOCAL_SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6ImFub24iLCJleHAiOjE5ODM4MTI5OTZ9.CRXP1A7WOeoJeXxjNni43kdQwgnWNReilDMblYTn_I0'

export const useNewsUpdate = () => {
  const supabase = useSupabaseClient<Database>()
  
  const newsList = ref<NewsUpdate[]>([])
  const loading = ref(false)
  const submitting = ref(false)
  const deletingId = ref<number | null>(null)
  const error = ref<string | null>(null)

  /**
   * Fetch all news items from local Supabase database
   */
  const fetchNews = async () => {
    loading.value = true
    error.value = null
    try {
      const data = await newsService.getAllNews(supabase)
      newsList.value = data
      return data
    } catch (err: any) {
      error.value = err.message || 'Failed to fetch news updates'
      console.error('Error fetching news:', err)
      return []
    } finally {
      loading.value = false
    }
  }

  /**
   * Add a new news update
   */
  const addNews = async (payload: CreateNewsPayload) => {
    submitting.value = true
    error.value = null
    try {
      const newItem = await newsService.createNews(supabase, payload)
      newsList.value = [newItem, ...newsList.value]
      return newItem
    } catch (err: any) {
      error.value = err.message || 'Failed to add news update'
      console.error('Error adding news:', err)
      throw err
    } finally {
      submitting.value = false
    }
  }

  /**
   * Delete a news update by ID
   */
  const deleteNews = async (id: number) => {
    deletingId.value = id
    error.value = null
    try {
      await newsService.deleteNews(supabase, id)
      newsList.value = newsList.value.filter(item => item.id !== id)
      return true
    } catch (err: any) {
      error.value = err.message || `Failed to delete news item #${id}`
      console.error('Error deleting news:', err)
      throw err
    } finally {
      deletingId.value = null
    }
  }

  /**
   * Update an existing news update
   */
  const updateNews = async (id: number, payload: UpdateNewsPayload) => {
    submitting.value = true
    error.value = null
    try {
      const updatedItem = await newsService.updateNews(supabase, id, payload)
      const index = newsList.value.findIndex(item => item.id === id)
      if (index !== -1) {
        newsList.value[index] = updatedItem
      }
      return updatedItem
    } catch (err: any) {
      error.value = err.message || `Failed to update news item #${id}`
      console.error('Error updating news:', err)
      throw err
    } finally {
      submitting.value = false
    }
  }

  return {
    newsList,
    loading,
    submitting,
    deletingId,
    error,
    fetchNews,
    addNews,
    deleteNews,
    updateNews
  }
}
