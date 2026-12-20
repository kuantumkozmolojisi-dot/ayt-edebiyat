-- The direct-message RLS policies are defined in the initial NETROTA schema migration.
-- This grant lets authenticated students insert/update/delete only their own messages,
-- with the row-level policies enforcing sender and conversation membership.
grant insert, update, delete on public.messages to authenticated;
