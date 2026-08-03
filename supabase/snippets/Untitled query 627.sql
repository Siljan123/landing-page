-- Ensure the author role exists
INSERT INTO public.roles (name) VALUES ('author') ON CONFLICT (name) DO NOTHING;

-- Assign 'author' role to your user profile (replace with your user email or ID)
UPDATE public.profiles
SET role_id = (SELECT id FROM public.roles WHERE name = 'author')
WHERE id = (SELECT id FROM auth.users WHERE email = 'jan@gmail.com');