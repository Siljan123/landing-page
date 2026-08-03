-- 1. Grant read permissions on profiles and roles tables to logged-in users
GRANT SELECT ON public.profiles TO authenticated;
GRANT SELECT ON public.roles TO authenticated;

-- 2. Create Row-Level Security policy allowing logged-in users to read roles
ALTER TABLE public.roles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow authenticated users to read roles" ON public.roles;
CREATE POLICY "Allow authenticated users to read roles"
ON public.roles FOR SELECT TO authenticated USING (true);