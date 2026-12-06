-- Expose the signed-in grading entry point through PostgREST's public schema.
-- The answer key remains inside the guarded SECURITY DEFINER implementation.
-- This wrapper is SECURITY INVOKER and is executable only by authenticated users.

create or replace function public.submit_quiz_attempt(
  p_quiz_id uuid,
  p_submitted_answers jsonb,
  p_elapsed_seconds integer
) returns jsonb
language sql
security invoker
set search_path = ''
as $function$
  select private.submit_quiz_attempt(
    p_quiz_id,
    p_submitted_answers,
    p_elapsed_seconds
  );
$function$;

revoke all on function public.submit_quiz_attempt(uuid, jsonb, integer)
  from public, anon, authenticated;
grant execute on function public.submit_quiz_attempt(uuid, jsonb, integer)
  to authenticated;

notify pgrst, 'reload schema';
