-- 1. Create table
create table if not exists public.news_update (
    id serial primary key,
    title text not null,
    content text not null,
    image_url text,
    created_at timestamp with time zone default now(),
    updated_at timestamp with time zone default now()
);

-- 2. Trigger function to auto-update updated_at timestamp
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

-- 3. Trigger declaration
drop trigger if exists set_news_update_updated_at on public.news_update;
create trigger set_news_update_updated_at
  before update on public.news_update
  for each row
  execute function public.handle_updated_at();

-- 4. Enable Row Level Security (RLS)
alter table public.news_update enable row level security;

-- 5. Set up access policies
drop policy if exists "Allow public read access" on public.news_update;
create policy "Allow public read access" 
  on public.news_update for select 
  to anon, authenticated 
  using (true);

drop policy if exists "Allow public insert access" on public.news_update;
create policy "Allow public insert access" 
  on public.news_update for insert 
  to anon, authenticated 
  with check (true);

drop policy if exists "Allow public update access" on public.news_update;
create policy "Allow public update access" 
  on public.news_update for update 
  to anon, authenticated 
  using (true) 
  with check (true);

drop policy if exists "Allow public delete access" on public.news_update;
create policy "Allow public delete access" 
  on public.news_update for delete 
  to anon, authenticated 
  using (true);

-- 6. Grant privileges to anon and authenticated roles
grant usage on schema public to anon, authenticated;
grant all on table public.news_update to anon, authenticated;
grant usage, select on all sequences in schema public to anon, authenticated;