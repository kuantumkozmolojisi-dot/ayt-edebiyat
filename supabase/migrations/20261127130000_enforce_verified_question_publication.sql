-- Public question visibility and quiz scoring must share one publication gate.
-- Existing question rows and student attempts are preserved. Ineligible questions
-- remain stored for editorial review but are not exposed to students.

begin;

create or replace function private.enforce_question_publication_gate()
returns trigger
language plpgsql
set search_path = ''
as $function$
begin
  if new.published is true and (
    new.source_verified is distinct from true
    or new.needs_review is distinct from false
    or new.reviewed_at is null
    or nullif(btrim(new.source_title), '') is null
    or coalesce(new.source_url, '') !~* '^https://'
  ) then
    raise exception 'A question can be published only after its source is verified, editorial review is complete, a review timestamp exists, and an HTTPS source is recorded.'
      using errcode = '23514';
  end if;

  return new;
end;
$function$;

drop trigger if exists questions_publication_gate on public.questions;
create trigger questions_publication_gate
before insert or update of published, source_verified, needs_review, reviewed_at, source_title, source_url
on public.questions
for each row
execute function private.enforce_question_publication_gate();

drop policy if exists questions_select on public.questions;
create policy questions_select
on public.questions
for select
to anon, authenticated
using (
  (
    published is true
    and source_verified is true
    and needs_review is false
    and reviewed_at is not null
    and nullif(btrim(source_title), '') is not null
    and source_url ~* '^https://'
  )
  or (select private.is_admin())
);

drop policy if exists quiz_questions_select on public.quiz_questions;
create policy quiz_questions_select
on public.quiz_questions
for select
to anon, authenticated
using (
  (
    exists (
      select 1
      from public.quizzes q
      join public.questions question on question.id = quiz_questions.question_id
      where q.id = quiz_questions.quiz_id
        and q.published is true
        and question.published is true
        and question.source_verified is true
        and question.needs_review is false
        and question.reviewed_at is not null
        and nullif(btrim(question.source_title), '') is not null
        and question.source_url ~* '^https://'
    )
  )
  or (select private.is_admin())
);

create or replace function private.submit_quiz_attempt(
  p_quiz_id uuid,
  p_submitted_answers jsonb,
  p_elapsed_seconds integer
)
returns jsonb
language plpgsql
security definer
set search_path to ''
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
  v_submitted_count integer;
begin
  if v_user_id is null then
    raise exception 'Test sonucunu kaydetmek için giriş yapmalısın.';
  end if;

  if p_submitted_answers is null or jsonb_typeof(p_submitted_answers) <> 'object' then
    raise exception 'Gönderilen cevaplar geçersiz.';
  end if;

  v_submitted_count := (select count(*) from jsonb_each(p_submitted_answers));
  if v_submitted_count > 100 then
    raise exception 'Çok fazla cevap gönderildi.';
  end if;

  select q.duration_minutes * 60 into v_duration_limit
  from public.quizzes q
  where q.id = p_quiz_id and q.published is true;

  if not found then
    raise exception 'Test bulunamadı veya yayında değil.';
  end if;

  select count(*)::integer into v_total
  from public.quiz_questions qq
  join public.questions question on question.id = qq.question_id
    and question.published is true
    and question.source_verified is true
    and question.needs_review is false
    and question.reviewed_at is not null
    and nullif(btrim(question.source_title), '') is not null
    and question.source_url ~* '^https://'
  where qq.quiz_id = p_quiz_id;

  if coalesce(v_total, 0) = 0 then
    raise exception 'Bu testte henüz doğrulanmış ve incelemesi tamamlanmış soru bulunmuyor.';
  end if;

  if v_submitted_count <> v_total then
    raise exception 'Testteki tüm sorular için cevap veya boş yanıt gönderilmelidir.';
  end if;

  if exists (
    select 1
    from jsonb_each(p_submitted_answers) e
    where e.key !~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
      or (
        e.value <> 'null'::jsonb
        and (
          jsonb_typeof(e.value) <> 'string'
          or (e.value #>> '{}') not in ('A', 'B', 'C', 'D', 'E')
        )
      )
      or not exists (
        select 1
        from public.quiz_questions qq
        join public.questions question on question.id = qq.question_id
        where qq.quiz_id = p_quiz_id
          and question.id::text = e.key
          and question.published is true
          and question.source_verified is true
          and question.needs_review is false
          and question.reviewed_at is not null
          and nullif(btrim(question.source_title), '') is not null
          and question.source_url ~* '^https://'
      )
  ) then
    raise exception 'Gönderilen cevaplardan biri geçersiz veya yayıma uygun değil.';
  end if;

  select
    count(*)::integer,
    count(*) filter (where e.value #>> '{}' = question.correct_option::text)::integer,
    count(*) filter (
      where e.value is not null
        and e.value <> 'null'::jsonb
        and e.value #>> '{}' <> question.correct_option::text
    )::integer
  into v_total, v_correct, v_wrong
  from public.quiz_questions qq
  join public.questions question on question.id = qq.question_id
    and question.published is true
    and question.source_verified is true
    and question.needs_review is false
    and question.reviewed_at is not null
    and nullif(btrim(question.source_title), '') is not null
    and question.source_url ~* '^https://'
  left join jsonb_each(p_submitted_answers) e on e.key = question.id::text
  where qq.quiz_id = p_quiz_id;

  v_blank := v_total - v_correct - v_wrong;
  v_net := v_correct - (v_wrong::numeric / 4);
  v_duration := greatest(0, least(v_duration_limit, coalesce(p_elapsed_seconds, 0)));

  insert into public.attempts(
    user_id, quiz_id, started_at, finished_at, duration_seconds,
    correct_count, wrong_count, blank_count, net
  )
  values (
    v_user_id, p_quiz_id, now() - make_interval(secs => v_duration), now(),
    v_duration, v_correct, v_wrong, v_blank, v_net
  )
  returning id into v_attempt_id;

  insert into public.answers(attempt_id, question_id, selected_option, is_correct)
  select
    v_attempt_id,
    question.id,
    nullif(e.value #>> '{}', '')::character(1),
    coalesce(e.value #>> '{}' = question.correct_option::text, false)
  from public.quiz_questions qq
  join public.questions question on question.id = qq.question_id
    and question.published is true
    and question.source_verified is true
    and question.needs_review is false
    and question.reviewed_at is not null
    and nullif(btrim(question.source_title), '') is not null
    and question.source_url ~* '^https://'
  left join jsonb_each(p_submitted_answers) e on e.key = question.id::text
  where qq.quiz_id = p_quiz_id;

  select jsonb_object_agg(
    question.id::text,
    jsonb_build_object(
      'correctOption', question.correct_option,
      'selectedOption', nullif(e.value #>> '{}', ''),
      'correctText', to_jsonb(question)->>('option_' || lower(question.correct_option::text)),
      'selectedText',
        case
          when e.value is null or e.value = 'null'::jsonb then null
          else to_jsonb(question)->>('option_' || lower(e.value #>> '{}'))
        end,
      'explanation', question.explanation,
      'optionExplanations', coalesce(question.option_explanations, '{}'::jsonb)
    )
  )
  into v_results
  from public.quiz_questions qq
  join public.questions question on question.id = qq.question_id
    and question.published is true
    and question.source_verified is true
    and question.needs_review is false
    and question.reviewed_at is not null
    and nullif(btrim(question.source_title), '') is not null
    and question.source_url ~* '^https://'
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

commit;
