-- Flexible duel size: 2-100 players, or unlimited (max_players = 0).
-- Also fixes the duel lobby: public.questions.subject had no column-level SELECT
-- grant, so every lobby query failed with 403 and the create button stayed disabled.
-- Backward compatible: no data is deleted, existing rooms keep their max_players,
-- and create_subject_duel still accepts the previous seven arguments (default 3).

grant select (subject) on table public.questions to anon, authenticated;

alter table private.duel_rooms drop constraint if exists duel_rooms_max_players_check;
alter table private.duel_rooms add constraint duel_rooms_max_players_check
  check (max_players = 0 or max_players between 2 and 100);

alter table private.duel_players drop constraint if exists duel_players_slot_check;
alter table private.duel_players add constraint duel_players_slot_check check (slot >= 1);

alter table private.duel_players add column if not exists left_at timestamptz;

-- ---------------------------------------------------------------- create
drop function if exists public.create_subject_duel(text,text,uuid,uuid,text,integer,integer);
drop function if exists private.create_subject_duel(text,text,uuid,uuid,text,integer,integer);

create or replace function private.create_subject_duel(
  p_subject text, p_mode text, p_period_id uuid, p_topic_id uuid, p_difficulty text,
  p_question_count integer, p_time_limit_seconds integer, p_max_players integer
)
returns jsonb
language plpgsql
security definer
set search_path to ''
as $function$
declare
  v_user_id uuid := auth.uid();
  v_period_id uuid := p_period_id;
  v_topic_id uuid := p_topic_id;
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
  if p_question_count is null or p_question_count not in (5,10,15) then raise exception 'Soru sayısı 5, 10 veya 15 olmalıdır.'; end if;
  if p_time_limit_seconds is null or p_time_limit_seconds not in (15,20,30) then raise exception 'Soru süresi geçersiz.'; end if;
  if p_max_players is null or not (p_max_players = 0 or p_max_players between 2 and 100) then
    raise exception 'Oyuncu sayısı 2 ile 100 arasında veya sınırsız olmalıdır.';
  end if;

  if p_subject = 'tyt_biyoloji' then
    if p_mode <> 'all' or p_period_id is not null or p_topic_id is not null then
      raise exception 'TYT Biyoloji için geçerli kapsam 1. ünite genel havuzudur.';
    end if;
    v_period_id := null; v_topic_id := null;
  elsif p_mode = 'all' then
    v_period_id := null; v_topic_id := null;
  elsif p_mode = 'period' then
    if p_period_id is null or not exists (
      select 1 from public.periods p where p.id = p_period_id and p.published = true
    ) then raise exception 'Seçilen dönem bulunamadı.'; end if;
    v_topic_id := null;
  else
    if p_topic_id is null or not exists (
      select 1 from public.topics t join public.periods p on p.id = t.period_id
      where t.id = p_topic_id and t.published = true and p.published = true
    ) then raise exception 'Seçilen konu bulunamadı.'; end if;
    select t.period_id into v_period_id from public.topics t where t.id = p_topic_id;
  end if;

  -- Same publication gate as the public questions RLS policy.
  select count(*) into v_available
  from public.questions q
  where q.subject = p_subject
    and q.published is true and q.needs_review is false and q.source_verified is true
    and q.reviewed_at is not null and nullif(btrim(q.source_title), '') is not null
    and q.source_url ~* '^https://'
    and (p_difficulty = 'all' or q.difficulty::text = p_difficulty)
    and (v_period_id is null or q.period_id = v_period_id)
    and (v_topic_id is null or q.topic_id = v_topic_id);

  if v_available < p_question_count then
    raise exception 'Bu seçimde yalnızca % doğrulanmış soru var. Daha az soru veya farklı bir konu seç.', v_available;
  end if;

  select coalesce(nullif(left(btrim(pr.display_name), 40), ''), 'Oyuncu')
    into v_display_name from public.profiles pr where pr.id = v_user_id;
  v_display_name := coalesce(v_display_name, 'Oyuncu');

  loop
    v_code := substring(replace(upper(gen_random_uuid()::text), '-', '') from 1 for 8);
    exit when not exists (select 1 from private.duel_rooms r where r.room_code = v_code);
  end loop;

  insert into private.duel_rooms (
    room_code, created_by, subject, max_players, question_mode, period_id, topic_id,
    difficulty, question_count, time_limit_seconds
  ) values (
    v_code, v_user_id, p_subject, p_max_players, p_mode, v_period_id, v_topic_id,
    p_difficulty, p_question_count, p_time_limit_seconds
  )
  returning id into v_room_id;

  insert into private.duel_players(room_id, user_id, slot, display_name)
  values (v_room_id, v_user_id, 1, v_display_name);

  with chosen as (
    select q.id, q.correct_option::text as correct_option
    from public.questions q
    where q.subject = p_subject
      and q.published is true and q.needs_review is false and q.source_verified is true
      and q.reviewed_at is not null and nullif(btrim(q.source_title), '') is not null
      and q.source_url ~* '^https://'
      and (p_difficulty = 'all' or q.difficulty::text = p_difficulty)
      and (v_period_id is null or q.period_id = v_period_id)
      and (v_topic_id is null or q.topic_id = v_topic_id)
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
    'subject', p_subject, 'maxPlayers', p_max_players, 'questionCount', p_question_count
  );
end;
$function$;

create or replace function public.create_subject_duel(
  p_subject text, p_mode text, p_period_id uuid, p_topic_id uuid, p_difficulty text,
  p_question_count integer, p_time_limit_seconds integer, p_max_players integer default 3
)
returns jsonb
language sql
security invoker
set search_path to ''
as $function$
  select private.create_subject_duel(
    p_subject, p_mode, p_period_id, p_topic_id, p_difficulty,
    p_question_count, p_time_limit_seconds, p_max_players
  );
$function$;

revoke all on function private.create_subject_duel(text,text,uuid,uuid,text,integer,integer,integer) from public, anon;
grant execute on function private.create_subject_duel(text,text,uuid,uuid,text,integer,integer,integer) to authenticated;
revoke all on function public.create_subject_duel(text,text,uuid,uuid,text,integer,integer,integer) from public, anon;
grant execute on function public.create_subject_duel(text,text,uuid,uuid,text,integer,integer,integer) to authenticated;

-- ---------------------------------------------------------------- join
create or replace function private.join_duel(p_code text)
returns jsonb
language plpgsql
security definer
set search_path to ''
as $function$
declare
  v_user_id uuid := auth.uid();
  v_room private.duel_rooms%rowtype;
  v_count integer;
  v_next_slot integer;
  v_display_name text;
begin
  if v_user_id is null then raise exception 'Düelloya katılmak için giriş yapmalısın.'; end if;

  select * into v_room from private.duel_rooms r
  where r.room_code = upper(btrim(p_code))
  for update;

  if not found then raise exception 'Bu davet koduyla eşleşen bir düello bulunamadı.'; end if;

  -- Returning players can always reopen their room.
  if exists (select 1 from private.duel_players p where p.room_id = v_room.id and p.user_id = v_user_id) then
    return jsonb_build_object('roomId', v_room.id, 'code', v_room.room_code, 'status', v_room.status);
  end if;

  if v_room.status <> 'waiting' then raise exception 'Bu düello artık katılıma açık değil.'; end if;
  if v_room.expires_at <= now() then raise exception 'Düello davetinin süresi dolmuş.'; end if;

  select count(*), coalesce(max(p.slot), 0) + 1 into v_count, v_next_slot
  from private.duel_players p where p.room_id = v_room.id;

  if v_room.max_players > 0 and v_count >= v_room.max_players then
    raise exception 'Bu düello odası % oyuncu ile dolu.', v_room.max_players;
  end if;

  select coalesce(nullif(left(btrim(pr.display_name), 40), ''), 'Oyuncu')
    into v_display_name from public.profiles pr where pr.id = v_user_id;
  v_display_name := coalesce(v_display_name, 'Oyuncu');

  insert into private.duel_players(room_id, user_id, slot, display_name)
  values (v_room.id, v_user_id, v_next_slot::smallint, v_display_name);

  update private.duel_rooms
  set expires_at = greatest(expires_at, now() + interval '30 minutes')
  where id = v_room.id;

  perform private.duel_broadcast(v_room.id);
  return jsonb_build_object(
    'roomId', v_room.id, 'code', v_room.room_code, 'status', v_room.status,
    'playerCount', v_count + 1, 'maxPlayers', v_room.max_players
  );
end;
$function$;

-- ---------------------------------------------------------------- ready / start
create or replace function private.set_duel_ready(p_code text)
returns jsonb
language plpgsql
security definer
set search_path to ''
as $function$
declare
  v_user_id uuid := auth.uid();
  v_room private.duel_rooms%rowtype;
  v_player_count integer;
  v_ready_count integer;
  v_started boolean := false;
begin
  if v_user_id is null then raise exception 'Düelloya katılmak için giriş yapmalısın.'; end if;

  select * into v_room from private.duel_rooms r
  where r.room_code = upper(btrim(p_code))
  for update;

  if not found then raise exception 'Düello bulunamadı.'; end if;
  if not exists (select 1 from private.duel_players p where p.room_id = v_room.id and p.user_id = v_user_id) then
    raise exception 'Bu düellonun oyuncusu değilsin.';
  end if;
  if v_room.status = 'active' then return jsonb_build_object('started', true, 'status', 'active'); end if;
  if v_room.status <> 'waiting' then raise exception 'Bu düello başlatılamıyor.'; end if;
  if v_room.expires_at <= now() then raise exception 'Düello davetinin süresi dolmuş.'; end if;

  update private.duel_players
  set is_ready = true, last_seen_at = clock_timestamp()
  where room_id = v_room.id and user_id = v_user_id;

  select count(*), count(*) filter (where p.is_ready) into v_player_count, v_ready_count
  from private.duel_players p where p.room_id = v_room.id;

  -- Fixed-size rooms start automatically once full and ready.
  -- Unlimited rooms (max_players = 0) are started by the host.
  if v_room.max_players > 0 and v_player_count = v_room.max_players and v_ready_count = v_player_count then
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

create or replace function private.start_duel(p_code text)
returns jsonb
language plpgsql
security definer
set search_path to ''
as $function$
declare
  v_user_id uuid := auth.uid();
  v_room private.duel_rooms%rowtype;
  v_player_count integer;
begin
  if v_user_id is null then raise exception 'Düelloyu başlatmak için giriş yapmalısın.'; end if;

  select * into v_room from private.duel_rooms r
  where r.room_code = upper(btrim(p_code))
  for update;

  if not found then raise exception 'Düello bulunamadı.'; end if;
  if v_room.created_by <> v_user_id then raise exception 'Düelloyu yalnızca oda sahibi başlatabilir.'; end if;
  if v_room.status = 'active' then return jsonb_build_object('started', true, 'status', 'active'); end if;
  if v_room.status <> 'waiting' then raise exception 'Bu düello başlatılamıyor.'; end if;
  if v_room.expires_at <= now() then raise exception 'Düello davetinin süresi dolmuş.'; end if;

  select count(*) into v_player_count from private.duel_players p where p.room_id = v_room.id;
  if v_player_count < 2 then raise exception 'Başlatmak için en az 2 oyuncu gerekli.'; end if;

  update private.duel_players set is_ready = true where room_id = v_room.id;
  update private.duel_rooms
  set status = 'active', started_at = clock_timestamp(),
      current_question_started_at = clock_timestamp(), current_position = 1
  where id = v_room.id;

  perform private.duel_broadcast(v_room.id);
  return jsonb_build_object('started', true, 'status', 'active', 'playerCount', v_player_count);
end;
$function$;

create or replace function public.start_duel(p_code text)
returns jsonb
language sql
security invoker
set search_path to ''
as $function$ select private.start_duel(p_code); $function$;

revoke all on function private.start_duel(text) from public, anon;
grant execute on function private.start_duel(text) to authenticated;
revoke all on function public.start_duel(text) from public, anon;
grant execute on function public.start_duel(text) to authenticated;

-- ---------------------------------------------------------------- finish helper
create or replace function private.duel_finalize(p_room_id uuid, p_reason text)
returns uuid
language plpgsql
security definer
set search_path to ''
as $function$
declare
  v_winner uuid;
  v_tied integer;
begin
  -- Winner: highest score, then lowest total answer time, among players still in the match.
  select x.user_id, x.tied into v_winner, v_tied
  from (
    select p.user_id,
      rank() over (order by p.score desc, p.total_time_ms asc) as place,
      count(*) over (partition by p.score, p.total_time_ms) as tied
    from private.duel_players p
    where p.room_id = p_room_id and p.left_at is null
  ) x
  where x.place = 1
  limit 1;

  if coalesce(v_tied, 0) <> 1 then v_winner := null; end if;

  update private.duel_rooms
  set status = 'completed', completed_at = clock_timestamp(),
      winner_user_id = v_winner, completion_reason = p_reason
  where id = p_room_id;
  update private.duel_players set completed_at = coalesce(completed_at, clock_timestamp())
  where room_id = p_room_id;
  return v_winner;
end;
$function$;

revoke all on function private.duel_finalize(uuid, text) from public, anon, authenticated;

-- ---------------------------------------------------------------- resolve
create or replace function private.duel_resolve_question(p_room_id uuid)
returns boolean
language plpgsql
security definer
set search_path to ''
as $function$
declare
  v_room private.duel_rooms%rowtype;
  v_active_count integer;
  v_answer_count integer;
begin
  select * into v_room from private.duel_rooms where id = p_room_id for update;

  if not found or v_room.status <> 'active' or v_room.current_question_started_at is null then
    return false;
  end if;

  if clock_timestamp() >= v_room.current_question_started_at
      + make_interval(secs => v_room.time_limit_seconds) then
    insert into private.duel_answers (
      room_id, user_id, position, selected_option, is_correct,
      points_awarded, time_taken_ms, answered_at
    )
    select p_room_id, p.user_id, v_room.current_position, null, false,
      0, v_room.time_limit_seconds * 1000, clock_timestamp()
    from private.duel_players p
    where p.room_id = p_room_id and p.left_at is null
      and not exists (
        select 1 from private.duel_answers a
        where a.room_id = p_room_id and a.user_id = p.user_id and a.position = v_room.current_position
      )
    on conflict do nothing;
  end if;

  select count(*),
    count(*) filter (where exists (
      select 1 from private.duel_answers a
      where a.room_id = p_room_id and a.user_id = p.user_id and a.position = v_room.current_position
    ))
    into v_active_count, v_answer_count
  from private.duel_players p
  where p.room_id = p_room_id and p.left_at is null;

  if v_active_count = 0 or v_answer_count < v_active_count then return false; end if;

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

-- ---------------------------------------------------------------- answer
create or replace function private.submit_duel_answer(p_code text, p_position integer, p_selected_option text)
returns jsonb
language plpgsql
security definer
set search_path to ''
as $function$
declare
  v_user_id uuid := auth.uid();
  v_room private.duel_rooms%rowtype;
  v_correct_option text;
  v_now timestamptz;
  v_deadline timestamptz;
  v_elapsed_ms integer;
  v_is_correct boolean := false;
  v_points integer := 0;
begin
  if v_user_id is null then raise exception 'Cevap göndermek için giriş yapmalısın.'; end if;

  select * into v_room from private.duel_rooms r
  where r.room_code = upper(btrim(p_code))
  for update;
  v_now := clock_timestamp();

  if not found or v_room.status <> 'active' then
    raise exception 'Bu düello şu anda cevap almıyor.';
  end if;
  if v_room.current_position <> p_position then
    raise exception 'Bu soru artık aktif değil. Güncel soru yükleniyor.';
  end if;
  if not exists (
    select 1 from private.duel_players p
    where p.room_id = v_room.id and p.user_id = v_user_id and p.left_at is null
  ) then
    raise exception 'Bu düellonun oyuncusu değilsin.';
  end if;
  if exists (
    select 1 from private.duel_answers a
    where a.room_id = v_room.id and a.user_id = v_user_id and a.position = p_position
  ) then
    return jsonb_build_object('accepted', true, 'duplicate', true);
  end if;

  select dq.correct_option::text into v_correct_option
  from private.duel_questions dq
  where dq.room_id = v_room.id and dq.position = p_position;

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
    room_id, user_id, position, selected_option, is_correct,
    points_awarded, time_taken_ms, answered_at
  ) values (
    v_room.id, v_user_id, p_position, p_selected_option, v_is_correct,
    v_points, v_elapsed_ms, v_now
  );

  perform private.duel_resolve_question(v_room.id);
  perform private.duel_broadcast(v_room.id);

  return jsonb_build_object('accepted', true, 'resolved', exists (
    select 1 from private.duel_questions dq
    where dq.room_id = v_room.id and dq.position = p_position and dq.resolved_at is not null
  ));
end;
$function$;

-- ---------------------------------------------------------------- advance
create or replace function private.advance_duel(p_code text, p_position integer)
returns jsonb
language plpgsql
security definer
set search_path to ''
as $function$
declare
  v_user_id uuid := auth.uid();
  v_room private.duel_rooms%rowtype;
  v_round private.duel_questions%rowtype;
  v_active_count integer;
  v_ready_count integer;
  v_finished boolean := false;
begin
  if v_user_id is null then raise exception 'Düelloya devam etmek için giriş yapmalısın.'; end if;

  select * into v_room from private.duel_rooms r
  where r.room_code = upper(btrim(p_code)) for update;

  if not found or v_room.status <> 'active' then
    return jsonb_build_object('advanced', false, 'status', coalesce(v_room.status, 'missing'));
  end if;
  if not exists (
    select 1 from private.duel_players p
    where p.room_id = v_room.id and p.user_id = v_user_id and p.left_at is null
  ) then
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

  select count(*), count(*) filter (where p.ready_next) into v_active_count, v_ready_count
  from private.duel_players p where p.room_id = v_room.id and p.left_at is null;

  if v_ready_count < v_active_count and clock_timestamp() < v_round.resolved_at + interval '8 seconds' then
    perform private.duel_broadcast(v_room.id);
    return jsonb_build_object('advanced', false, 'readyCount', v_ready_count, 'activePlayers', v_active_count);
  end if;

  if v_room.current_position >= v_room.question_count then
    perform private.duel_finalize(v_room.id, 'normal');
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

-- ---------------------------------------------------------------- leave
create or replace function private.forfeit_duel(p_code text)
returns jsonb
language plpgsql
security definer
set search_path to ''
as $function$
declare
  v_user_id uuid := auth.uid();
  v_room private.duel_rooms%rowtype;
  v_remaining integer;
  v_winner uuid;
begin
  if v_user_id is null then raise exception 'Oturum bulunamadı.'; end if;

  select * into v_room from private.duel_rooms r
  where r.room_code = upper(btrim(p_code)) for update;

  if not found or v_room.status not in ('waiting','active') then
    raise exception 'Bu düello artık bitirilemez.';
  end if;
  if not exists (
    select 1 from private.duel_players p
    where p.room_id = v_room.id and p.user_id = v_user_id and p.left_at is null
  ) then
    raise exception 'Bu düellonun oyuncusu değilsin.';
  end if;

  if v_room.status = 'waiting' then
    if v_room.created_by = v_user_id then
      update private.duel_rooms
      set status = 'cancelled', completed_at = clock_timestamp(), winner_user_id = null
      where id = v_room.id;
    else
      delete from private.duel_players where room_id = v_room.id and user_id = v_user_id;
    end if;
  else
    update private.duel_players
    set left_at = clock_timestamp(), completed_at = clock_timestamp(), ready_next = false
    where room_id = v_room.id and user_id = v_user_id;

    select count(*) into v_remaining
    from private.duel_players p where p.room_id = v_room.id and p.left_at is null;

    if v_remaining < 2 then
      v_winner := private.duel_finalize(v_room.id, 'forfeit');
    else
      -- The others keep playing; this may complete the current round.
      perform private.duel_resolve_question(v_room.id);
    end if;
  end if;

  perform private.duel_broadcast(v_room.id);
  return jsonb_build_object('ok', true, 'winnerUserId', v_winner);
end;
$function$;

-- ---------------------------------------------------------------- state
create or replace function private.get_duel_state(p_code text)
returns jsonb
language plpgsql
security definer
set search_path to ''
as $function$
declare
  v_user_id uuid := auth.uid();
  v_room private.duel_rooms%rowtype;
  v_question private.duel_questions%rowtype;
  v_question_json jsonb := null;
  v_players_json jsonb;
  v_winner_slot integer;
  v_active_count integer;
  v_answered_count integer;
begin
  if v_user_id is null then raise exception 'Düelloyu görüntülemek için giriş yapmalısın.'; end if;

  select * into v_room from private.duel_rooms r
  where r.room_code = upper(btrim(p_code));

  if not found then raise exception 'Düello bulunamadı.'; end if;
  if not exists (
    select 1 from private.duel_players p where p.room_id = v_room.id and p.user_id = v_user_id
  ) then raise exception 'Bu düelloyu görüntüleme yetkin yok.'; end if;

  -- Only take the room lock when the round can actually be resolved.
  if v_room.status = 'active' and exists (
    select 1 from private.duel_questions dq
    where dq.room_id = v_room.id and dq.position = v_room.current_position and dq.resolved_at is null
  ) and (
    clock_timestamp() >= v_room.current_question_started_at + make_interval(secs => v_room.time_limit_seconds)
    or not exists (
      select 1 from private.duel_players p
      where p.room_id = v_room.id and p.left_at is null and not exists (
        select 1 from private.duel_answers a
        where a.room_id = p.room_id and a.user_id = p.user_id and a.position = v_room.current_position
      )
    )
  ) then
    perform private.duel_resolve_question(v_room.id);
    select * into v_room from private.duel_rooms r where r.id = v_room.id;
  end if;

  select coalesce(jsonb_agg(jsonb_build_object(
    'slot', p.slot, 'displayName', p.display_name, 'score', p.score,
    'correctCount', p.correct_count, 'totalTimeMs', p.total_time_ms,
    'isReady', p.is_ready, 'readyNext', p.ready_next,
    'lastSeenAt', p.last_seen_at, 'isMe', p.user_id = v_user_id,
    'isHost', p.user_id = v_room.created_by, 'hasLeft', p.left_at is not null
  ) order by p.slot), '[]'::jsonb),
  count(*) filter (where p.left_at is null)
  into v_players_json, v_active_count
  from private.duel_players p where p.room_id = v_room.id;

  if v_room.status in ('active','completed') then
    select * into v_question from private.duel_questions dq
    where dq.room_id = v_room.id and dq.position = v_room.current_position;

    if found then
      select count(*) into v_answered_count
      from private.duel_answers a
      join private.duel_players dp on dp.room_id = a.room_id and dp.user_id = a.user_id
      where a.room_id = v_room.id and a.position = v_question.position and dp.left_at is null;

      select jsonb_build_object(
        'position', v_question.position, 'body', q.body,
        'optionA', q.option_a, 'optionB', q.option_b, 'optionC', q.option_c,
        'optionD', q.option_d, 'optionE', q.option_e,
        'topic', t.title, 'period', p.name,
        'deadlineAt', v_room.current_question_started_at + make_interval(secs => v_room.time_limit_seconds),
        'hasAnswered', exists (select 1 from private.duel_answers a
          where a.room_id = v_room.id and a.user_id = v_user_id and a.position = v_question.position),
        'yourAnswer', (select a.selected_option::text from private.duel_answers a
          where a.room_id = v_room.id and a.user_id = v_user_id and a.position = v_question.position),
        'answeredCount', v_answered_count,
        'opponentAnswered', exists (
          select 1 from private.duel_answers a
          where a.room_id = v_room.id and a.position = v_question.position and a.user_id <> v_user_id
        ),
        'opponentAnsweredCount', (select count(*) from private.duel_answers a
          where a.room_id = v_room.id and a.position = v_question.position and a.user_id <> v_user_id),
        'opponentsTotal', greatest(v_active_count - 1, 0),
        'isResolved', v_question.resolved_at is not null,
        'resolvedAt', v_question.resolved_at,
        'correctOption', case when v_question.resolved_at is not null then v_question.correct_option::text else null end,
        'explanation', case when v_question.resolved_at is not null then q.explanation else null end,
        'answers', case when v_question.resolved_at is not null then (
          select coalesce(jsonb_agg(jsonb_build_object(
            'slot', dp.slot, 'displayName', dp.display_name,
            'selectedOption', a.selected_option::text, 'isCorrect', a.is_correct,
            'points', a.points_awarded, 'timeTakenMs', a.time_taken_ms
          ) order by a.points_awarded desc, a.time_taken_ms, dp.slot), '[]'::jsonb)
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
    'serverNow', clock_timestamp(),
    'room', jsonb_build_object(
      'id', v_room.id, 'code', v_room.room_code,
      'status', case when v_room.status = 'waiting' and v_room.expires_at <= now()
                     then 'expired' else v_room.status end,
      'subject', v_room.subject, 'maxPlayers', v_room.max_players,
      'activePlayers', v_active_count, 'isHost', v_room.created_by = v_user_id,
      'mode', v_room.question_mode, 'difficulty', v_room.difficulty,
      'periodId', v_room.period_id, 'topicId', v_room.topic_id,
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

-- ---------------------------------------------------------------- history
create or replace function private.get_my_duel_history(p_limit integer default 10)
returns jsonb
language plpgsql
security definer
set search_path to ''
as $function$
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
        'code', r.room_code,
        'status', case when r.status = 'waiting' and r.expires_at <= now() then 'expired' else r.status end,
        'mode', r.question_mode, 'subject', r.subject, 'maxPlayers', r.max_players,
        'difficulty', r.difficulty, 'questionCount', r.question_count,
        'createdAt', r.created_at, 'completedAt', r.completed_at,
        'completionReason', r.completion_reason, 'mySlot', mine.slot,
        'myScore', mine.score, 'myCorrect', mine.correct_count,
        'opponentTotal', (
          select count(*) from private.duel_players dp where dp.room_id = r.id and dp.user_id <> v_user_id
        ),
        'opponents', coalesce((
          select jsonb_agg(jsonb_build_object(
            'displayName', o.display_name, 'score', o.score, 'correctCount', o.correct_count
          ) order by o.score desc, o.total_time_ms, o.slot)
          from (
            select dp.display_name, dp.score, dp.correct_count, dp.total_time_ms, dp.slot
            from private.duel_players dp where dp.room_id = r.id and dp.user_id <> v_user_id
            order by dp.score desc, dp.total_time_ms, dp.slot limit 5
          ) o
        ), '[]'::jsonb),
        'opponentName', (
          select string_agg(o.display_name, ' · ' order by o.slot)
          from (
            select dp.display_name, dp.slot from private.duel_players dp
            where dp.room_id = r.id and dp.user_id <> v_user_id order by dp.slot limit 3
          ) o
        ),
        'opponentScore', (
          select case when count(*) = 1 then max(dp.score) else null end
          from private.duel_players dp where dp.room_id = r.id and dp.user_id <> v_user_id
        ),
        'opponentCorrect', (
          select case when count(*) = 1 then max(dp.correct_count) else null end
          from private.duel_players dp where dp.room_id = r.id and dp.user_id <> v_user_id
        ),
        'winnerSlot', winner.slot,
        'isWinner', coalesce(r.winner_user_id = v_user_id, false),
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

-- ---------------------------------------------------------------- public result card
create or replace function private.get_public_duel_result(p_token uuid)
returns jsonb
language plpgsql
stable
security definer
set search_path to ''
as $function$
declare
  v_room private.duel_rooms%rowtype;
  v_players jsonb;
  v_winner_slot integer;
begin
  select * into v_room from private.duel_rooms r
  where r.share_token = p_token and r.share_enabled = true and r.status = 'completed';

  if not found then return null; end if;

  select p.slot into v_winner_slot
  from private.duel_players p
  where p.room_id = v_room.id and p.user_id = v_room.winner_user_id;

  -- Ordered by final ranking; players who left are listed last.
  select coalesce(jsonb_agg(jsonb_build_object(
    'slot', p.slot,
    'displayName', p.display_name,
    'score', p.score,
    'correctCount', p.correct_count,
    'winner', coalesce(p.user_id = v_room.winner_user_id, false),
    'hasLeft', p.left_at is not null
  ) order by (p.left_at is not null), p.score desc, p.total_time_ms, p.slot), '[]'::jsonb)
  into v_players
  from private.duel_players p
  where p.room_id = v_room.id;

  return jsonb_build_object(
    'code', v_room.room_code,
    'subject', v_room.subject,
    'mode', v_room.question_mode,
    'questionCount', v_room.question_count,
    'difficulty', v_room.difficulty,
    'completionReason', v_room.completion_reason,
    'winnerSlot', v_winner_slot,
    'players', v_players,
    'completedAt', v_room.completed_at
  );
end;
$function$;
