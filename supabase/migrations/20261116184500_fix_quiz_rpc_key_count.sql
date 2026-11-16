create or replace function private.submit_quiz_attempt(
  p_quiz_id uuid,
  p_submitted_answers jsonb,
  p_elapsed_seconds integer
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_user_id uuid := auth.uid();
  v_duration_limit integer;
  v_duration integer;
  v_attempt_id uuid;
  v_total integer;
  v_correct integer;
  v_wrong integer;
  v_blank integer;
  v_net numeric;
  v_results jsonb;
begin
  if v_user_id is null then
    raise exception 'Test sonucunu kaydetmek için giriş yapmalısın.';
  end if;
  if p_submitted_answers is null or jsonb_typeof(p_submitted_answers) <> 'object' then
    raise exception 'Gönderilen cevaplar geçersiz.';
  end if;
  if (select count(*) from jsonb_each(p_submitted_answers)) > 100 then
    raise exception 'Çok fazla cevap gönderildi.';
  end if;

  select q.duration_minutes * 60
    into v_duration_limit
  from public.quizzes q
  where q.id = p_quiz_id and q.published = true;
  if not found then
    raise exception 'Test bulunamadı veya yayında değil.';
  end if;

  if exists (
    select 1
    from jsonb_each(p_submitted_answers) e
    where e.key !~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
       or (
         e.value <> 'null'::jsonb
         and (
           jsonb_typeof(e.value) <> 'string'
           or (e.value #>> '{}') not in ('A','B','C','D','E')
         )
       )
       or not exists (
         select 1
         from public.quiz_questions qq
         join public.questions question on question.id = qq.question_id
         where qq.quiz_id = p_quiz_id
           and question.id::text = e.key
           and question.published = true
       )
  ) then
    raise exception 'Gönderilen cevaplardan biri geçersiz.';
  end if;

  select count(*)::integer,
         count(*) filter (where e.value #>> '{}' = question.correct_option::text)::integer,
         count(*) filter (
           where e.value is not null
             and e.value <> 'null'::jsonb
             and e.value #>> '{}' <> question.correct_option::text
         )::integer
    into v_total, v_correct, v_wrong
  from public.quiz_questions qq
  join public.questions question on question.id = qq.question_id and question.published = true
  left join jsonb_each(p_submitted_answers) e on e.key = question.id::text
  where qq.quiz_id = p_quiz_id;

  if coalesce(v_total, 0) = 0 then
    raise exception 'Bu testte henüz soru bulunmuyor.';
  end if;

  v_blank := v_total - v_correct - v_wrong;
  v_net := v_correct - (v_wrong::numeric / 4);
  v_duration := greatest(0, least(v_duration_limit, coalesce(p_elapsed_seconds, 0)));

  insert into public.attempts (
    user_id, quiz_id, started_at, finished_at, duration_seconds,
    correct_count, wrong_count, blank_count, net
  ) values (
    v_user_id, p_quiz_id, now() - make_interval(secs => v_duration), now(),
    v_duration, v_correct, v_wrong, v_blank, v_net
  ) returning id into v_attempt_id;

  insert into public.answers (attempt_id, question_id, selected_option, is_correct)
  select
    v_attempt_id,
    question.id,
    nullif(e.value #>> '{}', '')::character(1),
    coalesce(e.value #>> '{}' = question.correct_option::text, false)
  from public.quiz_questions qq
  join public.questions question on question.id = qq.question_id and question.published = true
  left join jsonb_each(p_submitted_answers) e on e.key = question.id::text
  where qq.quiz_id = p_quiz_id;

  select jsonb_object_agg(
    question.id::text,
    jsonb_build_object(
      'correctOption', question.correct_option,
      'selectedOption', nullif(e.value #>> '{}', ''),
      'correctText', to_jsonb(question) ->> ('option_' || lower(question.correct_option::text)),
      'selectedText', case
        when e.value is null or e.value = 'null'::jsonb then null
        else to_jsonb(question) ->> ('option_' || lower(e.value #>> '{}'))
      end,
      'explanation', question.explanation,
      'optionExplanations', coalesce(question.option_explanations, '{}'::jsonb)
    )
  )
  into v_results
  from public.quiz_questions qq
  join public.questions question on question.id = qq.question_id and question.published = true
  left join jsonb_each(p_submitted_answers) e on e.key = question.id::text
  where qq.quiz_id = p_quiz_id;

  return jsonb_build_object(
    'correct', v_correct,
    'wrong', v_wrong,
    'blank', v_blank,
    'net', v_net,
    'saved', true,
    'questionResults', coalesce(v_results, '{}'::jsonb)
  );
end;
$function$;

revoke all on function private.submit_quiz_attempt(uuid, jsonb, integer) from public, anon;
grant execute on function private.submit_quiz_attempt(uuid, jsonb, integer) to authenticated;
