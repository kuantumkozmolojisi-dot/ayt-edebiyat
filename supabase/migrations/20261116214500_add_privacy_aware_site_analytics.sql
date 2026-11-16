create schema if not exists private;
revoke all on schema private from public;
grant usage on schema private to anon, authenticated;

create table if not exists private.site_visit_events (
  id bigint generated always as identity primary key,
  visitor_id uuid not null,
  session_id uuid not null,
  page_path text not null,
  occurred_at timestamptz not null default now()
);

alter table private.site_visit_events enable row level security;
revoke all on table private.site_visit_events from public, anon, authenticated;

create index if not exists site_visit_events_occurred_at_idx
  on private.site_visit_events (occurred_at desc);
create index if not exists site_visit_events_visitor_time_idx
  on private.site_visit_events (visitor_id, occurred_at desc);
create index if not exists site_visit_events_path_time_idx
  on private.site_visit_events (page_path, occurred_at desc);

create or replace function private.record_site_visit(
  p_visitor_id uuid,
  p_session_id uuid,
  p_page_path text
) returns void
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_recent_count integer;
begin
  if p_visitor_id is null or p_session_id is null then
    raise exception 'Ziyaretçi kimliği geçersiz.';
  end if;
  if p_page_path is null or char_length(p_page_path) > 160
     or p_page_path !~ '^/[a-zA-Z0-9/_-]*$'
     or p_page_path like '//%'
     or p_page_path ~ '/{2,}' then
    raise exception 'Sayfa yolu geçersiz.';
  end if;
  if p_page_path = '/admin' or p_page_path like '/admin/%'
     or p_page_path = '/panel' or p_page_path like '/panel/%'
     or p_page_path = '/ayarlar' or p_page_path like '/ayarlar/%'
     or p_page_path = '/giris' or p_page_path like '/giris/%'
     or p_page_path = '/kayit' or p_page_path like '/kayit/%' then
    return;
  end if;

  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_visitor_id::text, 0));
  select count(*)::integer into v_recent_count
  from private.site_visit_events
  where visitor_id = p_visitor_id
    and occurred_at > now() - interval '1 hour';
  if v_recent_count >= 120 then
    return;
  end if;

  if exists (
    select 1 from private.site_visit_events
    where session_id = p_session_id
      and page_path = p_page_path
      and occurred_at > now() - interval '30 seconds'
  ) then
    return;
  end if;

  insert into private.site_visit_events(visitor_id, session_id, page_path)
  values (p_visitor_id, p_session_id, p_page_path);
end;
$function$;

create or replace function public.record_site_visit(
  p_visitor_id uuid,
  p_session_id uuid,
  p_page_path text
) returns void
language sql
security invoker
set search_path = ''
as $function$
  select private.record_site_visit(p_visitor_id, p_session_id, p_page_path);
$function$;

create or replace function private.get_site_analytics()
returns jsonb
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_today date := (now() at time zone 'Europe/Istanbul')::date;
  v_result jsonb;
begin
  if auth.uid() is null or not exists (
    select 1 from public.profiles p
    where p.id = auth.uid() and p.role::text = 'admin'
  ) then
    raise exception 'Bu istatistikleri görüntülemek için yönetici yetkisi gerekir.';
  end if;

  select jsonb_build_object(
    'today', jsonb_build_object(
      'visitors', (select count(distinct visitor_id) from private.site_visit_events where (occurred_at at time zone 'Europe/Istanbul')::date = v_today),
      'pageviews', (select count(*) from private.site_visit_events where (occurred_at at time zone 'Europe/Istanbul')::date = v_today)
    ),
    'last7', jsonb_build_object(
      'visitors', (select count(distinct visitor_id) from private.site_visit_events where occurred_at >= (v_today - 6)::timestamp at time zone 'Europe/Istanbul'),
      'pageviews', (select count(*) from private.site_visit_events where occurred_at >= (v_today - 6)::timestamp at time zone 'Europe/Istanbul')
    ),
    'last30', jsonb_build_object(
      'visitors', (select count(distinct visitor_id) from private.site_visit_events where occurred_at >= (v_today - 29)::timestamp at time zone 'Europe/Istanbul'),
      'pageviews', (select count(*) from private.site_visit_events where occurred_at >= (v_today - 29)::timestamp at time zone 'Europe/Istanbul')
    ),
    'daily', coalesce((
      select jsonb_agg(jsonb_build_object(
        'date', d.day::date::text,
        'visitors', coalesce(a.visitors, 0),
        'pageviews', coalesce(a.pageviews, 0)
      ) order by d.day)
      from generate_series(v_today - 29, v_today, interval '1 day') as d(day)
      left join (
        select (occurred_at at time zone 'Europe/Istanbul')::date as day,
               count(distinct visitor_id)::integer as visitors,
               count(*)::integer as pageviews
        from private.site_visit_events
        where occurred_at >= (v_today - 29)::timestamp at time zone 'Europe/Istanbul'
        group by 1
      ) a on a.day = d.day::date
    ), '[]'::jsonb),
    'topPages', coalesce((
      select jsonb_agg(jsonb_build_object(
        'path', page_path,
        'views', views,
        'visitors', visitors
      ) order by views desc)
      from (
        select page_path, count(*)::integer as views,
               count(distinct visitor_id)::integer as visitors
        from private.site_visit_events
        where occurred_at >= (v_today - 29)::timestamp at time zone 'Europe/Istanbul'
        group by page_path
        order by count(*) desc
        limit 10
      ) pages
    ), '[]'::jsonb),
    'updatedAt', now()
  ) into v_result;
  return v_result;
end;
$function$;

create or replace function public.get_site_analytics()
returns jsonb
language sql
security invoker
set search_path = ''
as $function$
  select private.get_site_analytics();
$function$;

revoke all on function private.record_site_visit(uuid, uuid, text) from public, anon, authenticated;
revoke all on function private.get_site_analytics() from public, anon, authenticated;
grant execute on function private.record_site_visit(uuid, uuid, text) to anon, authenticated;
grant execute on function private.get_site_analytics() to authenticated;

revoke all on function public.record_site_visit(uuid, uuid, text) from public, anon, authenticated;
grant execute on function public.record_site_visit(uuid, uuid, text) to anon, authenticated;
revoke all on function public.get_site_analytics() from public, anon, authenticated;
grant execute on function public.get_site_analytics() to authenticated;
