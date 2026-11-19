-- Account-scoped recent duel history.
create or replace function private.get_my_duel_history(p_limit integer default 10)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_user_id uuid := auth.uid();
  v_history jsonb;
begin
  if v_user_id is null then
    raise exception 'Düello geçmişini görmek için giriş yapmalısın.';
  end if;

  select coalesce(jsonb_agg(x.item order by x.sort_at desc), '[]'::jsonb)
  into v_history
  from (
    select
      coalesce(r.completed_at, r.created_at) as sort_at,
      jsonb_build_object(
        'code', r.room_code,
        'status', r.status,
        'mode', r.question_mode,
        'difficulty', r.difficulty,
        'questionCount', r.question_count,
        'createdAt', r.created_at,
        'completedAt', r.completed_at,
        'completionReason', r.completion_reason,
        'mySlot', mine.slot,
        'myScore', mine.score,
        'myCorrect', mine.correct_count,
        'opponentName', opponent.display_name,
        'opponentScore', opponent.score,
        'opponentCorrect', opponent.correct_count,
        'winnerSlot', winner.slot,
        'isWinner', r.winner_user_id = v_user_id,
        'shareToken', case when r.share_enabled then r.share_token else null end
      ) as item
    from private.duel_rooms r
    join private.duel_players mine on mine.room_id = r.id and mine.user_id = v_user_id
    left join private.duel_players opponent on opponent.room_id = r.id and opponent.user_id <> v_user_id
    left join private.duel_players winner on winner.room_id = r.id and winner.user_id = r.winner_user_id
    order by coalesce(r.completed_at, r.created_at) desc
    limit greatest(1, least(coalesce(p_limit, 10), 20))
  ) x;
  return v_history;
end;
$function$;

create or replace function public.get_my_duel_history(p_limit integer default 10)
returns jsonb
language sql
security invoker
set search_path = ''
as $function$
  select private.get_my_duel_history(p_limit);
$function$;

revoke all on function private.get_my_duel_history(integer) from public, anon, authenticated;
grant execute on function private.get_my_duel_history(integer) to authenticated;
revoke all on function public.get_my_duel_history(integer) from public, anon;
grant execute on function public.get_my_duel_history(integer) to authenticated;
