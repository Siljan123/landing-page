import { ref, computed, watch } from 'vue'

export const useAuth = () => {
    const supabase = useSupabaseClient<any>()
    const user = useSupabaseUser()
    const loading = ref(false)
    const error = ref<string | null>(null)

    const userRole = useState<string | null>('auth-user-role', () => null)
    const roleLoading = useState<boolean>('auth-role-loading', () => false)

    // Check if the user is an author or admin
    const isAuthor = computed(() => {
        const u = user.value as any
        const metaRole = u?.user_metadata?.role || u?.app_metadata?.role
        const activeRole = userRole.value || (metaRole && metaRole !== 'authenticated' ? metaRole : null)
        if (!activeRole) return false
        const role = String(activeRole).toLowerCase()
        return role === 'author' || role === 'admin'
    })

    const fetchUserRole = async (force = false) => {
        if (!user.value?.id) {
            userRole.value = null
            return
        }

        if (userRole.value && !force) return

        roleLoading.value = true
        try {
            // 1. Try joined query (profiles + roles)
            const { data: profile, error: err } = await supabase
                .from('profiles')
                .select('role_id, roles ( name )')
                .eq('id', user.value.id)
                .maybeSingle()

            if (err) {
                console.error('[useAuth] Profile query error:', err)
            }

            const rolesObj = (profile as any)?.roles
            let resolvedName = Array.isArray(rolesObj) ? rolesObj[0]?.name : rolesObj?.name

            // 2. If joined query returned null for roles, try direct roles lookup by role_id
            if (!resolvedName && profile?.role_id) {
                const { data: roleRow } = await supabase
                    .from('roles')
                    .select('name')
                    .eq('id', profile.role_id)
                    .maybeSingle()

                if (roleRow?.name) {
                    resolvedName = roleRow.name
                }
            }

            // 3. Fallback to user metadata if DB role was not found
            if (!resolvedName) {
                const u = user.value as any
                const metaRole = u?.user_metadata?.role || u?.app_metadata?.role
                if (metaRole && metaRole !== 'authenticated') {
                    resolvedName = metaRole
                }
            }

            console.log('[useAuth] Resolved role for', user.value.email, ':', resolvedName)
            userRole.value = resolvedName ? String(resolvedName).toLowerCase() : null
        } catch (err: any) {
            console.error('[useAuth] Exception fetching role:', err)
            userRole.value = null
        } finally {
            roleLoading.value = false
        }
    }

    const login = async (email: string, password: string) => {
        loading.value = true
        error.value = null
        try {
            const { data, error: err } = await supabase.auth.signInWithPassword({
                email,
                password
            })
            if (err) throw err
            await fetchUserRole(true)
            return data
        } catch (e: any) {
            error.value = e.message || 'Login failed'
            throw e
        } finally {
            loading.value = false
        }
    }

    const register = async (email: string, password: string) => {
        loading.value = true
        error.value = null
        try {
            const { data, error: err } = await supabase.auth.signUp({
                email,
                password
            })
            if (err) throw err
            await fetchUserRole(true)
            return data
        } catch (e: any) {
            error.value = e.message || 'Registration failed'
            throw e
        } finally {
            loading.value = false
        }
    }

    const logout = async () => {
        loading.value = true
        error.value = null
        try {
            const { error: err } = await supabase.auth.signOut()
            if (err) throw err
            userRole.value = null
            navigateTo('/login')
        } catch (e: any) {
            error.value = e.message || 'Logout failed'
        } finally {
            loading.value = false
        }
    }

    watch(
        () => user.value?.id,
        (newId) => {
            if (newId) {
                fetchUserRole(true)
            } else {
                userRole.value = null
            }
        },
        { immediate: true }
    )

    return {
        user,
        loading,
        error,
        login,
        register,
        logout,
        userRole,
        isAuthor,
        roleLoading,
        fetchUserRole
    }
}