import { serverSupabaseClient } from '#supabase/server'

export default defineEventHandler(async (event) => {
  const client = await serverSupabaseClient(event)
  const idParam = getRouterParam(event, 'id')

  if (!idParam || isNaN(Number(idParam))) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Invalid news update ID'
    })
  }

  const id = Number(idParam)

  const { error } = await client
    .from('news_update')
    .delete()
    .eq('id', id)

  if (error) {
    throw createError({ statusCode: 500, statusMessage: error.message })
  }

  return { success: true, message: `News item #${id} deleted successfully` }
})
