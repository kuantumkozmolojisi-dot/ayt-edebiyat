create or replace function private.update_member_display_name(
  p_user_id uuid,
  p_display_name text
) returns void
language plpgsql
security definer
set search_path = ''
as $function$
begin
  if auth.uid() is null then raise exception 'Giriş yapmalısın.'; end if;
  if p_user_id is null or char_length(btrim(p_display_name)) < 2 or char_length(btrim(p_display_name)) > 40 then
    raise exception 'Görünen ad 2 ile 40 karakter arasında olmalı.';
  end if;
  if auth.uid() <> p_user_id and not private.is_admin() then
    raise exception 'Bu üyeyi düzenlemek için yönetici yetkisi gerekir.';
  end if;
  update public.profiles set display_name = btrim(p_display_name) where id = p_user_id;
  if not found then raise exception 'Üye profili bulunamadı.'; end if;
  update public.study_group_members set display_name = btrim(p_display_name) where user_id = p_user_id;
end;
$function$;

create or replace function public.update_member_display_name(p_user_id uuid, p_display_name text)
returns void
language sql
security invoker
set search_path = ''
as $function$
  select private.update_member_display_name(p_user_id, p_display_name);
$function$;

revoke all on function private.update_member_display_name(uuid, text) from public, anon, authenticated;
grant execute on function private.update_member_display_name(uuid, text) to authenticated;
revoke all on function public.update_member_display_name(uuid, text) from public, anon, authenticated;
grant execute on function public.update_member_display_name(uuid, text) to authenticated;
