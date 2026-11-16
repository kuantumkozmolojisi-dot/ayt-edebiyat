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
