drop policy if exists "Users and admins can delete global chat messages" on public.global_chat_messages;
create policy "Users and admins can delete global chat messages"
  on public.global_chat_messages
  for delete
  to authenticated
  using (
    (select auth.uid()) = user_id
    or (select private.is_admin())
  );

grant delete on public.global_chat_messages to authenticated;
alter table public.global_chat_messages replica identity full;
