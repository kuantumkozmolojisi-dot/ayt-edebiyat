-- Only the trusted group-creation RPC may create groups.
drop policy if exists study_groups_insert_owner on public.study_groups;
revoke insert on table public.study_groups from authenticated;

-- Keep score records immutable to ordinary authenticated clients.
revoke update on table public.game_scores from authenticated;

-- Activity rows may only be recorded for the current Türkiye calendar day.
drop policy if exists "Users can record their own activity days" on public.user_activity_days;
create policy "Users can record today's activity"
on public.user_activity_days
for insert to authenticated
with check (
  (select auth.uid()) = user_id
  and activity_date = (now() at time zone 'Europe/Istanbul')::date
);
