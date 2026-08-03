export default defineNuxtRouteMiddleware(async (to, from) => {
  const { user, isAuthor, fetchUserRole } = useAuth()
  const supabase = useSupabaseClient()

  let userId = user.value?.id

  if (!userId) {
    const { data } = await supabase.auth.getUser()
    userId = data.user?.id
  }

  if (!userId) {
    return navigateTo('/login')
  }

  // Ensure role state is fetched
  await fetchUserRole(true)

  if (!isAuthor.value) {
    return navigateTo('/dashboard')
  }
})