-- Live AYT Edebiyat 1v1 duels.
-- All match state is stored in the private schema. Clients use authenticated RPCs;
-- they never receive correct answers until a round has resolved.

create schema if not exists private;

create table private.duel_rooms (
  id uuid primary key default gen_random_uuid(),
  room_code text not null unique check (room_code ~ '^[A-F0-9]{8}$'),
  created_by uuid not null references auth.users(id) on delete cascade,
  status text not null default 'waiting' check (status in ('waiting','active','completed','cancelled','expired')),
  question_mode text not null check (question_mode in ('all','period','topic')),
  period_id uuid references public.periods(id) on delete set null,
  topic_id uuid references public.topics(id) on delete set null,
  difficulty text not null default 'all' check (difficulty in ('all','easy','medium','hard')),
  question_count smallint not null check (question_count in (5,10,15)),
  time_limit_seconds smallint not null check (time_limit_seconds in (15,20,30)),
  current_position smallint not null default 1,
  current_question_started_at timestamptz,
  started_at timestamptz,
  completed_at timestamptz,
  completion_reason text not null default 'normal' check (completion_reason in ('normal','forfeit')),
  winner_user_id uuid references auth.users(id) on delete set null,
  share_token uuid not null default gen_random_uuid() unique,
  share_enabled boolean not null default false,
  expires_at timestamptz not null default (now() + interval '30 minutes'),
  created_at timestamptz not null default now()
);

create index duel_rooms_status_created_idx on private.duel_rooms(status, created_at desc);
create index duel_rooms_creator_idx on private.duel_rooms(created_by, created_at desc);

create table private.duel_players (
  room_id uuid not null references private.duel_rooms(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  slot smallint not null check (slot in (1,2)),
  display_name text not null check (char_length(display_name) between 1 and 40),
  score integer not null default 0 check (score >= 0),
  correct_count smallint not null default 0 check (correct_count >= 0),
  total_time_ms bigint not null default 0 check (total_time_ms >= 0),
  is_ready boolean not null default false,
  ready_next boolean not null default false,
  last_seen_at timestamptz not null default now(),
  joined_at timestamptz not null default now(),
  completed_at timestamptz,
  primary key (room_id, user_id),
  unique (room_id, slot)
);
create index duel_players_user_history_idx on private.duel_players(user_id, joined_at desc);

create table private.duel_questions (
  room_id uuid not null references private.duel_rooms(id) on delete cascade,
  position smallint not null check (position between 1 and 15),
  question_id uuid not null references public.questions(id) on delete restrict,
  correct_option character(1) not null check (correct_option in ('A','B','C','D','E')),
  resolved_at timestamptz,
  primary key (room_id, position),
  unique (room_id, question_id)
);

create table private.duel_answers (
  room_id uuid not null,
  user_id uuid not null,
  position smallint not null,
  selected_option character(1) check (selected_option is null or selected_option in ('A','B','C','D','E')),
  is_correct boolean not null default false,
  points_awarded integer not null default 0 check (points_awarded >= 0),
  time_taken_ms integer not null default 0 check (time_taken_ms >= 0),
  answered_at timestamptz not null default now(),
  primary key (room_id, user_id, position),
  foreign key (room_id, user_id) references private.duel_players(room_id, user_id) on delete cascade,
  foreign key (room_id, position) references private.duel_questions(room_id, position) on delete cascade
);
create index duel_answers_room_position_idx on private.duel_answers(room_id, position);

revoke all on table private.duel_rooms, private.duel_players, private.duel_questions, private.duel_answers
  from public, anon, authenticated;

create or replace function private.duel_broadcast(p_room_id uuid)
returns void language plpgsql security definer set search_path = ''
as $function$
begin
  perform realtime.send(
    jsonb_build_object('roomId', p_room_id, 'sentAt', clock_timestamp()),
    'duel-update',
    'duel:' || p_room_id::text,
    true
  );
end;
$function$;

create or replace function private.duel_topic_member(p_topic text)
returns boolean language sql stable security definer set search_path = ''
as $function$
  select exists (
    select 1 from private.duel_players p
    where p.room_id::text = split_part(p_topic, ':', 2)
      and p.user_id = auth.uid()
  );
$function$;

create or replace function private.duel_resolve_question(p_room_id uuid)
returns boolean language plpgsql security definer set search_path = ''
as $function$
declare
  v_room private.duel_rooms%rowtype;
  v_answer_count integer;
begin
  select * into v_room from private.duel_rooms where id = p_room_id for update;
  if not found or v_room.status <> 'active' or v_room.current_question_started_at is null then
    return false;
  end if;

  if clock_timestamp() >= v_room.current_question_started_at + make_interval(secs => v_room.time_limit_seconds) then
    insert into private.duel_answers (
      room_id, user_id, position, selected_option, is_correct,
      points_awarded, time_taken_ms, answered_at
    )
    select p_room_id, p.user_id, v_room.current_position, null, false,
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
  from private.duel_answers
  where room_id = p_room_id and position = v_room.current_position;

  if v_answer_count < 2 then return false; end if;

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

create or replace function private.create_duel(
  p_mode text, p_period_id uuid, p_topic_id uuid, p_difficulty text,
  p_question_count integer, p_time_limit_seconds integer
)
returns jsonb language plpgsql security definer set search_path = ''
as $function$
declare
  v_user_id uuid := auth.uid();
  v_period_id uuid := p_period_id;
  v_room_id uuid;
  v_code text;
  v_available integer;
  v_display_name text;
begin
  if v_user_id is null then raise exception 'Düello oluşturmak için giriş yapmalısın.'; end if;
  if p_mode not in ('all','period','topic') then raise exception 'Düello konu türü geçersiz.'; end if;
  if p_difficulty not in ('all','easy','medium','hard') then raise exception 'Zorluk seçimi geçersiz.'; end if;
  if p_question_count not in (5,10,15) then raise exception 'Soru sayısı 5, 10 veya 15 olmalıdır.'; end if;
  if p_time_limit_seconds not in (15,20,30) then raise exception 'Soru süresi geçersiz.'; end if;

  if p_mode = 'all' then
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
  where q.published = true and q.needs_review = false and q.source_verified = true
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
    room_code, created_by, question_mode, period_id, topic_id, difficulty, question_count, time_limit_seconds
  ) values (v_code, v_user_id, p_mode, v_period_id, p_topic_id, p_difficulty, p_question_count, p_time_limit_seconds)
  returning id into v_room_id;

  insert into private.duel_players(room_id, user_id, slot, display_name)
  values (v_room_id, v_user_id, 1, v_display_name);

  with chosen as (
    select q.id, q.correct_option::text as correct_option
    from public.questions q
    where q.published = true and q.needs_review = false and q.source_verified = true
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

  return jsonb_build_object('roomId', v_room_id, 'code', v_code, 'status', 'waiting', 'questionCount', p_question_count);
end;
$function$;

create or replace function private.join_duel(p_code text)
returns jsonb language plpgsql security definer set search_path = ''
as $function$
declare
  v_user_id uuid := auth.uid();
  v_room private.duel_rooms%rowtype;
  v_count integer;
  v_display_name text;
begin
  if v_user_id is null then raise exception 'Düelloya katılmak için giriş yapmalısın.'; end if;
  select * into v_room from private.duel_rooms
  where room_code = upper(btrim(p_code)) for update;
  if not found then raise exception 'Bu davet koduyla eşleşen bir düello bulunamadı.'; end if;
  if v_room.status <> 'waiting' then
    if exists (select 1 from private.duel_players where room_id = v_room.id and user_id = v_user_id) then
      return jsonb_build_object('roomId', v_room.id, 'code', v_room.room_code, 'status', v_room.status);
    end if;
    raise exception 'Bu düello artık katılıma açık değil.';
  end if;
  if v_room.expires_at <= now() then raise exception 'Düello davetinin süresi dolmuş.'; end if;
  if exists (select 1 from private.duel_players where room_id = v_room.id and user_id = v_user_id) then
    return jsonb_build_object('roomId', v_room.id, 'code', v_room.room_code, 'status', v_room.status);
  end if;
  select count(*) into v_count from private.duel_players where room_id = v_room.id;
  if v_count >= 2 then raise exception 'Bu düello odasında iki oyuncu zaten bulunuyor.'; end if;

  select coalesce(nullif(left(btrim(pr.display_name), 40), ''), 'Oyuncu')
    into v_display_name from public.profiles pr where pr.id = v_user_id;
  v_display_name := coalesce(v_display_name, 'Oyuncu');

  insert into private.duel_players(room_id, user_id, slot, display_name)
  values (v_room.id, v_user_id, 2, v_display_name);

  perform private.duel_broadcast(v_room.id);
  return jsonb_build_object('roomId', v_room.id, 'code', v_room.room_code, 'status', v_room.status);
end;
$function$;

create or replace function private.set_duel_ready(p_code text)
returns jsonb language plpgsql security definer set search_path = ''
as $function$
declare
  v_user_id uuid := auth.uid();
  v_room private.duel_rooms%rowtype;
  v_ready_count integer;
  v_started boolean := false;
begin
  if v_user_id is null then raise exception 'Düelloya katılmak için giriş yapmalısın.'; end if;
  select * into v_room from private.duel_rooms where room_code = upper(btrim(p_code)) for update;
  if not found then raise exception 'Düello bulunamadı.'; end if;
  if not exists (select 1 from private.duel_players where room_id = v_room.id and user_id = v_user_id) then
    raise exception 'Bu düellonun oyuncusu değilsin.';
  end if;
  if v_room.status = 'active' then return jsonb_build_object('started', true, 'status', 'active'); end if;
  if v_room.status <> 'waiting' or v_room.expires_at <= now() then
    raise exception 'Bu düello başlatılamıyor veya davet süresi dolmuş.';
  end if;

  update private.duel_players set is_ready = true, last_seen_at = clock_timestamp()
  where room_id = v_room.id and user_id = v_user_id;
  select count(*) into v_ready_count from private.duel_players
  where room_id = v_room.id and is_ready = true;

  if v_ready_count = 2 then
    update private.duel_rooms
    set status = 'active', started_at = clock_timestamp(),
        current_question_started_at = clock_timestamp(), current_position = 1
    where id = v_room.id;
    v_started := true;
  end if;
  perform private.duel_broadcast(v_room.id);
  return jsonb_build_object('started', v_started, 'status', case when v_started then 'active' else 'waiting' end);
end;
$function$;

create or replace function private.submit_duel_answer(p_code text, p_position integer, p_selected_option text)
returns jsonb language plpgsql security definer set search_path = ''
as $function$
declare
  v_user_id uuid := auth.uid();
  v_room private.duel_rooms%rowtype;
  v_correct_option text;
  v_now timestamptz := clock_timestamp();
  v_deadline timestamptz;
  v_elapsed_ms integer;
  v_is_correct boolean := false;
  v_points integer := 0;
begin
  if v_user_id is null then raise exception 'Cevap göndermek için giriş yapmalısın.'; end if;
  select * into v_room from private.duel_rooms where room_code = upper(btrim(p_code)) for update;
  if not found or v_room.status <> 'active' then raise exception 'Bu düello şu anda cevap almıyor.'; end if;
  if v_room.current_position <> p_position then raise exception 'Bu soru artık aktif değil. Güncel soru yükleniyor.'; end if;
  if not exists (select 1 from private.duel_players where room_id = v_room.id and user_id = v_user_id) then
    raise exception 'Bu düellonun oyuncusu değilsin.';
  end if;
  if exists (select 1 from private.duel_answers where room_id = v_room.id and user_id = v_user_id and position = p_position) then
    return jsonb_build_object('accepted', true, 'duplicate', true);
  end if;

  select correct_option::text into v_correct_option from private.duel_questions
  where room_id = v_room.id and position = p_position;
  v_deadline := v_room.current_question_started_at + make_interval(secs => v_room.time_limit_seconds);
  v_elapsed_ms := greatest(0, least(
    v_room.time_limit_seconds * 1000,
    floor(extract(epoch from (v_now - v_room.current_question_started_at)) * 1000)::integer
  ));

  if v_now >= v_deadline then
    p_selected_option := null;
    v_elapsed_ms := v_room.time_limit_seconds * 1000;
  elsif p_selected_option is null then
    raise exception 'Süre dolmadan boş cevap gönderilemez.';
  elsif p_selected_option not in ('A','B','C','D','E') then
    raise exception 'Cevap seçeneği geçersiz.';
  end if;

  v_is_correct := p_selected_option is not null and p_selected_option = v_correct_option;
  if v_is_correct then
    v_points := 100 + greatest(0, floor((v_room.time_limit_seconds * 1000 - v_elapsed_ms) / 1000.0)::integer);
  end if;

  insert into private.duel_answers(
    room_id, user_id, position, selected_option, is_correct, points_awarded, time_taken_ms, answered_at
  ) values (v_room.id, v_user_id, p_position, p_selected_option, v_is_correct, v_points, v_elapsed_ms, v_now);

  perform private.duel_resolve_question(v_room.id);
  perform private.duel_broadcast(v_room.id);
  return jsonb_build_object('accepted', true, 'resolved', exists (
    select 1 from private.duel_questions
    where room_id = v_room.id and position = p_position and resolved_at is not null
  ));
end;
$function$;

create or replace function private.get_duel_state(p_code text)
returns jsonb language plpgsql security definer set search_path = ''
as $function$
declare
  v_user_id uuid := auth.uid();
  v_room private.duel_rooms%rowtype;
  v_question private.duel_questions%rowtype;
  v_question_json jsonb := null;
  v_players_json jsonb;
  v_winner_slot integer;
begin
  if v_user_id is null then raise exception 'Düelloyu görüntülemek için giriş yapmalısın.'; end if;
  select * into v_room from private.duel_rooms where room_code = upper(btrim(p_code));
  if not found then raise exception 'Düello bulunamadı.'; end if;
  if not exists (select 1 from private.duel_players where room_id = v_room.id and user_id = v_user_id) then
    raise exception 'Bu düelloyu görüntüleme yetkin yok.';
  end if;

  if v_room.status = 'waiting' and v_room.expires_at <= now() then
    update private.duel_rooms set status = 'expired' where id = v_room.id;
    select * into v_room from private.duel_rooms where id = v_room.id;
  end if;

  if v_room.status = 'active' then
    perform private.duel_resolve_question(v_room.id);
    select * into v_room from private.duel_rooms where id = v_room.id;
  end if;

  select coalesce(jsonb_agg(jsonb_build_object(
    'slot', p.slot, 'displayName', p.display_name, 'score', p.score,
    'correctCount', p.correct_count, 'isReady', p.is_ready, 'readyNext', p.ready_next,
    'lastSeenAt', p.last_seen_at, 'isMe', p.user_id = v_user_id
  ) order by p.slot), '[]'::jsonb)
  into v_players_json from private.duel_players p where p.room_id = v_room.id;

  if v_room.status in ('active','completed') then
    select * into v_question from private.duel_questions
    where room_id = v_room.id and position = v_room.current_position;
    if found then
      select jsonb_build_object(
        'position', v_question.position, 'body', q.body,
        'optionA', q.option_a, 'optionB', q.option_b, 'optionC', q.option_c,
        'optionD', q.option_d, 'optionE', q.option_e, 'topic', t.title, 'period', p.name,
        'deadlineAt', v_room.current_question_started_at + make_interval(secs => v_room.time_limit_seconds),
        'yourAnswer', (select a.selected_option::text from private.duel_answers a
          where a.room_id = v_room.id and a.user_id = v_user_id and a.position = v_question.position),
        'opponentAnswered', exists (
          select 1 from private.duel_answers a join private.duel_players dp
            on dp.room_id = a.room_id and dp.user_id = a.user_id
          where a.room_id = v_room.id and a.position = v_question.position and dp.user_id <> v_user_id
        ),
        'isResolved', v_question.resolved_at is not null,
        'resolvedAt', v_question.resolved_at,
        'correctOption', case when v_question.resolved_at is not null then v_question.correct_option::text else null end,
        'explanation', case when v_question.resolved_at is not null then q.explanation else null end,
        'answers', case when v_question.resolved_at is not null then (
          select coalesce(jsonb_agg(jsonb_build_object(
            'slot', dp.slot, 'displayName', dp.display_name, 'selectedOption', a.selected_option::text,
            'isCorrect', a.is_correct, 'points', a.points_awarded, 'timeTakenMs', a.time_taken_ms
          ) order by dp.slot), '[]'::jsonb)
          from private.duel_answers a join private.duel_players dp
            on dp.room_id = a.room_id and dp.user_id = a.user_id
          where a.room_id = v_room.id and a.position = v_question.position
        ) else null end
      ) into v_question_json
      from public.questions q
      left join public.topics t on t.id = q.topic_id
      left join public.periods p on p.id = q.period_id
      where q.id = v_question.question_id;
    end if;
  end if;

  select p.slot into v_winner_slot from private.duel_players p
  where p.room_id = v_room.id and p.user_id = v_room.winner_user_id;

  return jsonb_build_object(
    'room', jsonb_build_object(
      'id', v_room.id, 'code', v_room.room_code, 'status', v_room.status,
      'mode', v_room.question_mode, 'difficulty', v_room.difficulty,
      'questionCount', v_room.question_count, 'timeLimitSeconds', v_room.time_limit_seconds,
      'currentPosition', v_room.current_position, 'currentQuestionStartedAt', v_room.current_question_started_at,
      'startedAt', v_room.started_at, 'completedAt', v_room.completed_at,
      'completionReason', v_room.completion_reason, 'winnerSlot', v_winner_slot,
      'shareEnabled', v_room.share_enabled
    ),
    'players', v_players_json,
    'question', v_question_json
  );
end;
$function$;

create or replace function private.advance_duel(p_code text, p_position integer)
returns jsonb language plpgsql security definer set search_path = ''
as $function$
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
  select * into v_room from private.duel_rooms where room_code = upper(btrim(p_code)) for update;
  if not found or v_room.status <> 'active' then
    return jsonb_build_object('advanced', false, 'status', coalesce(v_room.status, 'missing'));
  end if;
  if not exists (select 1 from private.duel_players where room_id = v_room.id and user_id = v_user_id) then
    raise exception 'Bu düellonun oyuncusu değilsin.';
  end if;
  if v_room.current_position <> p_position then return jsonb_build_object('advanced', false, 'status', 'changed'); end if;

  perform private.duel_resolve_question(v_room.id);
  select * into v_round from private.duel_questions where room_id = v_room.id and position = v_room.current_position;
  if v_round.resolved_at is null then raise exception 'Rakip yanıtlamadan veya süre dolmadan devam edemezsin.'; end if;

  update private.duel_players set ready_next = true, last_seen_at = clock_timestamp()
  where room_id = v_room.id and user_id = v_user_id;
  select count(*) into v_ready_count from private.duel_players where room_id = v_room.id and ready_next = true;

  if v_ready_count < 2 and clock_timestamp() < v_round.resolved_at + interval '8 seconds' then
    perform private.duel_broadcast(v_room.id);
    return jsonb_build_object('advanced', false, 'opponentReady', false);
  end if;

  if v_room.current_position >= v_room.question_count then
    select max(score) into v_top_score from private.duel_players where room_id = v_room.id;
    select min(total_time_ms) into v_top_time from private.duel_players where room_id = v_room.id and score = v_top_score;
    select count(*) into v_tied from private.duel_players where room_id = v_room.id and score = v_top_score and total_time_ms = v_top_time;
    if v_tied = 1 then
      select user_id into v_winner from private.duel_players
      where room_id = v_room.id and score = v_top_score and total_time_ms = v_top_time limit 1;
    else
      v_winner := null;
    end if;

    update private.duel_rooms
    set status = 'completed', completed_at = clock_timestamp(), winner_user_id = v_winner,
        completion_reason = 'normal'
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

create or replace function private.heartbeat_duel(p_code text)
returns jsonb language plpgsql security definer set search_path = ''
as $function$
declare
  v_user_id uuid := auth.uid();
  v_room_id uuid;
begin
  if v_user_id is null then raise exception 'Oturum bulunamadı.'; end if;
  select r.id into v_room_id from private.duel_rooms r
  join private.duel_players p on p.room_id = r.id and p.user_id = v_user_id
  where r.room_code = upper(btrim(p_code)) and r.status in ('waiting','active');
  if v_room_id is null then return jsonb_build_object('ok', false); end if;
  update private.duel_players set last_seen_at = clock_timestamp()
  where room_id = v_room_id and user_id = v_user_id;
  return jsonb_build_object('ok', true);
end;
$function$;

create or replace function private.forfeit_duel(p_code text)
returns jsonb language plpgsql security definer set search_path = ''
as $function$
declare
  v_user_id uuid := auth.uid();
  v_room private.duel_rooms%rowtype;
  v_opponent uuid;
begin
  if v_user_id is null then raise exception 'Oturum bulunamadı.'; end if;
  select * into v_room from private.duel_rooms where room_code = upper(btrim(p_code)) for update;
  if not found or v_room.status not in ('waiting','active') then raise exception 'Bu düello artık bitirilemez.'; end if;
  if not exists (select 1 from private.duel_players where room_id = v_room.id and user_id = v_user_id) then
    raise exception 'Bu düellonun oyuncusu değilsin.';
  end if;
  select user_id into v_opponent from private.duel_players
  where room_id = v_room.id and user_id <> v_user_id limit 1;
  if v_opponent is null then
    update private.duel_rooms set status = 'cancelled', completed_at = clock_timestamp() where id = v_room.id;
  else
    update private.duel_rooms set status = 'completed', completed_at = clock_timestamp(),
      winner_user_id = v_opponent, completion_reason = 'forfeit' where id = v_room.id;
  end if;
  perform private.duel_broadcast(v_room.id);
  return jsonb_build_object('ok', true);
end;
$function$;

create or replace function private.enable_duel_sharing(p_code text)
returns jsonb language plpgsql security definer set search_path = ''
as $function$
declare
  v_user_id uuid := auth.uid();
  v_room private.duel_rooms%rowtype;
begin
  if v_user_id is null then raise exception 'Oturum bulunamadı.'; end if;
  select * into v_room from private.duel_rooms where room_code = upper(btrim(p_code)) for update;
  if not found or v_room.status <> 'completed' then raise exception 'Yalnızca tamamlanmış düellolar paylaşılabilir.'; end if;
  if not exists (select 1 from private.duel_players where room_id = v_room.id and user_id = v_user_id) then
    raise exception 'Bu sonucun paylaşımını yalnızca oyuncular oluşturabilir.';
  end if;
  update private.duel_rooms set share_enabled = true where id = v_room.id;
  return jsonb_build_object('shareToken', v_room.share_token);
end;
$function$;

create or replace function private.get_public_duel_result(p_token uuid)
returns jsonb language plpgsql stable security definer set search_path = ''
as $function$
declare
  v_room private.duel_rooms%rowtype;
  v_players jsonb;
  v_winner_slot integer;
begin
  select * into v_room from private.duel_rooms
  where share_token = p_token and share_enabled = true and status = 'completed';
  if not found then return null; end if;
  select slot into v_winner_slot from private.duel_players
  where room_id = v_room.id and user_id = v_room.winner_user_id;
  select coalesce(jsonb_agg(jsonb_build_object(
    'slot', p.slot, 'displayName', p.display_name, 'score', p.score,
    'correctCount', p.correct_count, 'winner', p.user_id = v_room.winner_user_id
  ) order by p.slot), '[]'::jsonb)
  into v_players from private.duel_players p where p.room_id = v_room.id;
  return jsonb_build_object(
    'code', v_room.room_code, 'mode', v_room.question_mode, 'questionCount', v_room.question_count,
    'difficulty', v_room.difficulty, 'completionReason', v_room.completion_reason,
    'winnerSlot', v_winner_slot, 'players', v_players, 'completedAt', v_room.completed_at
  );
end;
$function$;

create or replace function public.create_duel(p_mode text,p_period_id uuid,p_topic_id uuid,p_difficulty text,p_question_count integer,p_time_limit_seconds integer)
returns jsonb language sql security invoker set search_path = ''
as $function$ select private.create_duel(p_mode,p_period_id,p_topic_id,p_difficulty,p_question_count,p_time_limit_seconds); $function$;
create or replace function public.join_duel(p_code text)
returns jsonb language sql security invoker set search_path = '' as $function$ select private.join_duel(p_code); $function$;
create or replace function public.set_duel_ready(p_code text)
returns jsonb language sql security invoker set search_path = '' as $function$ select private.set_duel_ready(p_code); $function$;
create or replace function public.submit_duel_answer(p_code text,p_position integer,p_selected_option text)
returns jsonb language sql security invoker set search_path = '' as $function$ select private.submit_duel_answer(p_code,p_position,p_selected_option); $function$;
create or replace function public.get_duel_state(p_code text)
returns jsonb language sql security invoker set search_path = '' as $function$ select private.get_duel_state(p_code); $function$;
create or replace function public.advance_duel(p_code text,p_position integer)
returns jsonb language sql security invoker set search_path = '' as $function$ select private.advance_duel(p_code,p_position); $function$;
create or replace function public.heartbeat_duel(p_code text)
returns jsonb language sql security invoker set search_path = '' as $function$ select private.heartbeat_duel(p_code); $function$;
create or replace function public.forfeit_duel(p_code text)
returns jsonb language sql security invoker set search_path = '' as $function$ select private.forfeit_duel(p_code); $function$;
create or replace function public.enable_duel_sharing(p_code text)
returns jsonb language sql security invoker set search_path = '' as $function$ select private.enable_duel_sharing(p_code); $function$;
create or replace function public.get_public_duel_result(p_token uuid)
returns jsonb language sql security invoker set search_path = '' as $function$ select private.get_public_duel_result(p_token); $function$;

revoke all on schema private from public, anon;
grant usage on schema private to authenticated;

revoke all on function private.duel_broadcast(uuid) from public,anon,authenticated;
revoke all on function private.duel_topic_member(text) from public,anon,authenticated;
revoke all on function private.duel_resolve_question(uuid) from public,anon,authenticated;
revoke all on function private.create_duel(text,uuid,uuid,text,integer,integer) from public,anon,authenticated;
revoke all on function private.join_duel(text) from public,anon,authenticated;
revoke all on function private.set_duel_ready(text) from public,anon,authenticated;
revoke all on function private.submit_duel_answer(text,integer,text) from public,anon,authenticated;
revoke all on function private.get_duel_state(text) from public,anon,authenticated;
revoke all on function private.advance_duel(text,integer) from public,anon,authenticated;
revoke all on function private.heartbeat_duel(text) from public,anon,authenticated;
revoke all on function private.forfeit_duel(text) from public,anon,authenticated;
revoke all on function private.enable_duel_sharing(text) from public,anon,authenticated;
revoke all on function private.get_public_duel_result(uuid) from public,anon,authenticated;

grant execute on function private.duel_topic_member(text) to authenticated;
grant execute on function private.create_duel(text,uuid,uuid,text,integer,integer) to authenticated;
grant execute on function private.join_duel(text) to authenticated;
grant execute on function private.set_duel_ready(text) to authenticated;
grant execute on function private.submit_duel_answer(text,integer,text) to authenticated;
grant execute on function private.get_duel_state(text) to authenticated;
grant execute on function private.advance_duel(text,integer) to authenticated;
grant execute on function private.heartbeat_duel(text) to authenticated;
grant execute on function private.forfeit_duel(text) to authenticated;
grant execute on function private.enable_duel_sharing(text) to authenticated;
grant execute on function private.get_public_duel_result(uuid) to anon, authenticated;

revoke all on function public.create_duel(text,uuid,uuid,text,integer,integer) from public,anon;
revoke all on function public.join_duel(text) from public,anon;
revoke all on function public.set_duel_ready(text) from public,anon;
revoke all on function public.submit_duel_answer(text,integer,text) from public,anon;
revoke all on function public.get_duel_state(text) from public,anon;
revoke all on function public.advance_duel(text,integer) from public,anon;
revoke all on function public.heartbeat_duel(text) from public,anon;
revoke all on function public.forfeit_duel(text) from public,anon;
revoke all on function public.enable_duel_sharing(text) from public,anon;
revoke all on function public.get_public_duel_result(uuid) from public;

grant execute on function public.create_duel(text,uuid,uuid,text,integer,integer) to authenticated;
grant execute on function public.join_duel(text) to authenticated;
grant execute on function public.set_duel_ready(text) to authenticated;
grant execute on function public.submit_duel_answer(text,integer,text) to authenticated;
grant execute on function public.get_duel_state(text) to authenticated;
grant execute on function public.advance_duel(text,integer) to authenticated;
grant execute on function public.heartbeat_duel(text) to authenticated;
grant execute on function public.forfeit_duel(text) to authenticated;
grant execute on function public.enable_duel_sharing(text) to authenticated;
grant execute on function public.get_public_duel_result(uuid) to anon, authenticated;

drop policy if exists duel_members_can_receive_realtime on realtime.messages;
create policy duel_members_can_receive_realtime on realtime.messages
for select to authenticated using (private.duel_topic_member(realtime.topic()));

drop policy if exists duel_members_can_publish_presence on realtime.messages;
create policy duel_members_can_publish_presence on realtime.messages
for insert to authenticated with check (private.duel_topic_member(realtime.topic()));
