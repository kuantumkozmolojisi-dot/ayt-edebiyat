-- Private, hashed-identity rate limits for the public AI assistant.
-- Raw IP addresses and prompts are never stored by this migration.

create table if not exists private.ai_request_rate_limit_events (
  id bigint generated always as identity primary key,
  ip_hash text not null check (ip_hash ~ '^[0-9a-f]{64}$'),
  user_hash text check (user_hash is null or user_hash ~ '^[0-9a-f]{64}$'),
  created_at timestamptz not null default pg_catalog.now()
);

create index if not exists ai_rate_limit_ip_created_idx
  on private.ai_request_rate_limit_events (ip_hash, created_at desc);

create index if not exists ai_rate_limit_user_created_idx
  on private.ai_request_rate_limit_events (user_hash, created_at desc)
  where user_hash is not null;

alter table private.ai_request_rate_limit_events enable row level security;
revoke all on table private.ai_request_rate_limit_events from public, anon, authenticated;
grant usage on schema private to service_role;

create or replace function public.consume_ai_rate_limit(
  p_ip_hash text,
  p_user_hash text default null
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_ip_10m integer;
  v_ip_24h integer;
  v_user_10m integer;
  v_user_24h integer;
begin
  if coalesce(p_ip_hash, '') !~ '^[0-9a-f]{64}$'
     or (p_user_hash is not null and p_user_hash !~ '^[0-9a-f]{64}$') then
    return false;
  end if;

  perform pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended('ai-ip:' || p_ip_hash, 0)
  );

  if p_user_hash is not null then
    perform pg_catalog.pg_advisory_xact_lock(
      pg_catalog.hashtextextended('ai-user:' || p_user_hash, 1)
    );
  end if;

  delete from private.ai_request_rate_limit_events
  where created_at < pg_catalog.now() - interval '48 hours';

  select
    count(*) filter (where created_at > pg_catalog.now() - interval '10 minutes')::integer,
    count(*) filter (where created_at > pg_catalog.now() - interval '24 hours')::integer
  into v_ip_10m, v_ip_24h
  from private.ai_request_rate_limit_events
  where ip_hash = p_ip_hash;

  -- Public beta caps: 8 requests / 10 minutes and 30 / 24 hours per IP.
  if v_ip_10m >= 8 or v_ip_24h >= 30 then
    return false;
  end if;

  if p_user_hash is not null then
    select
      count(*) filter (where created_at > pg_catalog.now() - interval '10 minutes')::integer,
      count(*) filter (where created_at > pg_catalog.now() - interval '24 hours')::integer
    into v_user_10m, v_user_24h
    from private.ai_request_rate_limit_events
    where user_hash = p_user_hash;

    if v_user_10m >= 12 or v_user_24h >= 50 then
      return false;
    end if;
  end if;

  insert into private.ai_request_rate_limit_events (ip_hash, user_hash)
  values (p_ip_hash, p_user_hash);

  return true;
end;
$function$;

revoke all on function public.consume_ai_rate_limit(text, text) from public, anon, authenticated;
grant execute on function public.consume_ai_rate_limit(text, text) to service_role;
