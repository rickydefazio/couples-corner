-- Additive for existing projects. Verify ownership policies, unique clerk_id
-- and unique (couple_id, moment_id) before rollout. Apply in one transaction
-- before deploying the client. Never replay the fresh-project schema on live data.
create function public.capture_moment(p_moment_id text)
returns boolean
language plpgsql
volatile
security invoker
set search_path = ''
as $$
declare
  max_safe_integer constant numeric := 9007199254740991; -- Dashboard uses JS numbers.
  subject text := auth.jwt() ->> 'sub';
  profile_id uuid;
  previous_total numeric;
  history_total numeric;
  valid_counts boolean;
begin
  if subject is null or subject !~ '[^[:space:]]'
     or not row_security_active('public.couples')
     or not row_security_active('public.moment_history') then
    raise insufficient_privilege;
  end if;

  -- Collection IDs are text, including some that are not UUIDs.
  if p_moment_id is null or p_moment_id !~ '^[a-zA-Z0-9_-]{1,128}$' then
    raise invalid_parameter_value;
  end if;

  -- Serialize even captures of different moments for the same profile.
  -- STRICT also refuses missing or ambiguous profiles.
  select id, total_moments_completed into strict profile_id, previous_total
  from public.couples
  where clerk_id = subject
  for update;

  -- Read after acquiring the lock. Do not guess which legacy count to overwrite.
  select coalesce(sum(times_completed), 0),
         coalesce(bool_and(
           times_completed is not null and times_completed >= 1
           and times_completed = trunc(times_completed)
         ), true)
    into history_total, valid_counts
  from public.moment_history
  where couple_id = profile_id;

  if not valid_counts or previous_total is distinct from history_total
     or history_total >= max_safe_integer then
    raise exception 'Capture counts require review' using errcode = 'PCC01';
  end if;

  insert into public.moment_history as h (couple_id, moment_id, times_completed)
  values (profile_id, p_moment_id, 1)
  on conflict (couple_id, moment_id) do update
    set times_completed = h.times_completed + 1;
  if not found then
    raise exception 'History was not saved';
  end if;

  update public.couples
  set total_moments_completed = total_moments_completed + 1
  where id = profile_id and clerk_id = subject;
  if not found then
    raise exception 'Profile was not updated';
  end if;

  return true;
end;
$$;

revoke all on function public.capture_moment(text) from public, anon, authenticated;
grant execute on function public.capture_moment(text) to authenticated;
