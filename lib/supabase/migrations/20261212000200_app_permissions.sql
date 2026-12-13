-- Supabase projects can have different default grants. Keep only the access
-- needed for onboarding, dashboard reads and the history upsert.
revoke all on public.couples, public.moment_history from public, anon, authenticated;
revoke all on function public.get_auth_user_id() from public, anon, authenticated;

grant usage on schema public to authenticated;
grant execute on function public.get_auth_user_id() to authenticated;
grant select on public.couples, public.moment_history to authenticated;
grant insert (clerk_id, couple_name, relationship_start_date),
      update (total_moments_completed)
  on public.couples to authenticated;
grant insert (couple_id, moment_id, times_completed),
      update (couple_id, moment_id, times_completed)
  on public.moment_history to authenticated;
