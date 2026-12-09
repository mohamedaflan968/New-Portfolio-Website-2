-- Portfolio Admin + projects + visitor count
-- 1) Create an admin user in Supabase Dashboard > Authentication > Users.
--    Set a strong password there; Supabase Auth stores only its password hash.
-- 2) Replace the username and email values below with that user's details.
-- 3) Run this complete file in Supabase SQL Editor.

create table if not exists public.portfolio_admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  username text not null unique check (length(trim(username)) between 3 and 40),
  created_at timestamptz not null default now()
);

create table if not exists public.portfolio_projects (
  id uuid primary key default gen_random_uuid(),
  title text not null check (length(trim(title)) between 1 and 120),
  images text[] not null check (cardinality(images) between 1 and 8),
  image_paths text[] not null default '{}',
  project_url text,
  about_project text not null check (length(trim(about_project)) between 1 and 5000),
  created_at timestamptz not null default now()
);

create table if not exists public.portfolio_visits (
  session_id uuid primary key,
  visited_at timestamptz not null default now()
);

alter table public.portfolio_admins enable row level security;
alter table public.portfolio_projects enable row level security;
alter table public.portfolio_visits enable row level security;

revoke all on public.portfolio_admins from public, anon, authenticated;
revoke all on public.portfolio_visits from public, anon, authenticated;
revoke all on public.portfolio_projects from public, anon, authenticated;
grant select on public.portfolio_projects to anon, authenticated;
grant insert, update, delete on public.portfolio_projects to authenticated;

drop policy if exists "Projects are visible to everyone" on public.portfolio_projects;
create policy "Projects are visible to everyone"
  on public.portfolio_projects for select to anon, authenticated using (true);

create or replace function public.is_portfolio_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.portfolio_admins a where a.user_id = auth.uid()
  );
$$;

revoke all on function public.is_portfolio_admin() from public;
grant execute on function public.is_portfolio_admin() to anon, authenticated;

drop policy if exists "Admins manage projects" on public.portfolio_projects;
create policy "Admins manage projects"
  on public.portfolio_projects for all to authenticated
  using (public.is_portfolio_admin())
  with check (public.is_portfolio_admin());

create or replace function public.get_portfolio_admin_email(p_username text)
returns text
language sql
stable
security definer
set search_path = ''
as $$
  select u.email
  from public.portfolio_admins a
  join auth.users u on u.id = a.user_id
  where lower(a.username) = lower(trim(p_username))
  limit 1;
$$;

revoke all on function public.get_portfolio_admin_email(text) from public;
grant execute on function public.get_portfolio_admin_email(text) to anon, authenticated;

create or replace function public.record_portfolio_visit(p_session_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if p_session_id is null then
    raise exception 'A visitor session id is required';
  end if;
  insert into public.portfolio_visits (session_id)
  values (p_session_id)
  on conflict (session_id) do nothing;
end;
$$;

revoke all on function public.record_portfolio_visit(uuid) from public;
grant execute on function public.record_portfolio_visit(uuid) to anon, authenticated;

create or replace function public.get_portfolio_visitor_count()
returns bigint
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.is_portfolio_admin() then
    raise exception 'Admin access required';
  end if;
  return (select count(*) from public.portfolio_visits);
end;
$$;

revoke all on function public.get_portfolio_visitor_count() from public;
grant execute on function public.get_portfolio_visitor_count() to authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'portfolio-project-images',
  'portfolio-project-images',
  true,
  10485760,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Portfolio project images are public" on storage.objects;
create policy "Portfolio project images are public"
  on storage.objects for select to anon, authenticated
  using (bucket_id = 'portfolio-project-images');

drop policy if exists "Admins upload portfolio project images" on storage.objects;
create policy "Admins upload portfolio project images"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'portfolio-project-images' and public.is_portfolio_admin());

drop policy if exists "Admins update portfolio project images" on storage.objects;
create policy "Admins update portfolio project images"
  on storage.objects for update to authenticated
  using (bucket_id = 'portfolio-project-images' and public.is_portfolio_admin())
  with check (bucket_id = 'portfolio-project-images' and public.is_portfolio_admin());

drop policy if exists "Admins delete portfolio project images" on storage.objects;
create policy "Admins delete portfolio project images"
  on storage.objects for delete to authenticated
  using (bucket_id = 'portfolio-project-images' and public.is_portfolio_admin());

-- Initial administrator mapping. Supabase Auth user must already exist above.
do $$
declare
  admin_email text := 'admin@example.com';
  admin_username text := 'admin';
  admin_user_id uuid;
begin
  select id into admin_user_id
  from auth.users
  where lower(email) = lower(admin_email)
  limit 1;

  if admin_user_id is null then
    raise notice 'Database setup is complete, but no Auth user was found for %. Create that user in Supabase Authentication, update admin_email/admin_username in this file if needed, then run this file again to enable admin login.', admin_email;
  else
    insert into public.portfolio_admins (user_id, username)
    values (admin_user_id, admin_username)
    on conflict (user_id) do update set username = excluded.username;
  end if;
end;
$$;
