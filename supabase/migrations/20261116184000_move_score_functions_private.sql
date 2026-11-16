-- Keep privileged score-writing implementations outside the exposed API schema.
alter function public.submit_quiz_attempt(uuid, jsonb, integer) set schema private;
alter function public.submit_author_work_game(jsonb) set schema private;

grant usage on schema private to authenticated;
grant execute on function private.submit_quiz_attempt(uuid, jsonb, integer) to authenticated;
grant execute on function private.submit_author_work_game(jsonb) to authenticated;

create or replace function public.submit_quiz_attempt(
  p_quiz_id uuid,
  p_submitted_answers jsonb,
  p_elapsed_seconds integer
)
returns jsonb
language sql
security invoker
set search_path = ''
as $function$
  select private.submit_quiz_attempt(p_quiz_id, p_submitted_answers, p_elapsed_seconds);
$function$;

create or replace function public.submit_author_work_game(p_answers jsonb)
returns jsonb
language sql
security invoker
set search_path = ''
as $function$
  select private.submit_author_work_game(p_answers);
$function$;

revoke all on function public.submit_quiz_attempt(uuid, jsonb, integer) from public, anon;
revoke all on function public.submit_author_work_game(jsonb) from public, anon;
grant execute on function public.submit_quiz_attempt(uuid, jsonb, integer) to authenticated;
grant execute on function public.submit_author_work_game(jsonb) to authenticated;
