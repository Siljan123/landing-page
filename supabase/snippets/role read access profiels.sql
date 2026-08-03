-- 1. Grant usage on the public schema
GRANT USAGE ON SCHEMA public TO anon, authenticated;

-- 2. Grant permissions on the profiles table
GRANT SELECT, INSERT, UPDATE, DELETE ON public.profiles TO anon, authenticated;

-- 3. Grant permissions on the roles table
GRANT SELECT ON public.roles TO anon, authenticated;

-- 4. Grant permissions on any table sequences (IDs)
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated;