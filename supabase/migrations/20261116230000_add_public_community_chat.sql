create table if not exists public.global_chat_messages (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  display_name text not null,
  body text not null check (char_length(btrim(body)) between 1 and 1000),
  created_at timestamptz not null default now()
);

create index if not exists global_chat_messages_created_at_idx
  on public.global_chat_messages (created_at desc);

alter table public.global_chat_messages enable row level security;

drop policy if exists "Authenticated users can read global chat" on public.global_chat_messages;
create policy "Authenticated users can read global chat"
  on public.global_chat_messages for select to authenticated
  using (auth.uid() is not null);

drop policy if exists "Users can send their own global chat messages" on public.global_chat_messages;
create policy "Users can send their own global chat messages"
  on public.global_chat_messages for insert to authenticated
  with check (auth.uid() = user_id);

revoke all on public.global_chat_messages from anon, public;
grant select, insert on public.global_chat_messages to authenticated;

create or replace function private.prepare_global_chat_message()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
declare
  profile_name text;
begin
  if auth.uid() is null or auth.uid() <> new.user_id then
    raise exception 'Sohbete mesaj göndermek için giriş yapmalısın.';
  end if;

  if char_length(btrim(new.body)) < 1 or char_length(new.body) > 1000 then
    raise exception 'Mesaj 1–1000 karakter arasında olmalı.';
  end if;

  if exists (
    select 1 from public.global_chat_messages m
    where m.user_id = new.user_id
      and m.created_at > now() - interval '2 seconds'
  ) then
    raise exception 'Yeni mesaj göndermeden önce biraz bekle.';
  end if;

  select nullif(btrim(p.display_name), '')
    into profile_name
    from public.profiles p
    where p.id = new.user_id;

  new.display_name := coalesce(profile_name, 'Üye');
  new.body := btrim(new.body);
  new.created_at := now();
  return new;
end;
$function$;

drop trigger if exists prepare_global_chat_message on public.global_chat_messages;
create trigger prepare_global_chat_message
  before insert on public.global_chat_messages
  for each row execute function private.prepare_global_chat_message();

do $publication$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'global_chat_messages'
  ) then
    alter publication supabase_realtime add table public.global_chat_messages;
  end if;
end;
$publication$;
