begin;

-- Cover History foreign keys used by admin filters and relation lookups.
create index if not exists history_concepts_topic_id_idx on public.history_concepts (topic_id);
create index if not exists history_events_period_id_idx on public.history_events (period_id);
create index if not exists history_events_topic_id_idx on public.history_events (topic_id);
create index if not exists history_maps_topic_id_idx on public.history_maps (topic_id);
create index if not exists history_topics_parent_topic_id_idx on public.history_topics (parent_topic_id);

-- Replace broad FOR ALL admin policies with one combined read policy and
-- operation-specific write policies. This prevents duplicate permissive SELECT
-- policy evaluation while letting admins inspect unpublished draft rows.
drop policy if exists history_periods_admin_manage on public.history_periods;
drop policy if exists history_topics_admin_manage on public.history_topics;
drop policy if exists history_concepts_admin_manage on public.history_concepts;
drop policy if exists history_events_admin_manage on public.history_events;
drop policy if exists history_maps_admin_manage on public.history_maps;

drop policy if exists history_periods_public_read on public.history_periods;
create policy history_periods_public_read on public.history_periods
for select to anon, authenticated
using (
  (published and source_verified and not needs_review)
  or (
    (select auth.uid()) is not null
    and exists (
      select 1 from public.profiles p
      where p.id = (select auth.uid()) and p.role = 'admin'
    )
  )
);

drop policy if exists history_topics_public_read on public.history_topics;
create policy history_topics_public_read on public.history_topics
for select to anon, authenticated
using (
  (
    published and source_verified and not needs_review
    and exists (
      select 1 from public.history_periods p
      where p.id = history_topics.period_id
        and p.published and p.source_verified and not p.needs_review
    )
  )
  or (
    (select auth.uid()) is not null
    and exists (
      select 1 from public.profiles p
      where p.id = (select auth.uid()) and p.role = 'admin'
    )
  )
);

drop policy if exists history_concepts_public_read on public.history_concepts;
create policy history_concepts_public_read on public.history_concepts
for select to anon, authenticated
using (
  (
    published and source_verified and not needs_review
    and (period_id is null or exists (
      select 1 from public.history_periods p
      where p.id = history_concepts.period_id
        and p.published and p.source_verified and not p.needs_review
    ))
    and (topic_id is null or exists (
      select 1 from public.history_topics t
      where t.id = history_concepts.topic_id
        and t.published and t.source_verified and not t.needs_review
    ))
  )
  or (
    (select auth.uid()) is not null
    and exists (
      select 1 from public.profiles p
      where p.id = (select auth.uid()) and p.role = 'admin'
    )
  )
);

drop policy if exists history_events_public_read on public.history_events;
create policy history_events_public_read on public.history_events
for select to anon, authenticated
using (
  (
    published and source_verified and not needs_review
    and (period_id is null or exists (
      select 1 from public.history_periods p
      where p.id = history_events.period_id
        and p.published and p.source_verified and not p.needs_review
    ))
    and (topic_id is null or exists (
      select 1 from public.history_topics t
      where t.id = history_events.topic_id
        and t.published and t.source_verified and not t.needs_review
    ))
  )
  or (
    (select auth.uid()) is not null
    and exists (
      select 1 from public.profiles p
      where p.id = (select auth.uid()) and p.role = 'admin'
    )
  )
);

drop policy if exists history_maps_public_read on public.history_maps;
create policy history_maps_public_read on public.history_maps
for select to anon, authenticated
using (
  (
    published and source_verified and not needs_review
    and (period_id is null or exists (
      select 1 from public.history_periods p
      where p.id = history_maps.period_id
        and p.published and p.source_verified and not p.needs_review
    ))
    and (topic_id is null or exists (
      select 1 from public.history_topics t
      where t.id = history_maps.topic_id
        and t.published and t.source_verified and not t.needs_review
    ))
  )
  or (
    (select auth.uid()) is not null
    and exists (
      select 1 from public.profiles p
      where p.id = (select auth.uid()) and p.role = 'admin'
    )
  )
);

do $policies$
declare tab text;
begin
  foreach tab in array array['history_periods','history_topics','history_concepts','history_events','history_maps'] loop
    execute format('drop policy if exists %I on public.%I', tab || '_admin_insert', tab);
    execute format('drop policy if exists %I on public.%I', tab || '_admin_update', tab);
    execute format('drop policy if exists %I on public.%I', tab || '_admin_delete', tab);

    execute format(
      'create policy %I on public.%I for insert to authenticated with check (exists (select 1 from public.profiles p where p.id = (select auth.uid()) and p.role = ''admin''))',
      tab || '_admin_insert', tab
    );
    execute format(
      'create policy %I on public.%I for update to authenticated using (exists (select 1 from public.profiles p where p.id = (select auth.uid()) and p.role = ''admin'')) with check (exists (select 1 from public.profiles p where p.id = (select auth.uid()) and p.role = ''admin''))',
      tab || '_admin_update', tab
    );
    execute format(
      'create policy %I on public.%I for delete to authenticated using (exists (select 1 from public.profiles p where p.id = (select auth.uid()) and p.role = ''admin''))',
      tab || '_admin_delete', tab
    );
  end loop;
end
$policies$;

commit;
