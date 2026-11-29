-- Preserve existing 1v1 rooms while adding new 3-player, subject-aware rooms.
-- Existing rooms remain max_players=2; newly created subject rooms use max_players=3.
ALTER TABLE private.duel_rooms
  ADD COLUMN IF NOT EXISTS subject text NOT NULL DEFAULT 'ayt_edebiyat',
  ADD COLUMN IF NOT EXISTS max_players smallint NOT NULL DEFAULT 2;

ALTER TABLE private.duel_rooms DROP CONSTRAINT IF EXISTS duel_rooms_subject_check;
ALTER TABLE private.duel_rooms
  ADD CONSTRAINT duel_rooms_subject_check CHECK (subject IN ('ayt_edebiyat', 'tyt_biyoloji'));

ALTER TABLE private.duel_rooms DROP CONSTRAINT IF EXISTS duel_rooms_max_players_check;
ALTER TABLE private.duel_rooms
  ADD CONSTRAINT duel_rooms_max_players_check CHECK (max_players IN (2, 3));

ALTER TABLE private.duel_players DROP CONSTRAINT IF EXISTS duel_players_slot_check;
ALTER TABLE private.duel_players
  ADD CONSTRAINT duel_players_slot_check CHECK (slot IN (1, 2, 3));

CREATE OR REPLACE FUNCTION private.create_subject_duel(
  p_subject text,
  p_mode text,
  p_period_id uuid,
  p_topic_id uuid,
  p_difficulty text,
  p_question_count integer,
  p_time_limit_seconds integer
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO ''
AS $function$
declare
  v_user_id uuid := auth.uid();
  v_period_id uuid := p_period_id;
  v_room_id uuid;
  v_code text;
  v_available integer;
  v_display_name text;
begin
  if v_user_id is null then raise exception 'Düello oluşturmak için giriş yapmalısın.'; end if;
  if p_subject is null or p_subject not in ('ayt_edebiyat', 'tyt_biyoloji') then
    raise exception 'Ders seçimi geçersiz.';
  end if;
  if p_mode is null or p_mode not in ('all','period','topic') then raise exception 'Düello konu türü geçersiz.'; end if;
  if p_difficulty is null or p_difficulty not in ('all','easy','medium','hard') then raise exception 'Zorluk seçimi geçersiz.'; end if;
  if p_question_count not in (5,10,15) then raise exception 'Soru sayısı 5, 10 veya 15 olmalıdır.'; end if;
  if p_time_limit_seconds not in (15,20,30) then raise exception 'Soru süresi geçersiz.'; end if;

  if p_subject = 'tyt_biyoloji' then
    if p_mode <> 'all' or p_period_id is not null or p_topic_id is not null then
      raise exception 'TYT Biyoloji için geçerli kapsam 1. ünite genel havuzudur.';
    end if;
    v_period_id := null;
  elsif p_mode = 'all' then
    v_period_id := null; p_topic_id := null;
  elsif p_mode = 'period' then
    if p_period_id is null or not exists (
      select 1 from public.periods p where p.id = p_period_id and p.published = true
    ) then raise exception 'Seçilen dönem bulunamadı.'; end if;
    p_topic_id := null;
  else
    if p_topic_id is null or not exists (
      select 1 from public.topics t join public.periods p on p.id = t.period_id
      where t.id = p_topic_id and t.published = true and p.published = true
    ) then raise exception 'Seçilen konu bulunamadı.'; end if;
    select period_id into v_period_id from public.topics where id = p_topic_id;
  end if;

  select count(*) into v_available
  from public.questions q
  where q.subject = p_subject
    and q.published = true and q.needs_review = false and q.source_verified = true
    and (p_difficulty = 'all' or q.difficulty::text = p_difficulty)
    and (v_period_id is null or q.period_id = v_period_id)
    and (p_topic_id is null or q.topic_id = p_topic_id);

  if v_available < p_question_count then
    raise exception 'Bu seçimde yalnızca % doğrulanmış soru var. Daha az soru veya farklı bir konu seç.', v_available;
  end if;

  select coalesce(nullif(left(btrim(pr.display_name), 40), ''), 'Oyuncu')
    into v_display_name from public.profiles pr where pr.id = v_user_id;
  v_display_name := coalesce(v_display_name, 'Oyuncu');

  loop
    v_code := substring(replace(upper(gen_random_uuid()::text), '-', '') from 1 for 8);
    exit when not exists (select 1 from private.duel_rooms where room_code = v_code);
  end loop;

  insert into private.duel_rooms (
    room_code, created_by, subject, max_players, question_mode, period_id, topic_id,
    difficulty, question_count, time_limit_seconds
  ) values (
    v_code, v_user_id, p_subject, 3, p_mode, v_period_id, p_topic_id,
    p_difficulty, p_question_count, p_time_limit_seconds
  )
  returning id into v_room_id;

  insert into private.duel_players(room_id, user_id, slot, display_name)
  values (v_room_id, v_user_id, 1, v_display_name);

  with chosen as (
    select q.id, q.correct_option::text as correct_option
    from public.questions q
    where q.subject = p_subject
      and q.published = true and q.needs_review = false and q.source_verified = true
      and (p_difficulty = 'all' or q.difficulty::text = p_difficulty)
      and (v_period_id is null or q.period_id = v_period_id)
      and (p_topic_id is null or q.topic_id = p_topic_id)
    order by random() limit p_question_count
  ),
  ordered as (
    select id, correct_option, row_number() over (order by random())::smallint as position
    from chosen
  )
  insert into private.duel_questions(room_id, position, question_id, correct_option)
  select v_room_id, position, id, correct_option from ordered;

  return jsonb_build_object(
    'roomId', v_room_id, 'code', v_code, 'status', 'waiting',
    'subject', p_subject, 'maxPlayers', 3, 'questionCount', p_question_count
  );
end;
$function$;

CREATE OR REPLACE FUNCTION public.create_subject_duel(
  p_subject text,
  p_mode text,
  p_period_id uuid,
  p_topic_id uuid,
  p_difficulty text,
  p_question_count integer,
  p_time_limit_seconds integer
)
RETURNS jsonb
LANGUAGE sql
SECURITY DEFINER
SET search_path TO ''
AS $function$
  select private.create_subject_duel(
    p_subject, p_mode, p_period_id, p_topic_id, p_difficulty, p_question_count, p_time_limit_seconds
  );
$function$;

REVOKE ALL ON FUNCTION private.create_subject_duel(text,text,uuid,uuid,text,integer,integer) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.create_subject_duel(text,text,uuid,uuid,text,integer,integer) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.create_subject_duel(text,text,uuid,uuid,text,integer,integer) TO authenticated;

CREATE OR REPLACE FUNCTION private.join_duel(p_code text)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO ''
AS $function$
declare
  v_user_id uuid := auth.uid();
  v_room private.duel_rooms%rowtype;
  v_count integer;
  v_display_name text;
begin
  if v_user_id is null then raise exception 'Düelloya katılmak için giriş yapmalısın.'; end if;

  select * into v_room
  from private.duel_rooms r
  where r.room_code = upper(btrim(p_code))
  for update;

  if not found then raise exception 'Bu davet koduyla eşleşen bir düello bulunamadı.'; end if;
  if v_room.status <> 'waiting' then
    if exists (select 1 from private.duel_players p where p.room_id = v_room.id and p.user_id = v_user_id) then
      return jsonb_build_object('roomId', v_room.id, 'code', v_room.room_code, 'status', v_room.status);
    end if;
    raise exception 'Bu düello artık katılıma açık değil.';
  end if;
  if v_room.expires_at <= now() then raise exception 'Düello davetinin süresi dolmuş.'; end if;

  if exists (
    select 1 from private.duel_players p
    where p.room_id = v_room.id and p.user_id = v_user_id
  ) then
    return jsonb_build_object('roomId', v_room.id, 'code', v_room.room_code, 'status', v_room.status);
  end if;

  select count(*) into v_count
  from private.duel_players p where p.room_id = v_room.id;

  if v_count >= v_room.max_players then
    raise exception 'Bu düello odası % oyuncu ile dolu.', v_room.max_players;
  end if;

  select coalesce(nullif(left(btrim(pr.display_name), 40), ''), 'Oyuncu')
    into v_display_name from public.profiles pr where pr.id = v_user_id;
  v_display_name := coalesce(v_display_name, 'Oyuncu');

  insert into private.duel_players(room_id, user_id, slot, display_name)
  values (v_room.id, v_user_id, (v_count + 1)::smallint, v_display_name);

  perform private.duel_broadcast(v_room.id);
  return jsonb_build_object(
    'roomId', v_room.id, 'code', v_room.room_code, 'status', v_room.status,
    'playerCount', v_count + 1, 'maxPlayers', v_room.max_players
  );
end;
$function$;

CREATE OR REPLACE FUNCTION private.set_duel_ready(p_code text)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO ''
AS $function$
declare
  v_user_id uuid := auth.uid();
  v_room private.duel_rooms%rowtype;
  v_player_count integer;
  v_ready_count integer;
  v_started boolean := false;
begin
  if v_user_id is null then raise exception 'Düelloya katılmak için giriş yapmalısın.'; end if;

  select * into v_room
  from private.duel_rooms r
  where r.room_code = upper(btrim(p_code))
  for update;

  if not found then raise exception 'Düello bulunamadı.'; end if;
  if not exists (select 1 from private.duel_players p where p.room_id = v_room.id and p.user_id = v_user_id) then
    raise exception 'Bu düellonun oyuncusu değilsin.';
  end if;
  if v_room.status = 'active' then return jsonb_build_object('started', true, 'status', 'active'); end if;
  if v_room.status <> 'waiting' then raise exception 'Bu düello başlatılamıyor.'; end if;

  update private.duel_players
  set is_ready = true, last_seen_at = clock_timestamp()
  where room_id = v_room.id and user_id = v_user_id;

  select count(*) into v_player_count from private.duel_players p where p.room_id = v_room.id;
  select count(*) into v_ready_count
  from private.duel_players p where p.room_id = v_room.id and p.is_ready = true;

  if v_player_count = v_room.max_players and v_ready_count = v_room.max_players then
    update private.duel_rooms
    set status = 'active', started_at = clock_timestamp(),
        current_question_started_at = clock_timestamp(), current_position = 1
    where id = v_room.id;
    v_started := true;
  end if;

  perform private.duel_broadcast(v_room.id);
  return jsonb_build_object(
    'started', v_started, 'status', case when v_started then 'active' else 'waiting' end,
    'playerCount', v_player_count, 'readyCount', v_ready_count, 'maxPlayers', v_room.max_players
  );
end;
$function$;

CREATE OR REPLACE FUNCTION private.duel_resolve_question(p_room_id uuid)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO ''
AS $function$
declare
  v_room private.duel_rooms%rowtype;
  v_answer_count integer;
  v_resolved boolean := false;
begin
  select * into v_room
  from private.duel_rooms
  where id = p_room_id
  for update;

  if not found or v_room.status <> 'active' or v_room.current_question_started_at is null then
    return false;
  end if;

  if clock_timestamp() >= v_room.current_question_started_at
      + make_interval(secs => v_room.time_limit_seconds) then
    insert into private.duel_answers (
      room_id, user_id, position, selected_option, is_correct,
      points_awarded, time_taken_ms, answered_at
    )
    select
      p_room_id, p.user_id, v_room.current_position, null, false,
      0, v_room.time_limit_seconds * 1000, clock_timestamp()
    from private.duel_players p
    where p.room_id = p_room_id
      and not exists (
        select 1 from private.duel_answers a
        where a.room_id = p_room_id and a.user_id = p.user_id and a.position = v_room.current_position
      )
    on conflict do nothing;
  end if;

  select count(*) into v_answer_count
  from private.duel_answers a
  where a.room_id = p_room_id and a.position = v_room.current_position;

  if v_answer_count < v_room.max_players then return false; end if;

  update private.duel_questions
  set resolved_at = clock_timestamp()
  where room_id = p_room_id and position = v_room.current_position and resolved_at is null;

  if not found then return false; end if;

  update private.duel_players p
  set score = p.score + coalesce(a.points_awarded, 0),
      correct_count = p.correct_count + case when coalesce(a.is_correct, false) then 1 else 0 end,
      total_time_ms = p.total_time_ms + coalesce(a.time_taken_ms, 0)
  from private.duel_answers a
  where a.room_id = p_room_id and a.position = v_room.current_position
    and p.room_id = a.room_id and p.user_id = a.user_id;

  perform private.duel_broadcast(p_room_id);
  return true;
end;
$function$;

CREATE OR REPLACE FUNCTION private.advance_duel(p_code text, p_position integer)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO ''
AS $function$
declare
  v_user_id uuid := auth.uid();
  v_room private.duel_rooms%rowtype;
  v_round private.duel_questions%rowtype;
  v_ready_count integer;
  v_finished boolean := false;
  v_winner uuid;
  v_top_score integer;
  v_top_time bigint;
  v_tied integer;
begin
  if v_user_id is null then raise exception 'Düelloya devam etmek için giriş yapmalısın.'; end if;

  select * into v_room from private.duel_rooms r
  where r.room_code = upper(btrim(p_code)) for update;

  if not found or v_room.status <> 'active' then
    return jsonb_build_object('advanced', false, 'status', coalesce(v_room.status, 'missing'));
  end if;
  if not exists (select 1 from private.duel_players p where p.room_id = v_room.id and p.user_id = v_user_id) then
    raise exception 'Bu düellonun oyuncusu değilsin.';
  end if;
  if v_room.current_position <> p_position then
    return jsonb_build_object('advanced', false, 'status', 'changed');
  end if;

  perform private.duel_resolve_question(v_room.id);
  select * into v_round from private.duel_questions dq
  where dq.room_id = v_room.id and dq.position = v_room.current_position;
  if v_round.resolved_at is null then
    raise exception 'Diğer oyuncular yanıtlamadan veya süre dolmadan devam edemezsin.';
  end if;

  update private.duel_players set ready_next = true, last_seen_at = clock_timestamp()
  where room_id = v_room.id and user_id = v_user_id;

  select count(*) into v_ready_count
  from private.duel_players p where p.room_id = v_room.id and p.ready_next = true;

  if v_ready_count < v_room.max_players and clock_timestamp() < v_round.resolved_at + interval '8 seconds' then
    perform private.duel_broadcast(v_room.id);
    return jsonb_build_object('advanced', false, 'readyCount', v_ready_count, 'maxPlayers', v_room.max_players);
  end if;

  if v_room.current_position >= v_room.question_count then
    select max(p.score) into v_top_score from private.duel_players p where p.room_id = v_room.id;
    select min(p.total_time_ms) into v_top_time
    from private.duel_players p where p.room_id = v_room.id and p.score = v_top_score;
    select count(*) into v_tied
    from private.duel_players p where p.room_id = v_room.id
      and p.score = v_top_score and p.total_time_ms = v_top_time;

    if v_tied = 1 then
      select p.user_id into v_winner
      from private.duel_players p where p.room_id = v_room.id
        and p.score = v_top_score and p.total_time_ms = v_top_time limit 1;
    else
      v_winner := null;
    end if;

    update private.duel_rooms
    set status = 'completed', completed_at = clock_timestamp(),
        winner_user_id = v_winner, completion_reason = 'normal'
    where id = v_room.id;
    update private.duel_players set completed_at = clock_timestamp() where room_id = v_room.id;
    v_finished := true;
  else
    update private.duel_rooms
    set current_position = current_position + 1, current_question_started_at = clock_timestamp()
    where id = v_room.id;
    update private.duel_players set ready_next = false where room_id = v_room.id;
  end if;

  perform private.duel_broadcast(v_room.id);
  return jsonb_build_object('advanced', true, 'finished', v_finished);
end;
$function$;

CREATE OR REPLACE FUNCTION private.forfeit_duel(p_code text)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO ''
AS $function$
declare
  v_user_id uuid := auth.uid();
  v_room private.duel_rooms%rowtype;
  v_remaining_count integer;
  v_top_score integer;
  v_top_time bigint;
  v_tied integer;
  v_winner uuid;
begin
  if v_user_id is null then raise exception 'Oturum bulunamadı.'; end if;

  select * into v_room from private.duel_rooms r
  where r.room_code = upper(btrim(p_code)) for update;

  if not found or v_room.status not in ('waiting','active') then
    raise exception 'Bu düello artık bitirilemez.';
  end if;
  if not exists (select 1 from private.duel_players p where p.room_id = v_room.id and p.user_id = v_user_id) then
    raise exception 'Bu düellonun oyuncusu değilsin.';
  end if;

  select count(*) into v_remaining_count
  from private.duel_players p where p.room_id = v_room.id and p.user_id <> v_user_id;

  if v_room.status = 'waiting' or v_remaining_count = 0 then
    update private.duel_rooms
    set status = 'cancelled', completed_at = clock_timestamp(), winner_user_id = null
    where id = v_room.id;
  else
    select max(p.score) into v_top_score
    from private.duel_players p where p.room_id = v_room.id and p.user_id <> v_user_id;
    select min(p.total_time_ms) into v_top_time
    from private.duel_players p
    where p.room_id = v_room.id and p.user_id <> v_user_id and p.score = v_top_score;
    select count(*) into v_tied
    from private.duel_players p
    where p.room_id = v_room.id and p.user_id <> v_user_id
      and p.score = v_top_score and p.total_time_ms = v_top_time;

    if v_tied = 1 then
      select p.user_id into v_winner
      from private.duel_players p
      where p.room_id = v_room.id and p.user_id <> v_user_id
        and p.score = v_top_score and p.total_time_ms = v_top_time limit 1;
    end if;

    update private.duel_rooms
    set status = 'completed', completed_at = clock_timestamp(),
        winner_user_id = v_winner, completion_reason = 'forfeit'
    where id = v_room.id;
  end if;

  update private.duel_players set completed_at = clock_timestamp() where room_id = v_room.id;
  perform private.duel_broadcast(v_room.id);
  return jsonb_build_object('ok', true, 'winnerUserId', v_winner);
end;
$function$;

CREATE OR REPLACE FUNCTION private.get_duel_state(p_code text)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO ''
AS $function$
declare
  v_user_id uuid := auth.uid();
  v_room private.duel_rooms%rowtype;
  v_question private.duel_questions%rowtype;
  v_question_json jsonb := null;
  v_players_json jsonb;
  v_winner_slot integer;
begin
  if v_user_id is null then raise exception 'Düelloyu görüntülemek için giriş yapmalısın.'; end if;

  select * into v_room from private.duel_rooms r
  where r.room_code = upper(btrim(p_code));

  if not found then raise exception 'Düello bulunamadı.'; end if;
  if not exists (
    select 1 from private.duel_players p where p.room_id = v_room.id and p.user_id = v_user_id
  ) then raise exception 'Bu düelloyu görüntüleme yetkin yok.'; end if;

  if v_room.status = 'active' then
    perform private.duel_resolve_question(v_room.id);
    select * into v_room from private.duel_rooms r where r.id = v_room.id;
  end if;

  select coalesce(jsonb_agg(jsonb_build_object(
    'slot', p.slot, 'displayName', p.display_name, 'score', p.score,
    'correctCount', p.correct_count, 'isReady', p.is_ready, 'readyNext', p.ready_next,
    'lastSeenAt', p.last_seen_at, 'isMe', p.user_id = v_user_id
  ) order by p.slot), '[]'::jsonb)
  into v_players_json
  from private.duel_players p where p.room_id = v_room.id;

  if v_room.status in ('active','completed') then
    select * into v_question from private.duel_questions dq
    where dq.room_id = v_room.id and dq.position = v_room.current_position;

    if found then
      select jsonb_build_object(
        'position', v_question.position, 'body', q.body,
        'optionA', q.option_a, 'optionB', q.option_b, 'optionC', q.option_c,
        'optionD', q.option_d, 'optionE', q.option_e,
        'topic', t.title, 'period', p.name,
        'deadlineAt', v_room.current_question_started_at + make_interval(secs => v_room.time_limit_seconds),
        'yourAnswer', (select a.selected_option::text from private.duel_answers a
          where a.room_id = v_room.id and a.user_id = v_user_id and a.position = v_question.position),
        'opponentAnswered', exists (
          select 1 from private.duel_answers a
          join private.duel_players dp on dp.room_id = a.room_id and dp.user_id = a.user_id
          where a.room_id = v_room.id and a.position = v_question.position and dp.user_id <> v_user_id
        ),
        'opponentAnsweredCount', (select count(*) from private.duel_answers a
          where a.room_id = v_room.id and a.position = v_question.position and a.user_id <> v_user_id),
        'opponentsTotal', greatest((select count(*) from private.duel_players dp
          where dp.room_id = v_room.id) - 1, 0),
        'isResolved', v_question.resolved_at is not null,
        'resolvedAt', v_question.resolved_at,
        'correctOption', case when v_question.resolved_at is not null then v_question.correct_option::text else null end,
        'explanation', case when v_question.resolved_at is not null then q.explanation else null end,
        'answers', case when v_question.resolved_at is not null then (
          select coalesce(jsonb_agg(jsonb_build_object(
            'slot', dp.slot, 'displayName', dp.display_name,
            'selectedOption', a.selected_option::text, 'isCorrect', a.is_correct,
            'points', a.points_awarded, 'timeTakenMs', a.time_taken_ms
          ) order by dp.slot), '[]'::jsonb)
          from private.duel_answers a
          join private.duel_players dp on dp.room_id = a.room_id and dp.user_id = a.user_id
          where a.room_id = v_room.id and a.position = v_question.position
        ) else null end
      )
      into v_question_json
      from public.questions q
      left join public.topics t on t.id = q.topic_id
      left join public.periods p on p.id = q.period_id
      where q.id = v_question.question_id;
    end if;
  end if;

  select p.slot into v_winner_slot
  from private.duel_players p where p.room_id = v_room.id and p.user_id = v_room.winner_user_id;

  return jsonb_build_object(
    'room', jsonb_build_object(
      'id', v_room.id, 'code', v_room.room_code, 'status', v_room.status,
      'subject', v_room.subject, 'maxPlayers', v_room.max_players,
      'mode', v_room.question_mode, 'difficulty', v_room.difficulty,
      'questionCount', v_room.question_count, 'timeLimitSeconds', v_room.time_limit_seconds,
      'currentPosition', v_room.current_position, 'currentQuestionStartedAt', v_room.current_question_started_at,
      'startedAt', v_room.started_at, 'completedAt', v_room.completed_at,
      'completionReason', v_room.completion_reason, 'winnerSlot', v_winner_slot,
      'shareEnabled', v_room.share_enabled
    ),
    'players', v_players_json, 'question', v_question_json
  );
end;
$function$;

CREATE OR REPLACE FUNCTION private.get_my_duel_history(p_limit integer DEFAULT 10)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO ''
AS $function$
declare
  v_user_id uuid := auth.uid();
  v_history jsonb;
begin
  if v_user_id is null then raise exception 'Düello geçmişini görmek için giriş yapmalısın.'; end if;

  select coalesce(jsonb_agg(x.item order by x.sort_at desc), '[]'::jsonb)
  into v_history
  from (
    select
      coalesce(r.completed_at, r.created_at) as sort_at,
      jsonb_build_object(
        'code', r.room_code, 'status', r.status, 'mode', r.question_mode,
        'subject', r.subject, 'maxPlayers', r.max_players,
        'difficulty', r.difficulty, 'questionCount', r.question_count,
        'createdAt', r.created_at, 'completedAt', r.completed_at,
        'completionReason', r.completion_reason, 'mySlot', mine.slot,
        'myScore', mine.score, 'myCorrect', mine.correct_count,
        'opponentNames', coalesce((
          select jsonb_agg(dp.display_name order by dp.slot)
          from private.duel_players dp where dp.room_id = r.id and dp.user_id <> v_user_id
        ), '[]'::jsonb),
        'opponents', coalesce((
          select jsonb_agg(jsonb_build_object(
            'displayName', dp.display_name, 'score', dp.score, 'correctCount', dp.correct_count
          ) order by dp.slot)
          from private.duel_players dp where dp.room_id = r.id and dp.user_id <> v_user_id
        ), '[]'::jsonb),
        'opponentName', (
          select string_agg(dp.display_name, ' · ' order by dp.slot)
          from private.duel_players dp where dp.room_id = r.id and dp.user_id <> v_user_id
        ),
        'opponentScore', (
          select case when count(*) = 1 then max(dp.score) else null end
          from private.duel_players dp where dp.room_id = r.id and dp.user_id <> v_user_id
        ),
        'opponentCorrect', (
          select case when count(*) = 1 then max(dp.correct_count) else null end
          from private.duel_players dp where dp.room_id = r.id and dp.user_id <> v_user_id
        ),
        'winnerSlot', winner.slot, 'isWinner', r.winner_user_id = v_user_id,
        'shareToken', case when r.share_enabled then r.share_token else null end
      ) as item
    from private.duel_rooms r
    join private.duel_players mine on mine.room_id = r.id and mine.user_id = v_user_id
    left join private.duel_players winner on winner.room_id = r.id and winner.user_id = r.winner_user_id
    order by coalesce(r.completed_at, r.created_at) desc
    limit greatest(1, least(coalesce(p_limit, 10), 20))
  ) x;

  return v_history;
end;
$function$;

-- The subject column is safe to add to existing data: prior questions/quizzes remain AYT Edebiyat by default.
ALTER TABLE public.questions
  ADD COLUMN IF NOT EXISTS subject text NOT NULL DEFAULT 'ayt_edebiyat';
ALTER TABLE public.quizzes
  ADD COLUMN IF NOT EXISTS subject text NOT NULL DEFAULT 'ayt_edebiyat';

-- Add 20 source-checked questions to the five existing Unit 1 TYT Biology tests.
INSERT INTO public.questions (
  id, subject, body, option_a, option_b, option_c, option_d, option_e,
  correct_option, explanation, option_explanations, difficulty, question_type,
  learning_objective, source_title, source_url, source_verified, reviewed_at, needs_review, published
)
VALUES
('b1b00000-0000-4000-8000-000000000031'::uuid, 'tyt_biyoloji', 'İncelenen bir hücrenin prokaryot olduğunu doğrudan gösteren özellik aşağıdakilerden hangisidir?', 'Zarla çevrili çekirdeğinin ve zarlı organellerinin bulunmaması.', 'DNA''sının yalnızca hücre zarının dışında bulunması.', 'Sitoplazma ve ribozom içermemesi.', 'Mutlaka çok hücreli bir canlıya ait olması.', 'Mitokondri ve kloroplast bulundurması.', 'A', 'Prokaryot hücrelerde zarla çevrili çekirdek ve zarlı organeller bulunmaz. Bakteriler bu hücre tipine örnektir.', '{"A":"Doğru: Prokaryot hücrelerin ayırt edici özelliği zarla çevrili çekirdek ve zarlı organeller taşımamalarıdır.","B":"Yanlış. Prokaryotlarda DNA hücre içinde, sitoplazmadaki nükleoit bölgede bulunur; hücre dışına yerleşmez.","C":"Yanlış. Prokaryot hücrelerde sitoplazma ve ribozom bulunur.","D":"Yanlış. Prokaryot canlılar tek hücrelidir; çok hücrelilik prokaryotların özelliği değildir.","E":"Yanlış. Mitokondri ve kloroplast zarlı organellerdir ve prokaryot hücrelerde bulunmaz."}'::jsonb, 'easy', 'kavram', 'Prokaryot ve ökaryot hücrelerin temel yapısal farklarını ayırt eder.', 'MEB OGM Materyal – Biyoloji 9, Yaşam Bilimi Biyoloji', 'https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/biyoloji/9/unite1/files/basic-html/page7.html', true, now(), false, true),
('b1b00000-0000-4000-8000-000000000032'::uuid, 'tyt_biyoloji', 'Bir bitkinin sonbaharda yapraklarını dökmesi, canlıların ortak özelliklerinden hangisine örnektir?', 'Fotosentez', 'Üreme', 'Boşaltım', 'Beslenme', 'Hücresel solunum', 'C', 'Bitkilerde yaprak dökümü, metabolik faaliyetler sonucunda oluşan bazı atık maddelerin vücuttan uzaklaştırılmasına katkı sağlar ve boşaltıma örnek verilir.', '{"A":"Yanlış. Fotosentez, ışık enerjisi kullanılarak organik besin sentezlenmesidir.","B":"Yanlış. Yaprak dökümü yeni birey oluşmasını sağlamaz.","C":"Doğru: Yaprak dökümü bitkilerde görülen boşaltım yollarından biridir.","D":"Yanlış. Beslenme, canlıların madde ve enerji ihtiyacını karşılamasıdır.","E":"Yanlış. Hücresel solunum ATP üretimiyle ilgilidir; yaprak dökümü değildir."}'::jsonb, 'easy', 'bilgi', 'Canlılarda boşaltım olayının farklı biçimlerde gerçekleştiğini örneklerle açıklar.', 'MEB OGM Materyal – Biyoloji 9, Yaşam Bilimi Biyoloji', 'https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/biyoloji/9/unite1/files/basic-html/page8.html', true, now(), false, true),
('b1b00000-0000-4000-8000-000000000033'::uuid, 'tyt_biyoloji', 'Sinekkapan bitkisinin üzerine böcek konduğunda yapraklarını kapatması, aşağıdaki canlılık özelliklerinden hangisini gösterir?', 'Kalıtsal uyum', 'Homeostazi', 'Metabolizma', 'Üreme', 'Uyarılara tepki', 'E', 'Böceğin bitkiye temas etmesi bir uyarandır. Yaprakların kapanması bu uyarana verilen tepkidir.', '{"A":"Yanlış. Adaptasyon, nesiller boyunca aktarılan kalıtsal özellikleri ifade eder; yaprağın kapanması anlık bir tepkidir.","B":"Yanlış. Homeostazi iç ortamın dengede tutulmasıdır.","C":"Yanlış. Metabolizma yapım ve yıkım tepkimelerinin tümüdür.","D":"Yanlış. Üreme yeni bireylerin oluşmasıdır.","E":"Doğru: Sinekkapanın temas sonrası yapraklarını kapatması uyarana tepki örneğidir."}'::jsonb, 'easy', 'kavram', 'Canlıların iç ve dış çevreden gelen uyaranlara tepki verdiğini açıklar.', 'MEB OGM Materyal – Biyoloji 9, Yaşam Bilimi Biyoloji', 'https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/biyoloji/9/unite1/files/basic-html/page9.html', true, now(), false, true),
('b1b00000-0000-4000-8000-000000000034'::uuid, 'tyt_biyoloji', 'Kutup ayılarının beyaz kürk renginin yaşadıkları ortamda fark edilmelerini zorlaştırarak hayatta kalma şanslarını artırması, hangi kavramla açıklanır?', 'Bireyin yaşamı boyunca kazandığı geçici değişim', 'Adaptasyon', 'Homeostazi', 'Boşaltım', 'Hücresel solunum', 'B', 'Adaptasyon, bir organizmanın yaşadığı çevrede hayatta kalma ve üreme şansını artıran kalıtsal özelliklerdir. Kutup ayısının beyaz kürkü buna örnektir.', '{"A":"Yanlış. Bireyin yaşamı sırasında kazandığı geçici değişimler kalıtsal adaptasyon olarak değerlendirilmez.","B":"Doğru: Beyaz kürk, kutup ortamında kamuflaj sağlayarak hayatta kalma şansını artıran kalıtsal bir özelliktir.","C":"Yanlış. Homeostazi iç ortamın dengede tutulmasıdır.","D":"Yanlış. Boşaltım metabolik atıkların uzaklaştırılmasıdır.","E":"Yanlış. Hücresel solunum enerji elde edilmesini sağlar."}'::jsonb, 'medium', 'cikarim', 'Adaptasyonun kalıtsal olduğunu ve yaşama-üreme başarısını artırabildiğini yorumlar.', 'MEB OGM Materyal – Biyoloji 9, Yaşam Bilimi Biyoloji', 'https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/biyoloji/9/unite1/files/basic-html/page10.html', true, now(), false, true),
('b1b00000-0000-4000-8000-000000000035'::uuid, 'tyt_biyoloji', 'Suyun iyi bir çözücü olması sayesinde biyolojik sistemlerdeki tepkimelerin çoğu hangi ortamda gerçekleşir?', 'Yağ tabakalarında', 'Protein liflerinin içinde', 'Kristal yapılı mineral depolarında', 'Hücre içindeki sulu çözeltilerde', 'Çekirdek zarının üzerinde', 'D', 'Su iyi bir çözücü olduğundan biyolojik sistemlerdeki tepkimelerin çoğu hücre içindeki sulu çözeltilerde gerçekleşir.', '{"A":"Yanlış. Yağ tabakaları suyun çözdüğü biyolojik tepkime ortamını oluşturmaz.","B":"Yanlış. Protein lifleri hücredeki tepkimelerin genel çözücü ortamı değildir.","C":"Yanlış. Mineral depoları biyokimyasal tepkimelerin çoğunun gerçekleştiği ortam değildir.","D":"Doğru: Su iyi bir çözücü olduğundan biyolojik tepkimelerin çoğu hücre içindeki sulu çözeltilerde gerçekleşir.","E":"Yanlış. Çekirdek zarı hücre içindeki tepkimeler için genel çözücü ortam değildir."}'::jsonb, 'medium', 'kavram', 'Suyun iyi çözücü olmasıyla biyokimyasal tepkimelerin gerçekleştiği ortamı ilişkilendirir.', 'MEB OGM Materyal – Biyoloji 9, Yaşam Bilimi Biyoloji', 'https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/biyoloji/9/unite1/files/basic-html/page17.html', true, now(), false, true),
('b1b00000-0000-4000-8000-000000000036'::uuid, 'tyt_biyoloji', 'Uzun süreli açlıkta yağların oksijenli solunumla parçalanması sonucunda enerji üretiminin yanı sıra bol miktarda hangi madde oluşabilir?', 'Metabolik su', 'Nişasta', 'Glikojen', 'Üre dışındaki tüm atıklar', 'Klorofil', 'A', 'Besin molekülleri oksijenli solunumla parçalanırken su oluşur. Özellikle yağların yıkımı bol miktarda metabolik su meydana getirebilir.', '{"A":"Doğru: Yağların oksijenli solunumla yıkılması sonucunda metabolik su oluşur.","B":"Yanlış. Nişasta bitkilerde depo edilen bir polisakkarittir; yağların solunum ürünü değildir.","C":"Yanlış. Glikojen depo polisakkarittir; solunumun doğrudan ürünü değildir.","D":"Yanlış. Soruda yağların yıkımına bağlı olarak oluşabilen madde sorulmaktadır; temel örnek metabolik sudur.","E":"Yanlış. Klorofil fotosentez pigmentidir; yağların solunumla parçalanmasıyla oluşmaz."}'::jsonb, 'medium', 'cikarim', 'Besinlerin oksijenli solunumuyla metabolik su oluşabileceğini açıklar.', 'MEB OGM Materyal – Biyoloji 9, Yaşam Bilimi Biyoloji', 'https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/biyoloji/9/unite1/files/basic-html/page18.html', true, now(), false, true),
('b1b00000-0000-4000-8000-000000000037'::uuid, 'tyt_biyoloji', 'Bitki hücrelerinde klorofil molekülünün yapısına katılan ve bazı enzimlerin yardımcı kısmı olarak görev yapabilen mineral aşağıdakilerden hangisidir?', 'Sodyum', 'İyot', 'Magnezyum', 'Demir', 'Kalsiyum', 'C', 'Magnezyum bitkilerde klorofilin yapısına katılır; ayrıca birçok enzimin kofaktörü olarak görev yapabilir.', '{"A":"Yanlış. Sodyum ve klor özellikle vücut sıvılarının ozmotik dengesinde rol oynar.","B":"Yanlış. İyot bazı hormonların yapısı için gereklidir; klorofilin merkez atomu değildir.","C":"Doğru: Magnezyum klorofilin yapısına katılır ve enzim kofaktörü olabilir.","D":"Yanlış. Demir hemoglobin gibi moleküllerde görev alır; klorofilin merkez atomu magnezyumdur.","E":"Yanlış. Kalsiyum kemik ve diş yapısında ve hücresel süreçlerde görev alır; klorofilin merkezinde bulunmaz."}'::jsonb, 'easy', 'bilgi', 'Magnezyumun canlılardaki yapısal ve düzenleyici rollerini örnekler.', 'MEB OGM Materyal – Biyoloji 9, Yaşam Bilimi Biyoloji', 'https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/biyoloji/9/unite1/files/basic-html/page21.html', true, now(), false, true),
('b1b00000-0000-4000-8000-000000000038'::uuid, 'tyt_biyoloji', 'Fosfor mineralinin canlılardaki görevleri birlikte düşünüldüğünde aşağıdakilerden hangisinde fosfor bulunması beklenir?', 'Yalnızca trigliseritlerin yağ asidi zincirlerinde', 'Hemoglobin molekülünün hem grubunda', 'Klorofilin merkez atomunda', 'Sadece hücre dışı sıvıda', 'ATP, nükleik asitler ve hücre zarının yapısında', 'E', 'Fosfor; nükleik asitlerin, ATP''nin ve hücre zarındaki fosfolipitlerin yapısına katılır. Kemik ve diş oluşumunda da görev alır.', '{"A":"Yanlış. Trigliseritler gliserol ve yağ asitlerinden oluşur; fosfor trigliseritin temel bileşeni değildir.","B":"Yanlış. Hemoglobin hem grubunda demir bulunur.","C":"Yanlış. Klorofilin merkezinde magnezyum bulunur.","D":"Yanlış. Fosfor yalnızca hücre dışı sıvıda bulunmaz; hücre içi moleküllerin de yapısına katılır.","E":"Doğru: Fosfor, ATP ve nükleik asitlerin yanı sıra hücre zarındaki fosfolipitlerde bulunur."}'::jsonb, 'hard', 'karsilastirma', 'Fosforun ATP, nükleik asitler ve hücre zarı yapısındaki görevlerini ilişkilendirir.', 'MEB OGM Materyal – Biyoloji 9, Yaşam Bilimi Biyoloji', 'https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/biyoloji/9/unite1/files/basic-html/page21.html', true, now(), false, true),
('b1b00000-0000-4000-8000-000000000039'::uuid, 'tyt_biyoloji', 'Çay şekeri olarak bilinen sükrozun oluşumu sırasında hangi iki monosakkarit birleşir?', 'Glikoz ve galaktoz', 'Glikoz ve fruktoz', 'Fruktoz ve galaktoz', 'İki riboz', 'Glikoz ve deoksiriboz', 'B', 'Sükroz (sakkaroz), glikoz ve fruktozun dehidrasyon tepkimesiyle birleşmesi sonucunda oluşur.', '{"A":"Yanlış. Glikoz ve galaktoz birleşerek laktozu oluşturur.","B":"Doğru: Sükrozun monomerleri glikoz ve fruktozdur.","C":"Yanlış. Bu ikili sükrozun yapısındaki monomer çifti değildir.","D":"Yanlış. Riboz nükleik asitlerle ilişkili pentoz şekerdir; sükrozun bileşeni değildir.","E":"Yanlış. Deoksiriboz ve glikoz sükrozun monomerleri değildir."}'::jsonb, 'easy', 'bilgi', 'Başlıca disakkaritlerin hangi monosakkaritlerden oluştuğunu ayırt eder.', 'MEB OGM Materyal – Biyoloji 9, Yaşam Bilimi Biyoloji', 'https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/biyoloji/9/unite1/files/basic-html/page26.html', true, now(), false, true),
('b1b00000-0000-4000-8000-000000000040'::uuid, 'tyt_biyoloji', 'İnsanda besinlerle alınan glikozun fazlası, özellikle hangi organ ve dokularda glikojen olarak depolanır?', 'Akciğer ve böbreklerde', 'Kemik ve kıkırdakta', 'Deride ve saç köklerinde', 'Kaslarda ve karaciğerde', 'Mide ve bağırsak boşluğunda', 'D', 'İnsanlarda glikozun fazlası kaslarda ve karaciğerde glikojen olarak depolanır; ihtiyaç duyulduğunda glikojen hidroliz edilir.', '{"A":"Yanlış. Akciğer ve böbrekler glikojenin başlıca depo alanları değildir.","B":"Yanlış. Kemik ve kıkırdak glikojenin temel depolanma yerleri değildir.","C":"Yanlış. Deri ve saç kökleri glikojenin başlıca depo alanları değildir.","D":"Doğru: Kaslar ve karaciğer insanlarda glikojen depolarının bulunduğu temel yerlerdir.","E":"Yanlış. Mide ve bağırsak boşluğu sindirim kanalı lümenidir; glikojen burada depolanmaz."}'::jsonb, 'easy', 'bilgi', 'İnsanda glikojenin depo edildiği başlıca dokuları açıklar.', 'MEB OGM Materyal – Biyoloji 9, Yaşam Bilimi Biyoloji', 'https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/biyoloji/9/unite1/files/basic-html/page27.html', true, now(), false, true),
('b1b00000-0000-4000-8000-000000000041'::uuid, 'tyt_biyoloji', 'Bir trigliseritte bulunan yağ asitlerinin karbon atomları arasında çift bağlar bulunuyorsa bu yağ asitleri nasıl adlandırılır ve yağın oda sıcaklığındaki hâli genellikle nasıldır?', 'Doymamış; genellikle sıvı', 'Doymuş; genellikle gaz', 'Doymuş; genellikle sıvı', 'Trans yağ; mutlaka katı', 'Doymamış; mutlaka katı', 'A', 'Doymamış yağ asitlerinde karbonlar arasında çift bağ bulunur. Bu yağları içeren bitkisel yağların çoğu oda sıcaklığında sıvıdır.', '{"A":"Doğru: Çift bağ içeren yağ asitleri doymamıştır; doymamış yağlar genellikle oda sıcaklığında sıvıdır.","B":"Yanlış. Çift bağ bulunması doymuş değil doymamış yağ asidini gösterir; yağlar gaz hâlinde olmaz.","C":"Yanlış. Doymuş yağ asitlerinde karbonlar arasında yalnızca tek bağ bulunur.","D":"Yanlış. Çift bağ tek başına trans yağ sınıflandırması yapmaz; trans yağlar mutlaka katı olmak zorunda değildir.","E":"Yanlış. Doymamış yağların genel özelliği oda sıcaklığında sıvı olmalarıdır; mutlaka katı değildir."}'::jsonb, 'medium', 'karsilastirma', 'Doymuş ve doymamış yağ asitlerini bağ yapısı ve fiziksel hâlleriyle karşılaştırır.', 'MEB OGM Materyal – Biyoloji 9, Yaşam Bilimi Biyoloji', 'https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/biyoloji/9/unite1/files/basic-html/page31.html', true, now(), false, true),
('b1b00000-0000-4000-8000-000000000042'::uuid, 'tyt_biyoloji', 'Çok sayıda amino asidin birbirine bağlanarak polipeptit oluşturması sırasında hangi olay gerçekleşir?', 'Hidrolizle su tüketilir ve glikoz açığa çıkar.', 'Fosfat bağları kurulur ve oksijen açığa çıkar.', 'Dehidrasyon gerçekleşir ve su açığa çıkar.', 'Amino asitler yağ asitlerine dönüşür.', 'Nükleotitler peptit bağlarıyla birleşir.', 'C', 'Amino asitler dehidrasyon tepkimesiyle birbirine bağlanırken su açığa çıkar; çok sayıda amino asitten polipeptit oluşur.', '{"A":"Yanlış. Hidroliz bağların su kullanılarak kırılmasıdır; polipeptit sentezi dehidrasyonla gerçekleşir.","B":"Yanlış. Polipeptit oluşumunda fosfat bağları kurulmaz.","C":"Doğru: Amino asitler dehidrasyon tepkimesiyle bağlanır ve su açığa çıkar.","D":"Yanlış. Amino asitler proteinlerin monomeridir; yağ asitlerine dönüşerek polipeptit oluşturmaz.","E":"Yanlış. Polipeptitler nükleotitlerden değil amino asitlerden oluşur."}'::jsonb, 'medium', 'kavram', 'Amino asitlerin dehidrasyonla polipeptit zinciri oluşturduğunu açıklar.', 'MEB OGM Materyal – Biyoloji 9, Yaşam Bilimi Biyoloji', 'https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/biyoloji/9/unite1/files/basic-html/page35.html', true, now(), false, true),
('b1b00000-0000-4000-8000-000000000043'::uuid, 'tyt_biyoloji', 'Bileşik bir enzimin protein yapılı kısmı olan apoenzim, yardımcı kısmıyla birleştiğinde aktif enzim yapısını oluşturur. Bu aktif yapıya ne ad verilir?', 'Substrat', 'Ürün', 'Koenzim', 'Aktivasyon enerjisi', 'Holoenzim', 'E', 'Apoenzim protein kısmıdır; yardımcı kısım kofaktör olarak adlandırılır. Apoenzim yardımcı kısmıyla birleştiğinde aktif holoenzim oluşur.', '{"A":"Yanlış. Substrat, enzimin etki ettiği maddedir.","B":"Yanlış. Ürün, tepkime sonucunda oluşan maddedir.","C":"Yanlış. Koenzim organik yapılı yardımcı kısımdır; apoenzimle birleşmiş aktif enzimin adı değildir.","D":"Yanlış. Aktivasyon enerjisi tepkimenin başlaması için gereken en düşük enerji miktarıdır.","E":"Doğru: Apoenzim ve yardımcı kısmın oluşturduğu aktif bileşik enzime holoenzim denir."}'::jsonb, 'hard', 'kavram', 'Apoenzim, kofaktör, koenzim ve holoenzim kavramları arasındaki ilişkiyi açıklar.', 'MEB OGM Materyal – Biyoloji 9, Yaşam Bilimi Biyoloji', 'https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/biyoloji/9/unite1/files/basic-html/page39.html', true, now(), false, true),
('b1b00000-0000-4000-8000-000000000044'::uuid, 'tyt_biyoloji', 'İnsanda hipofiz bezinden salgılanan büyüme hormonunun vücudun farklı bölgelerindeki hedef hücreleri etkileyebilmesi, hormonların hangi özelliğiyle açıklanır?', 'Yalnızca hücre içinde üretilmeleri', 'Kan ve vücut sıvılarıyla hedef hücrelere taşınmaları', 'Bütün hücreleri aynı ölçüde etkilemeleri', 'Enerji verici besin olarak kullanılmaları', 'Hücre zarından bağımsız biçimde rastgele etki göstermeleri', 'B', 'Hayvanlarda bezlerden salgılanan hormonlar kan ve vücut sıvılarıyla hedef organlara taşınır; büyüme hormonu da bu yolla vücuttaki hücreleri etkiler.', '{"A":"Yanlış. Hormonlar belirli hücre veya bezlerden salgılanır; yalnızca hücre içinde kalmaz.","B":"Doğru: Hormonlar kan ve vücut sıvılarıyla hedef hücre ve organlara taşınabilir.","C":"Yanlış. Hormonlar her hücreyi aynı şekilde etkilemez; hedef hücrelerin uygun reseptörleri önemlidir.","D":"Yanlış. Hormonlar enerji verici besin değildir; düzenleyici organik bileşiklerdir.","E":"Yanlış. Hormonların etkisi rastgele değildir; hedef hücrelerle ilişkilidir."}'::jsonb, 'medium', 'cikarim', 'Hormonların hedef hücrelerde düzenleyici etki oluşturmasını ve taşınmasını açıklar.', 'MEB OGM Materyal – Biyoloji 9, Yaşam Bilimi Biyoloji', 'https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/biyoloji/9/unite1/files/basic-html/page46.html', true, now(), false, true),
('b1b00000-0000-4000-8000-000000000045'::uuid, 'tyt_biyoloji', 'Yağda çözünen vitaminlerin eksiklik belirtilerinin suda çözünen bazı vitaminlere göre daha geç ortaya çıkabilmesinin temel nedeni nedir?', 'Enerji kaynağı olarak kullanılmaları', 'Hiçbir metabolik görev üstlenmemeleri', 'Yalnızca bitkilerde sentezlenmeleri', 'Vücutta depolanabilmeleri', 'Sindirilmeden doğrudan ATP''ye dönüşmeleri', 'D', 'Yağda çözünen vitaminler vücutta depolanabilir. Bu nedenle depoların tükenmesi zaman alabilir ve eksiklik belirtileri geç fark edilebilir.', '{"A":"Yanlış. Vitaminler enerji verici olarak kullanılmaz.","B":"Yanlış. Vitaminlerin metabolizmada kendilerine özgü düzenleyici işlevleri vardır.","C":"Yanlış. Vitaminlerin depolanabilmesi yalnızca bitkilere özgü değildir; yağda çözünen vitaminler insanlarda da depolanabilir.","D":"Doğru: Yağda çözünen vitaminlerin depolanabilmesi eksiklik belirtilerinin daha geç ortaya çıkmasına katkı sağlar.","E":"Yanlış. Vitaminler ATP''ye dönüştürülerek kullanılmaz."}'::jsonb, 'medium', 'cikarim', 'Yağda çözünen vitaminlerin depolanma özelliğiyle eksiklik belirtilerinin ortaya çıkışını ilişkilendirir.', 'MEB OGM Materyal – Biyoloji 9, Yaşam Bilimi Biyoloji', 'https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/biyoloji/9/unite1/files/basic-html/page47.html', true, now(), false, true),
('b1b00000-0000-4000-8000-000000000046'::uuid, 'tyt_biyoloji', 'İnsanda D vitamininin oluşum süreciyle ilgili aşağıdaki ifadelerden hangisi doğrudur?', 'D vitamini yalnızca ribozomlarda sentezlenir.', 'D vitamini doğrudan DNA''dan üretilir ve değişmeden kana verilir.', 'UV ışınlarının etkisiyle deride oluşan öncü madde karaciğer ve böbreklerde etkinleştirilir.', 'D vitamini yalnızca bağırsak bakterileri tarafından üretilir.', 'D vitamini vücutta hiçbir koşulda üretilemez.', 'C', 'Ultraviyole ışınlarının etkisiyle deride oluşan bir öncü madde karaciğer ve böbreklerde aktif hâle getirilerek D vitaminine dönüştürülür.', '{"A":"Yanlış. D vitamini sentezi ribozomlarda protein sentezi şeklinde gerçekleşmez.","B":"Yanlış. D vitamini DNA''dan doğrudan üretilmez; derideki öncü madde üzerinden oluşur.","C":"Doğru: UV ışınlarının etkisiyle deride oluşan öncü madde karaciğer ve böbreklerde aktifleşir.","D":"Yanlış. D vitamininin anlatılan oluşum yolu bağırsak bakterilerine dayanmaz.","E":"Yanlış. Deride UV ışınları etkisiyle D vitamini öncüsü üretilebilir."}'::jsonb, 'hard', 'bilgi', 'D vitamininin deride oluşan öncüsünün karaciğer ve böbreklerde etkinleştirilmesini açıklar.', 'MEB OGM Materyal – Biyoloji 9, Yaşam Bilimi Biyoloji', 'https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/biyoloji/9/unite1/files/basic-html/page48.html', true, now(), false, true),
('b1b00000-0000-4000-8000-000000000047'::uuid, 'tyt_biyoloji', 'DNA''nın karşılıklı zincirlerinde adenin-timin ve guanin-sitozin bazları arasında sırasıyla kaç hidrojen bağı bulunur?', 'İki ve üç', 'Bir ve iki', 'Üç ve iki', 'Üç ve üç', 'Bir ve üç', 'A', 'DNA''da adenin ile timin arasında iki, guanin ile sitozin arasında üç zayıf hidrojen bağı bulunur.', '{"A":"Doğru: A-T arasında iki, G-C arasında üç hidrojen bağı vardır.","B":"Yanlış. A-T ve G-C çiftlerinin bağ sayıları bir ve iki değildir.","C":"Yanlış. Bağ sayıları ters verilmiştir; adenin-timin ikili, guanin-sitozin üçlü bağ yapar.","D":"Yanlış. A-T çifti üç değil iki hidrojen bağıyla eşleşir.","E":"Yanlış. A-T arasında bir değil iki hidrojen bağı vardır."}'::jsonb, 'easy', 'bilgi', 'DNA''daki tamamlayıcı baz çiftleri arasındaki hidrojen bağı sayılarını belirtir.', 'MEB OGM Materyal – Biyoloji 9, Yaşam Bilimi Biyoloji', 'https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/biyoloji/9/unite1/files/basic-html/page55.html', true, now(), false, true),
('b1b00000-0000-4000-8000-000000000048'::uuid, 'tyt_biyoloji', 'Bir DNA molekülünde adenin miktarı timin miktarına, guanin miktarı sitozin miktarına eşittir. Buna göre aşağıdaki yorumlardan hangisi doğrudur?', 'A+T/G+C oranı bütün türlerde aynıdır.', 'A/T ve G/C oranları 1''dir; ancak (A+T)/(G+C) oranı türlere göre değişebilir.', 'DNA''da pürin sayısı pirimidin sayısından daima fazladır.', 'Adenin ve guanin miktarları her canlıda eşittir.', 'Tüm türlerin DNA baz dizilimi aynıdır.', 'B', 'Tamamlayıcı baz eşleşmesi nedeniyle A/T ve G/C oranları 1''dir. Buna karşılık A+T''nin G+C''ye oranı türden türe değişebilir.', '{"A":"Yanlış. A+T/G+C oranı tüm canlılarda aynı değildir; türe özgü farklılık gösterebilir.","B":"Doğru: A/T ve G/C oranları 1 iken A+T/G+C oranı türlere göre değişebilir.","C":"Yanlış. Her pürin bazının karşısında bir pirimidin bulunduğundan toplam sayıları eşittir.","D":"Yanlış. A ve G miktarlarının birbirine eşit olması gerekmez.","E":"Yanlış. Bazların türlere özgü diziliş ve oran farklılıkları genetik çeşitliliğe katkı sağlar."}'::jsonb, 'hard', 'cikarim', 'DNA''da tamamlayıcı baz eşitlikleri ile türlere özgü baz oranlarını ayırt eder.', 'MEB OGM Materyal – Biyoloji 9, Yaşam Bilimi Biyoloji', 'https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/biyoloji/9/unite1/files/basic-html/page54.html', true, now(), false, true),
('b1b00000-0000-4000-8000-000000000049'::uuid, 'tyt_biyoloji', 'ATP''nin hücre içindeki kullanımıyla ilgili aşağıdaki ifadelerden hangisi doğrudur?', 'ATP uzun süreli enerji deposu olarak hücrede biriktirilir.', 'ATP bir hücreden diğerine enerji taşıyacak şekilde aktarılır.', 'ATP yalnızca fotosentez yapan canlılarda üretilir.', 'ATP ihtiyaç duyulduğunda üretilir ve hücrede kısa sürede tüketilir.', 'ATP yalnızca hücre dışında sentezlenir.', 'D', 'ATP hücre içinde depolanamaz; ihtiyaç duyulduğunda üretilip tüketilir. Her hücre kendi ATP''sini kendisi üretir.', '{"A":"Yanlış. ATP uzun süreli enerji deposu değildir; anında üretilip tüketilir.","B":"Yanlış. ATP bir hücreden diğerine aktarılamaz; her hücre kendi ATP''sini üretir.","C":"Yanlış. ATP tüm canlı hücrelerde enerji aktarımında görev yapar.","D":"Doğru: ATP depolanmadığı için hücrede ihtiyaç oldukça üretilir ve kullanılır.","E":"Yanlış. ATP sentezi hücre içinde gerçekleşir."}'::jsonb, 'medium', 'kavram', 'ATP''nin hücrede depolanmadan ve hücreler arasında taşınmadan kullanıldığını açıklar.', 'MEB OGM Materyal – Biyoloji 9, Yaşam Bilimi Biyoloji', 'https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/biyoloji/9/unite1/files/basic-html/page61.html', true, now(), false, true),
('b1b00000-0000-4000-8000-000000000050'::uuid, 'tyt_biyoloji', 'DNA''nın bulunduğu yerlerle ilgili aşağıdaki ifadelerden hangisi doğrudur?', 'Ökaryot hücrelerde DNA yalnızca hücre zarında bulunur.', 'Prokaryot hücrelerin DNA''sı mitokondride bulunur.', 'Ökaryot hücrelerde DNA yalnızca sitoplazmada, prokaryotlarda çekirdekte bulunur.', 'DNA yalnızca bitki hücrelerinde bulunur.', 'Ökaryot hücrelerde DNA çekirdek, mitokondri ve kloroplastta; prokaryotlarda sitoplazmada bulunabilir.', 'E', 'Ökaryotlarda DNA çekirdeğin yanı sıra mitokondri ve kloroplastta da bulunabilir. Prokaryot hücrelerde DNA sitoplazmadadır.', '{"A":"Yanlış. Ökaryotlarda DNA temel olarak çekirdekte, ayrıca mitokondri ve kloroplastta bulunabilir.","B":"Yanlış. Prokaryot hücrelerde mitokondri bulunmaz; DNA sitoplazmadadır.","C":"Yanlış. Bu ifade ökaryot ve prokaryot hücrelerin DNA konumlarını ters vermektedir.","D":"Yanlış. DNA yalnızca bitkilere özgü değildir; tüm canlılarda bulunur.","E":"Doğru: Ökaryotlarda çekirdek, mitokondri ve kloroplast; prokaryotlarda sitoplazma DNA''nın bulunabildiği bölgelerdir."}'::jsonb, 'hard', 'karsilastirma', 'Ökaryot ve prokaryot hücrelerde DNA''nın bulunabildiği bölümleri karşılaştırır.', 'MEB OGM Materyal – Biyoloji 9, Yaşam Bilimi Biyoloji', 'https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/biyoloji/9/unite1/files/basic-html/page54.html', true, now(), false, true)
ON CONFLICT (id) DO NOTHING;

WITH test_map(slug, question_ids) AS (
  VALUES
    ('tyt-biyoloji-yasam-bilimi-test-1', ARRAY['b1b00000-0000-4000-8000-000000000031'::uuid, 'b1b00000-0000-4000-8000-000000000032'::uuid, 'b1b00000-0000-4000-8000-000000000033'::uuid, 'b1b00000-0000-4000-8000-000000000034'::uuid]::uuid[]),
    ('tyt-biyoloji-inorganik-bilesikler-test-1', ARRAY['b1b00000-0000-4000-8000-000000000035'::uuid, 'b1b00000-0000-4000-8000-000000000036'::uuid, 'b1b00000-0000-4000-8000-000000000037'::uuid, 'b1b00000-0000-4000-8000-000000000038'::uuid]::uuid[]),
    ('tyt-biyoloji-organik-bilesikler-test-1', ARRAY['b1b00000-0000-4000-8000-000000000039'::uuid, 'b1b00000-0000-4000-8000-000000000040'::uuid, 'b1b00000-0000-4000-8000-000000000041'::uuid, 'b1b00000-0000-4000-8000-000000000042'::uuid]::uuid[]),
    ('tyt-biyoloji-enzimler-vitaminler-hormonlar-test-1', ARRAY['b1b00000-0000-4000-8000-000000000043'::uuid, 'b1b00000-0000-4000-8000-000000000044'::uuid, 'b1b00000-0000-4000-8000-000000000045'::uuid, 'b1b00000-0000-4000-8000-000000000046'::uuid]::uuid[]),
    ('tyt-biyoloji-nukleik-asitler-atp-test-1', ARRAY['b1b00000-0000-4000-8000-000000000047'::uuid, 'b1b00000-0000-4000-8000-000000000048'::uuid, 'b1b00000-0000-4000-8000-000000000049'::uuid, 'b1b00000-0000-4000-8000-000000000050'::uuid]::uuid[])
)
INSERT INTO public.quiz_questions (quiz_id, question_id, position)
SELECT
  qz.id,
  ids.question_id,
  coalesce((select max(existing.position) from public.quiz_questions existing where existing.quiz_id = qz.id), 0)
    + ids.ordinality::integer
FROM test_map mapping
JOIN public.quizzes qz ON qz.slug = mapping.slug AND qz.subject = 'tyt_biyoloji'
CROSS JOIN LATERAL unnest(mapping.question_ids) WITH ORDINALITY AS ids(question_id, ordinality)
WHERE EXISTS (SELECT 1 FROM public.questions question_row WHERE question_row.id = ids.question_id)
ON CONFLICT DO NOTHING;
