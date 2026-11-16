-- Prevent authenticated users from promoting themselves to admin by editing profiles.role.
-- Keep normal profile editing limited to public-facing profile fields.
revoke update on table public.profiles from authenticated;
grant update (display_name, avatar_url) on table public.profiles to authenticated;
