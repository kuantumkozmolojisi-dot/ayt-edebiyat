-- Public community chat for authenticated site members.
create table if not exists public.community_messages (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  display_name text not null check (char_length(display_name) between 1 and 40),
  body text not null check (char_length(btrim(body)) between 1 and 1000),
  created_at timestamptz not null default now()
);

create index if not exists community_messages_created_at_idx
  on public.community_messages (created_at desc);
create index if not exists community_messages_user_created_idx
  on public.community_messages (user_id, created_at desc);

alter table public.community_messages enable row level security;

drop policy if exists "Authenticated users can read community messages" on public.community_messages;
create policy "Authenticated users can read community messages"
  on public.community_messages for select to authenticated using (true);

drop policy if exists "Users can send their own community messages" on public.community_messages;
create policy "Users can send their own community messages"
  on public.community_messages for insert to authenticated
  with check (auth.uid() = user_id and char_length(btrim(body)) between 1 and 1000);

drop policy if exists "Users can delete their recent community messages" on public.community_messages;
create policy "Users can delete their recent community messages"
  on public.community_messages for delete to authenticated
  using (auth.uid() = user_id and created_at > now() - interval '2 minutes');

grant select, insert, delete on public.community_messages to authenticated;
revoke all on public.community_messages from anon;

do $$
begin
  alter publication supabase_realtime add table public.community_messages;
exception
  when duplicate_object then null;
  when undefined_object then null;
end $$;
