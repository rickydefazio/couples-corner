-- Baseline for a new Supabase project. Clerk subjects are text, not UUIDs.
create function public.get_auth_user_id()
returns text
language plpgsql
security invoker
set search_path = ''
as $$
begin
  return auth.jwt() ->> 'sub';
end;
$$;

create table public.couples (
  id uuid primary key default gen_random_uuid(),
  relationship_start_date date not null,
  created_at timestamptz not null default now(),
  clerk_id text not null unique,
  couple_name text not null,
  total_moments_completed numeric not null default 0
);

create table public.moment_history (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  moment_id text not null,
  couple_id uuid not null references public.couples(id) on delete cascade,
  times_completed numeric not null default 1,
  unique (couple_id, moment_id)
);

alter table public.couples enable row level security;
alter table public.moment_history enable row level security;

create policy "Read own profile" on public.couples
  for select to authenticated
  using (clerk_id = (select public.get_auth_user_id()));

create policy "Create own profile" on public.couples
  for insert to authenticated
  with check (clerk_id = (select public.get_auth_user_id()));

create policy "Update own profile" on public.couples
  for update to authenticated
  using (clerk_id = (select public.get_auth_user_id()))
  with check (clerk_id = (select public.get_auth_user_id()));

-- The subquery also runs under the caller's couples policy.
create policy "Read own history" on public.moment_history
  for select to authenticated
  using (exists (
    select 1 from public.couples c
    where c.id = moment_history.couple_id
      and c.clerk_id = (select public.get_auth_user_id())
  ));

create policy "Create own history" on public.moment_history
  for insert to authenticated
  with check (exists (
    select 1 from public.couples c
    where c.id = moment_history.couple_id
      and c.clerk_id = (select public.get_auth_user_id())
  ));

-- PostgreSQL applies USING to the new row as well when WITH CHECK is omitted.
create policy "Update own history" on public.moment_history
  for update to authenticated
  using (exists (
    select 1 from public.couples c
    where c.id = moment_history.couple_id
      and c.clerk_id = (select public.get_auth_user_id())
  ));
