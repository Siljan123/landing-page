-- 1. Enable RLS on your tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.news_update ENABLE ROW LEVEL SECURITY;

-- 2. Setup SELECT, INSERT, and UPDATE policies on profiles
DROP POLICY IF EXISTS "Allow authenticated users to read profiles" ON public.profiles;
CREATE POLICY "Allow authenticated users to read profiles"
ON public.profiles FOR SELECT TO authenticated USING (true);

DROP POLICY IF EXISTS "Allow users to insert their own profile" ON public.profiles;
CREATE POLICY "Allow users to insert their own profile" 
ON public.profiles FOR INSERT TO authenticated WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "Allow users to update their own profile" ON public.profiles;
CREATE POLICY "Allow users to update their own profile" 
ON public.profiles FOR UPDATE TO authenticated USING (auth.uid() = id) WITH CHECK (auth.uid() = id);


-- 3. Setup SELECT policy on roles (so users can read role definitions)
DROP POLICY IF EXISTS "Allow authenticated users to read roles" ON public.roles;
CREATE POLICY "Allow authenticated users to read roles"
ON public.roles FOR SELECT TO authenticated USING (true);


-- 4. Create is_author() function joining profiles and roles tables
CREATE OR REPLACE FUNCTION public.is_author()
RETURNS boolean AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 
    FROM public.profiles p
    JOIN public.roles r ON p.role_id = r.id
    WHERE p.id = auth.uid()
    AND r.name IN ('author', 'admin')
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;


-- 5. Setup policies on news_update using the is_author() helper
DROP POLICY IF EXISTS "Allow read news" ON public.news_update;
CREATE POLICY "Allow read news" 
ON public.news_update FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Allow insert news for authors" ON public.news_update;
CREATE POLICY "Allow insert news for authors" 
ON public.news_update FOR INSERT TO authenticated WITH CHECK (public.is_author());

DROP POLICY IF EXISTS "Allow update news for authors" ON public.news_update;
CREATE POLICY "Allow update news for authors" 
ON public.news_update FOR UPDATE TO authenticated USING (public.is_author()) WITH CHECK (public.is_author());

DROP POLICY IF EXISTS "Allow delete news for authors" ON public.news_update;
CREATE POLICY "Allow delete news for authors" 
ON public.news_update FOR DELETE TO authenticated USING (public.is_author());