import { serverSupabaseClient } from '#supabase/server'

export default defineCachedEventHandler(async (event) => {
  const client = await serverSupabaseClient(event)

  const query = getQuery(event)
  const limit = Math.min(Number(query.limit) || 20, 100) // hard cap at 100
  const offset = Math.max(Number(query.offset) || 0, 0)

  const { data, error } = await client
    .from('news_update')
    .select('id, title, content, image_url, created_at, updated_at')
    .order('created_at', { ascending: false })
    .range(offset, offset + limit - 1)

  if (error) {
    console.error('[news_update] fetch failed:', error)
    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to load news updates'
    })
  }

  return data
}, {
  maxAge: 60,       
  staleMaxAge: -1,      
  swr: true,
  getKey: (event) => {
    const query = getQuery(event)
    return `news-updates:${query.limit || 20}:${query.offset || 0}`
  }
})