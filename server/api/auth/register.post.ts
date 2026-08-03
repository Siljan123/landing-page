import { serverSupabaseClient } from '#supabase/server'

interface RegisterBody {
    email: string
    password: string
}

export default defineEventHandler(async (event) => {
    try {
        // Initialize Nuxt Supabase server client FIRST before reading body stream
        const client = await serverSupabaseClient(event)

        const body = await readBody<RegisterBody>(event)   
        const email = body?.email
        const password = body?.password
        
        if (!email || !password) {
            throw createError({ statusCode: 400, message: 'Email and password are required' })
        }

        const { data, error } = await client.auth.signUp({
            email,
            password
        })
        
        if (error) {
            console.error('Supabase signUp error:', error)
            throw createError({ statusCode: 400, message: error.message })
        }

        return {
            user: data.user,
            session: data.session
        }
    } catch (err: any) {
        console.error('Register handler error:', err)
        if (err.statusCode) {
            throw err
        }
        throw createError({ statusCode: 500, message: err.message || 'Internal Server Error' })
    }
})