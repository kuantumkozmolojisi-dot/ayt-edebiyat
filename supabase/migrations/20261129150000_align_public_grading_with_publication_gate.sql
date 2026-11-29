-- Guest grading, the period mini-check and wrong-answer feedback must use the
-- same publication gate as signed-in grading and the questions RLS policy.
-- Backward compatible: signatures and grants are unchanged, existing response
-- keys are kept, and no table data is modified.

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
  join public.questions question on question.id=qq.question_id and question.published is true and question.source_verified is true and question.needs_review is false and question.reviewed_at is not null and nullif(btrim(question.source_title), '') is not null and question.source_url ~* '^https://'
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
        where qq.quiz_id=p_quiz_id and question.id::text=e.key and question.published is true and question.source_verified is true and question.needs_review is false and question.reviewed_at is not null and nullif(btrim(question.source_title), '') is not null and question.source_url ~* '^https://'
      )
  ) then raise exception 'Gönderilen cevaplardan biri geçersiz.'; end if;

  select count(*)::integer,
    count(*) filter(where e.value #>> '{}'=question.correct_option::text)::integer,
    count(*) filter(where e.value is not null and e.value<>'null'::jsonb and e.value #>> '{}'<>question.correct_option::text)::integer
  into v_total,v_correct,v_wrong
  from public.quiz_questions qq
  join public.questions question on question.id=qq.question_id and question.published is true and question.source_verified is true and question.needs_review is false and question.reviewed_at is not null and nullif(btrim(question.source_title), '') is not null and question.source_url ~* '^https://'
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
  join public.questions question on question.id=qq.question_id and question.published is true and question.source_verified is true and question.needs_review is false and question.reviewed_at is not null and nullif(btrim(question.source_title), '') is not null and question.source_url ~* '^https://'
  left join jsonb_each(p_submitted_answers) e on e.key=question.id::text
  where qq.quiz_id=p_quiz_id;

  return jsonb_build_object('correct',v_correct,'wrong',v_wrong,'blank',v_blank,'net',v_net,'saved',false,'questionResults',coalesce(v_results,'{}'::jsonb));
end;
$function$;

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
    and q.published is true and q.source_verified is true and q.needs_review is false and q.reviewed_at is not null and nullif(btrim(q.source_title), '') is not null and q.source_url ~* '^https://'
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

create or replace function private.check_public_period_question(p_question_id uuid, p_selected_option text)
returns jsonb language plpgsql security definer set search_path = ''
as $function$
declare v_question public.questions%rowtype;
begin
  if p_selected_option not in ('A','B','C','D','E') then raise exception 'Geçersiz cevap seçeneği.'; end if;
  select * into v_question
  from public.questions
  where id=p_question_id and published is true and source_verified is true and needs_review is false and reviewed_at is not null and nullif(btrim(source_title), '') is not null and source_url ~* '^https://';
  if not found then raise exception 'Soru artık erişilebilir değil.'; end if;

  return jsonb_build_object(
    'correctOption',v_question.correct_option,
    'selectedOption',p_selected_option,
    'isCorrect',p_selected_option=v_question.correct_option::text,
    'correctText',to_jsonb(v_question)->>('option_'||lower(v_question.correct_option::text)),
    'explanation',v_question.explanation,
    'difficulty',v_question.difficulty,
    'sourceTitle',v_question.source_title,
    'sourceUrl',v_question.source_url,
    'optionExplanations',coalesce(v_question.option_explanations,'{}'::jsonb)
  );
end;
$function$;

notify pgrst, 'reload schema';
