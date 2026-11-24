create table if not exists private.signup_rate_limit_events (
  id bigint generated always as identity primary key,
  ip_hash text not null check (ip_hash ~ '^[0-9a-f]{64}$'),
  email_hash text not null check (email_hash ~ '^[0-9a-f]{64}$'),
  created_at timestamptz not null default now()
);

create index if not exists signup_rate_limit_ip_created_idx
  on private.signup_rate_limit_events (ip_hash, created_at desc);

create index if not exists signup_rate_limit_email_created_idx
  on private.signup_rate_limit_events (email_hash, created_at desc);

alter table private.signup_rate_limit_events enable row level security;
revoke all on table private.signup_rate_limit_events from public, anon, authenticated;
grant usage on schema private to service_role;

create or replace function public.consume_signup_rate_limit(
  p_ip_hash text,
  p_email_hash text
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_ip_count integer;
  v_email_count integer;
begin
  if coalesce(p_ip_hash, '') !~ '^[0-9a-f]{64}$'
     or coalesce(p_email_hash, '') !~ '^[0-9a-f]{64}$' then
    return false;
  end if;

  perform pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended('signup-ip:' || p_ip_hash, 0)
  );
  perform pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended('signup-email:' || p_email_hash, 1)
  );

  delete from private.signup_rate_limit_events
  where created_at < pg_catalog.now() - interval '24 hours';

  select count(*)::integer
  into v_ip_count
  from private.signup_rate_limit_events
  where ip_hash = p_ip_hash
    and created_at > pg_catalog.now() - interval '1 hour';

  select count(*)::integer
  into v_email_count
  from private.signup_rate_limit_events
  where email_hash = p_email_hash
    and created_at > pg_catalog.now() - interval '1 hour';

  if v_ip_count >= 6 or v_email_count >= 3 then
    return false;
  end if;

  insert into private.signup_rate_limit_events (ip_hash, email_hash)
  values (p_ip_hash, p_email_hash);

  return true;
end;
$function$;

revoke all on function public.consume_signup_rate_limit(text, text) from public, anon, authenticated;
grant execute on function public.consume_signup_rate_limit(text, text) to service_role;
