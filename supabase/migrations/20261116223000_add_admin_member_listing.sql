create or replace function private.list_site_members()
returns table (
  user_id uuid,
  email text,
  display_name text,
  role text,
  created_at timestamptz,
  last_sign_in_at timestamptz,
  email_confirmed boolean
)
language plpgsql
security definer
set search_path = ''
as $function$
begin
  if auth.uid() is null or not private.is_admin() then
    raise exception 'Bu işlem için yönetici yetkisi gerekir.';
  end if;

  return query
  select u.id, u.email::text, p.display_name, p.role::text,
         u.created_at, u.last_sign_in_at, (u.email_confirmed_at is not null)
  from auth.users u
  left join public.profiles p on p.id = u.id
  order by u.created_at desc;
end;
$function$;

create or replace function public.list_site_members()
returns table (
  user_id uuid,
  email text,
  display_name text,
  role text,
  created_at timestamptz,
  last_sign_in_at timestamptz,
  email_confirmed boolean
)
language sql
security invoker
set search_path = ''
as $function$
  select * from private.list_site_members();
$function$;

revoke all on function private.list_site_members() from public, anon, authenticated;
grant execute on function private.list_site_members() to authenticated;
revoke all on function public.list_site_members() from public, anon, authenticated;
grant execute on function public.list_site_members() to authenticated;

