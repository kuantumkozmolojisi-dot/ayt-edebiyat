-- Per-message read receipts for the authenticated global community chat.
create table if not exists public.global_chat_message_views (
  message_id uuid not null references public.global_chat_messages(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  display_name text not null default 'Üye',
  viewed_at timestamptz not null default now(),
  primary key (message_id, user_id)
);

create index if not exists global_chat_message_views_message_idx
  on public.global_chat_message_views (message_id, viewed_at desc);

alter table public.global_chat_message_views enable row level security;

drop policy if exists "Authenticated users can see chat message viewers" on public.global_chat_message_views;
create policy "Authenticated users can see chat message viewers"
  on public.global_chat_message_views for select to authenticated
  using (auth.uid() is not null);

drop policy if exists "Users can record their own chat message views" on public.global_chat_message_views;
create policy "Users can record their own chat message views"
  on public.global_chat_message_views for insert to authenticated
  with check ((select auth.uid()) = user_id);

revoke all on public.global_chat_message_views from anon, public;
grant select, insert on public.global_chat_message_views to authenticated;

create or replace function private.prepare_global_chat_message_view()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
declare
  profile_name text;
begin
  if auth.uid() is null or auth.uid() <> new.user_id then
    raise exception 'Mesaj görüntülemesini kaydetmek için giriş yapmalısın.';
  end if;

  if not exists (
    select 1 from public.global_chat_messages m
    where m.id = new.message_id and m.user_id <> new.user_id
  ) then
    raise exception 'Bu mesaj için görüntüleme kaydı oluşturulamaz.';
  end if;

  select nullif(btrim(p.display_name), '')
    into profile_name
    from public.profiles p
    where p.id = new.user_id;

  new.display_name := coalesce(profile_name, 'Üye');
  new.viewed_at := now();
  return new;
end;
$function$;

drop trigger if exists prepare_global_chat_message_view on public.global_chat_message_views;
create trigger prepare_global_chat_message_view
  before insert on public.global_chat_message_views
  for each row execute function private.prepare_global_chat_message_view();

create or replace function public.mark_global_chat_messages_viewed(p_message_ids uuid[])
returns void
language plpgsql
security invoker
set search_path = ''
as $function$
begin
  if auth.uid() is null then
    raise exception 'Görüntüleme kaydı için giriş yapmalısın.';
  end if;

  insert into public.global_chat_message_views (message_id, user_id, display_name)
  select distinct m.id, auth.uid(), 'Üye'
  from public.global_chat_messages m
  where m.id = any(coalesce(p_message_ids, array[]::uuid[]))
    and m.user_id <> auth.uid()
  on conflict (message_id, user_id) do nothing;
end;
$function$;

revoke all on function public.mark_global_chat_messages_viewed(uuid[]) from public, anon;
grant execute on function public.mark_global_chat_messages_viewed(uuid[]) to authenticated;

do $publication$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'global_chat_message_views'
  ) then
    alter publication supabase_realtime add table public.global_chat_message_views;
  end if;
end;
$publication$;
