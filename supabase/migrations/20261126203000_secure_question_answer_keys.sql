-- Protect question answer keys behind narrowly scoped grading/review functions.
-- Public quiz pages can read question text and choices, never the answer key columns.

revoke select on table public.questions from public, anon, authenticated;
grant select (
  id, topic_id, period_id, body,
  option_a, option_b, option_c, option_d, option_e,
  difficulty, published, needs_review, created_at, updated_at,
  source_title, source_url, source_verified, reviewed_at,
  question_type, learning_objective
) on table public.questions to anon, authenticated;

-- Require a complete answer payload before a saved quiz attempt can return
-- its post-submission answer key. Blank answers are represented by JSON null.
create or replace function private.submit_quiz_attempt(
  p_quiz_id uuid, p_submitted_answers jsonb, p_elapsed_seconds integer
) returns jsonb language plpgsql security definer set search_path = ''
as $function$
declare
  v_user_id uuid := auth.uid(); v_duration_limit integer; v_duration integer;
  v_attempt_id uuid; v_total integer; v_correct integer; v_wrong integer;
  v_blank integer; v_net numeric; v_results jsonb; v_submitted_count integer;
begin
  if v_user_id is null then raise exception 'Test sonucunu kaydetmek için giriş yapmalısın.'; end if;
  if p_submitted_answers is null or jsonb_typeof(p_submitted_answers) <> 'object' then
    raise exception 'Gönderilen cevaplar geçersiz.';
  end if;
  v_submitted_count := (select count(*) from jsonb_each(p_submitted_answers));
  if v_submitted_count > 100 then raise exception 'Çok fazla cevap gönderildi.'; end if;

  select q.duration_minutes * 60 into v_duration_limit
  from public.quizzes q where q.id=p_quiz_id and q.published=true;
  if not found then raise exception 'Test bulunamadı veya yayında değil.'; end if;

  select count(*)::integer into v_total
  from public.quiz_questions qq
  join public.questions question on question.id=qq.question_id and question.published=true
  where qq.quiz_id=p_quiz_id;
  if coalesce(v_total,0)=0 then raise exception 'Bu testte henüz soru bulunmuyor.'; end if;
  if v_submitted_count <> v_total then
    raise exception 'Testteki tüm sorular için cevap veya boş yanıt gönderilmelidir.';
  end if;

  if exists (
    select 1 from jsonb_each(p_submitted_answers) e
    where e.key !~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
      or (e.value <> 'null'::jsonb and (jsonb_typeof(e.value)<>'string' or (e.value #>> '{}') not in ('A','B','C','D','E')))
      or not exists (
        select 1 from public.quiz_questions qq
        join public.questions question on question.id=qq.question_id
        where qq.quiz_id=p_quiz_id and question.id::text=e.key and question.published=true
      )
  ) then raise exception 'Gönderilen cevaplardan biri geçersiz.'; end if;

  select count(*)::integer,
    count(*) filter(where e.value #>> '{}'=question.correct_option::text)::integer,
    count(*) filter(where e.value is not null and e.value<>'null'::jsonb and e.value #>> '{}'<>question.correct_option::text)::integer
  into v_total,v_correct,v_wrong
  from public.quiz_questions qq
  join public.questions question on question.id=qq.question_id and question.published=true
  left join jsonb_each(p_submitted_answers) e on e.key=question.id::text
  where qq.quiz_id=p_quiz_id;

  v_blank:=v_total-v_correct-v_wrong;
  v_net:=v_correct-(v_wrong::numeric/4);
  v_duration:=greatest(0,least(v_duration_limit,coalesce(p_elapsed_seconds,0)));

  insert into public.attempts(user_id,quiz_id,started_at,finished_at,duration_seconds,correct_count,wrong_count,blank_count,net)
  values(v_user_id,p_quiz_id,now()-make_interval(secs=>v_duration),now(),v_duration,v_correct,v_wrong,v_blank,v_net)
  returning id into v_attempt_id;

  insert into public.answers(attempt_id,question_id,selected_option,is_correct)
  select v_attempt_id,question.id,nullif(e.value #>> '{}','')::character(1),
    coalesce(e.value #>> '{}'=question.correct_option::text,false)
  from public.quiz_questions qq
  join public.questions question on question.id=qq.question_id and question.published=true
  left join jsonb_each(p_submitted_answers) e on e.key=question.id::text
  where qq.quiz_id=p_quiz_id;

  select jsonb_object_agg(question.id::text,jsonb_build_object(
    'correctOption',question.correct_option,'selectedOption',nullif(e.value #>> '{}',''),
    'correctText',to_jsonb(question)->>('option_'||lower(question.correct_option::text)),
    'selectedText',case when e.value is null or e.value='null'::jsonb then null else to_jsonb(question)->>('option_'||lower(e.value #>> '{}')) end,
    'explanation',question.explanation,'optionExplanations',coalesce(question.option_explanations,'{}'::jsonb)))
  into v_results
  from public.quiz_questions qq
  join public.questions question on question.id=qq.question_id and question.published=true
  left join jsonb_each(p_submitted_answers) e on e.key=question.id::text
  where qq.quiz_id=p_quiz_id;

  return jsonb_build_object('correct',v_correct,'wrong',v_wrong,'blank',v_blank,'net',v_net,'saved',true,'questionResults',coalesce(v_results,'{}'::jsonb));
end;
$function$;

-- Guest tests keep their existing no-sign-in experience. Grading occurs only
-- after a complete submitted answer payload, never by selecting answer columns.
create or replace function private.grade_guest_quiz_attempt(
  p_quiz_id uuid, p_submitted_answers jsonb, p_elapsed_seconds integer
) returns jsonb language plpgsql security definer set search_path = ''
as $function$
declare
  v_total integer; v_correct integer; v_wrong integer; v_blank integer;
  v_net numeric; v_results jsonb; v_submitted_count integer;
  v_duration_limit integer; v_duration integer;
begin
  if p_submitted_answers is null or jsonb_typeof(p_submitted_answers) <> 'object' then
    raise exception 'Gönderilen cevaplar geçersiz.';
  end if;
  v_submitted_count := (select count(*) from jsonb_each(p_submitted_answers));
  if v_submitted_count > 100 then raise exception 'Çok fazla cevap gönderildi.'; end if;

  select q.duration_minutes * 60 into v_duration_limit
  from public.quizzes q where q.id=p_quiz_id and q.published=true;
  if not found then raise exception 'Test bulunamadı veya yayında değil.'; end if;

  select count(*)::integer into v_total
  from public.quiz_questions qq
  join public.questions question on question.id=qq.question_id and question.published=true
  where qq.quiz_id=p_quiz_id;
  if coalesce(v_total,0)=0 then raise exception 'Bu testte henüz soru bulunmuyor.'; end if;
  if v_submitted_count <> v_total then
    raise exception 'Testteki tüm sorular için cevap veya boş yanıt gönderilmelidir.';
  end if;

  if exists (
    select 1 from jsonb_each(p_submitted_answers) e
    where e.key !~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
      or (e.value <> 'null'::jsonb and (jsonb_typeof(e.value)<>'string' or (e.value #>> '{}') not in ('A','B','C','D','E')))
      or not exists (
        select 1 from public.quiz_questions qq
        join public.questions question on question.id=qq.question_id
        where qq.quiz_id=p_quiz_id and question.id::text=e.key and question.published=true
      )
  ) then raise exception 'Gönderilen cevaplardan biri geçersiz.'; end if;

  select count(*)::integer,
    count(*) filter(where e.value #>> '{}'=question.correct_option::text)::integer,
    count(*) filter(where e.value is not null and e.value<>'null'::jsonb and e.value #>> '{}'<>question.correct_option::text)::integer
  into v_total,v_correct,v_wrong
  from public.quiz_questions qq
  join public.questions question on question.id=qq.question_id and question.published=true
  left join jsonb_each(p_submitted_answers) e on e.key=question.id::text
  where qq.quiz_id=p_quiz_id;

  v_blank:=v_total-v_correct-v_wrong;
  v_net:=v_correct-(v_wrong::numeric/4);
  v_duration:=greatest(0,least(v_duration_limit,coalesce(p_elapsed_seconds,0)));

  select jsonb_object_agg(question.id::text,jsonb_build_object(
    'correctOption',question.correct_option,'selectedOption',nullif(e.value #>> '{}',''),
    'correctText',to_jsonb(question)->>('option_'||lower(question.correct_option::text)),
    'selectedText',case when e.value is null or e.value='null'::jsonb then null else to_jsonb(question)->>('option_'||lower(e.value #>> '{}')) end,
    'explanation',question.explanation,'optionExplanations',coalesce(question.option_explanations,'{}'::jsonb)))
  into v_results
  from public.quiz_questions qq
  join public.questions question on question.id=qq.question_id and question.published=true
  left join jsonb_each(p_submitted_answers) e on e.key=question.id::text
  where qq.quiz_id=p_quiz_id;

  return jsonb_build_object('correct',v_correct,'wrong',v_wrong,'blank',v_blank,'net',v_net,'saved',false,'questionResults',coalesce(v_results,'{}'::jsonb));
end;
$function$;

-- A user may read answer feedback only for questions in their own wrong-answer
-- history. The helper re-checks ownership in the database, not only in UI code.
create or replace function private.get_wrong_answer_feedback(p_question_ids uuid[])
returns table(question_id uuid, correct_option character(1), explanation text, option_explanations jsonb)
language plpgsql security definer set search_path = ''
as $function$
declare v_user_id uuid := auth.uid();
begin
  if v_user_id is null then raise exception 'Yanlış cevaplarını incelemek için giriş yapmalısın.'; end if;
  if p_question_ids is null or cardinality(p_question_ids)<1 or cardinality(p_question_ids)>1000 then
    raise exception 'Soru listesi geçersiz.';
  end if;

  return query
  select q.id, q.correct_option, q.explanation, q.option_explanations
  from public.questions q
  where q.id = any(p_question_ids)
    and q.published=true
    and exists (
      select 1
      from public.answers a
      join public.attempts att on att.id=a.attempt_id
      where a.question_id=q.id
        and a.is_correct=false
        and a.selected_option is not null
        and att.user_id=v_user_id
    );
end;
$function$;

-- The period mini-check requests feedback only after a learner chooses an option.
create or replace function private.check_public_period_question(p_question_id uuid, p_selected_option text)
returns jsonb language plpgsql security definer set search_path = ''
as $function$
declare v_question public.questions%rowtype;
begin
  if p_selected_option not in ('A','B','C','D','E') then raise exception 'Geçersiz cevap seçeneği.'; end if;
  select * into v_question
  from public.questions
  where id=p_question_id and published=true and source_verified=true;
  if not found then raise exception 'Soru artık erişilebilir değil.'; end if;

  return jsonb_build_object(
    'correctOption',v_question.correct_option,
    'selectedOption',p_selected_option,
    'isCorrect',p_selected_option=v_question.correct_option::text,
    'correctText',to_jsonb(v_question)->>('option_'||lower(v_question.correct_option::text)),
    'explanation',v_question.explanation,
    'difficulty',v_question.difficulty,
    'sourceTitle',v_question.source_title
  );
end;
$function$;

-- Admin-only read path for answer keys. The underlying function explicitly
-- checks the database-backed admin role before returning any key material.
create or replace function private.admin_question_answer_keys()
returns table(id uuid, correct_option character(1), explanation text, option_explanations jsonb)
language plpgsql security definer set search_path = ''
as $function$
begin
  if not coalesce(private.is_admin(),false) then
    raise exception 'Bu işlem için yönetici yetkisi gerekli.';
  end if;
  return query
  select q.id, q.correct_option, q.explanation, q.option_explanations
  from public.questions q
  order by q.created_at desc
  limit 50;
end;
$function$;

-- Public-schema wrappers are SECURITY INVOKER. Sensitive data stays in the
-- unexposed private schema and each wrapper has an explicit role allowlist.
create or replace function public.grade_guest_quiz_attempt(p_quiz_id uuid, p_submitted_answers jsonb, p_elapsed_seconds integer)
returns jsonb language sql security invoker set search_path = ''
as $function$ select private.grade_guest_quiz_attempt(p_quiz_id,p_submitted_answers,p_elapsed_seconds); $function$;

create or replace function public.get_wrong_answer_feedback(p_question_ids uuid[])
returns table(question_id uuid, correct_option character(1), explanation text, option_explanations jsonb)
language sql security invoker set search_path = ''
as $function$ select * from private.get_wrong_answer_feedback(p_question_ids); $function$;

create or replace function public.check_public_period_question(p_question_id uuid, p_selected_option text)
returns jsonb language sql security invoker set search_path = ''
as $function$ select private.check_public_period_question(p_question_id,p_selected_option); $function$;

create or replace function public.admin_question_answer_keys()
returns table(id uuid, correct_option character(1), explanation text, option_explanations jsonb)
language sql security invoker set search_path = ''
as $function$ select * from private.admin_question_answer_keys(); $function$;

-- Revoke inherited/default execution grants, then allow only intended callers.
revoke all on function private.grade_guest_quiz_attempt(uuid,jsonb,integer) from public, anon, authenticated;
revoke all on function private.get_wrong_answer_feedback(uuid[]) from public, anon, authenticated;
revoke all on function private.check_public_period_question(uuid,text) from public, anon, authenticated;
revoke all on function private.admin_question_answer_keys() from public, anon, authenticated;
grant usage on schema private to anon, authenticated;
grant execute on function private.grade_guest_quiz_attempt(uuid,jsonb,integer) to anon, authenticated;
grant execute on function private.get_wrong_answer_feedback(uuid[]) to authenticated;
grant execute on function private.check_public_period_question(uuid,text) to anon, authenticated;
grant execute on function private.admin_question_answer_keys() to authenticated;

revoke all on function public.grade_guest_quiz_attempt(uuid,jsonb,integer) from public, anon, authenticated;
revoke all on function public.get_wrong_answer_feedback(uuid[]) from public, anon, authenticated;
revoke all on function public.check_public_period_question(uuid,text) from public, anon, authenticated;
revoke all on function public.admin_question_answer_keys() from public, anon, authenticated;
grant execute on function public.grade_guest_quiz_attempt(uuid,jsonb,integer) to anon, authenticated;
grant execute on function public.get_wrong_answer_feedback(uuid[]) to authenticated;
grant execute on function public.check_public_period_question(uuid,text) to anon, authenticated;
grant execute on function public.admin_question_answer_keys() to authenticated;

notify pgrst, 'reload schema';
