-- Keep profile roles, test scores, answers and game scores authoritative on the server.
-- Authenticated users may update their public profile fields only.
revoke update on table public.profiles from authenticated;
grant update (display_name, avatar_url) on table public.profiles to authenticated;

-- A user must not be able to forge attempts or mark their own answers correct
-- through the public Supabase REST API. These writes go through checked RPCs.
drop policy if exists attempts_insert on public.attempts;
drop policy if exists attempts_update on public.attempts;
drop policy if exists answers_insert on public.answers;
drop policy if exists answers_update on public.answers;
revoke insert, update on table public.attempts, public.answers from authenticated;

drop policy if exists game_scores_insert_own on public.game_scores;
revoke insert on table public.game_scores from authenticated;

create or replace function public.submit_quiz_attempt(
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
  if p_submitted_answers is null
     or jsonb_typeof(p_submitted_answers) <> 'object'
     or jsonb_object_length(p_submitted_answers) > 100 then
    raise exception 'Gönderilen cevaplar geçersiz.';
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

revoke all on function public.submit_quiz_attempt(uuid, jsonb, integer) from public, anon;
grant execute on function public.submit_quiz_attempt(uuid, jsonb, integer) to authenticated;

create or replace function public.submit_author_work_game(p_answers jsonb)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_user_id uuid := auth.uid();
  v_item jsonb;
  v_author_name text;
  v_question_count integer;
  v_correct_count integer := 0;
  v_streak integer := 0;
  v_streak_bonus integer := 0;
  v_score integer := 0;
  v_best_score integer := 0;
  v_total_games integer := 0;
begin
  if v_user_id is null then
    raise exception 'Oyun puanını kaydetmek için giriş yapmalısın.';
  end if;
  if p_answers is null or jsonb_typeof(p_answers) <> 'array' then
    raise exception 'Oyun cevapları geçersiz.';
  end if;
  v_question_count := jsonb_array_length(p_answers);
  if v_question_count < 1 or v_question_count > 10 then
    raise exception 'Oyun cevapları geçersiz.';
  end if;
  if exists (
    select 1 from jsonb_array_elements(p_answers) e
    where jsonb_typeof(e.value) <> 'object'
       or coalesce(e.value ->> 'workId', '') !~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
       or char_length(coalesce(e.value ->> 'selectedAuthor', '')) > 160
       or coalesce(e.value ->> 'selectedAuthor', '') = ''
  ) then
    raise exception 'Oyun cevapları geçersiz.';
  end if;
  if (select count(distinct e.value ->> 'workId') from jsonb_array_elements(p_answers) e) <> v_question_count then
    raise exception 'Aynı eser birden fazla kez gönderilemez.';
  end if;

  for v_item in
    select e.value from jsonb_array_elements(p_answers) with ordinality as e(value, position)
    order by e.position
  loop
    select a.name into v_author_name
    from public.works w
    join public.authors a on a.id = w.author_id and a.published = true
    where w.id = (v_item ->> 'workId')::uuid and w.published = true;

    if not found then
      raise exception 'Sorulardan biri artık yayında değil. Yeni tur başlat.';
    end if;

    if v_item ->> 'selectedAuthor' = v_author_name then
      v_correct_count := v_correct_count + 1;
      v_streak := v_streak + 1;
      v_score := v_score + 10;
      if v_streak % 3 = 0 then
        v_score := v_score + 5;
        v_streak_bonus := v_streak_bonus + 5;
      end if;
    else
      v_streak := 0;
    end if;
  end loop;

  insert into public.game_scores (user_id, score, correct_count, question_count, streak_bonus)
  values (v_user_id, v_score, v_correct_count, v_question_count, v_streak_bonus);

  select coalesce(max(score), 0)::integer, count(*)::integer
    into v_best_score, v_total_games
  from public.game_scores
  where user_id = v_user_id;

  return jsonb_build_object(
    'saved', true,
    'score', v_score,
    'correctCount', v_correct_count,
    'streakBonus', v_streak_bonus,
    'bestScore', v_best_score,
    'totalGames', v_total_games
  );
end;
$function$;

revoke all on function public.submit_author_work_game(jsonb) from public, anon;
grant execute on function public.submit_author_work_game(jsonb) to authenticated;
