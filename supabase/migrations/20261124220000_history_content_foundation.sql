begin;

-- Tarih arşivi Edebiyat'ın mevcut konu/test tablolarından bağımsızdır.
create table if not exists public.history_periods (
  id uuid primary key default gen_random_uuid(),
  title text not null check (length(btrim(title)) > 0),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  summary text not null default '',
  start_year integer,
  end_year integer,
  sort_order integer not null default 0,
  sources jsonb not null default '[]'::jsonb check (jsonb_typeof(sources) = 'array'),
  source_verified boolean not null default false,
  needs_review boolean not null default true,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (start_year is null or end_year is null or start_year <= end_year),
  check (not published or (source_verified and not needs_review and jsonb_array_length(sources) > 0))
);

create table if not exists public.history_topics (
  id uuid primary key default gen_random_uuid(),
  period_id uuid not null references public.history_periods(id) on delete restrict,
  parent_topic_id uuid references public.history_topics(id) on delete set null,
  title text not null check (length(btrim(title)) > 0),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  summary text not null default '',
  lesson_content text not null default '',
  exam_notes text not null default '',
  sort_order integer not null default 0,
  sources jsonb not null default '[]'::jsonb check (jsonb_typeof(sources) = 'array'),
  source_verified boolean not null default false,
  needs_review boolean not null default true,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (not published or (source_verified and not needs_review and jsonb_array_length(sources) > 0))
);

create table if not exists public.history_concepts (
  id uuid primary key default gen_random_uuid(),
  period_id uuid references public.history_periods(id) on delete set null,
  topic_id uuid references public.history_topics(id) on delete set null,
  term text not null check (length(btrim(term)) > 0),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  definition text not null default '',
  context_note text not null default '',
  alternate_terms text[] not null default '{}'::text[],
  sort_order integer not null default 0,
  sources jsonb not null default '[]'::jsonb check (jsonb_typeof(sources) = 'array'),
  source_verified boolean not null default false,
  needs_review boolean not null default true,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (not published or (source_verified and not needs_review and jsonb_array_length(sources) > 0))
);

create table if not exists public.history_events (
  id uuid primary key default gen_random_uuid(),
  period_id uuid references public.history_periods(id) on delete set null,
  topic_id uuid references public.history_topics(id) on delete set null,
  title text not null check (length(btrim(title)) > 0),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  date_label text not null check (length(btrim(date_label)) > 0),
  event_year integer check (event_year is null or event_year <> 0),
  summary text not null default '',
  sort_order integer not null default 0,
  sources jsonb not null default '[]'::jsonb check (jsonb_typeof(sources) = 'array'),
  source_verified boolean not null default false,
  needs_review boolean not null default true,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (not published or (source_verified and not needs_review and jsonb_array_length(sources) > 0))
);

create table if not exists public.history_maps (
  id uuid primary key default gen_random_uuid(),
  period_id uuid references public.history_periods(id) on delete set null,
  topic_id uuid references public.history_topics(id) on delete set null,
  title text not null check (length(btrim(title)) > 0),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  summary text not null default '',
  image_url text check (image_url is null or image_url ~* '^https://'),
  image_alt text not null default '',
  caption text not null default '',
  sort_order integer not null default 0,
  sources jsonb not null default '[]'::jsonb check (jsonb_typeof(sources) = 'array'),
  source_verified boolean not null default false,
  needs_review boolean not null default true,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (image_url is null or length(btrim(image_alt)) > 0),
  check (not published or (source_verified and not needs_review and jsonb_array_length(sources) > 0 and image_url is not null and length(btrim(image_alt)) > 0))
);

create index if not exists history_periods_order_idx on public.history_periods (published, sort_order);
create index if not exists history_topics_period_order_idx on public.history_topics (period_id, published, sort_order);
create index if not exists history_concepts_period_term_idx on public.history_concepts (period_id, published, term);
create index if not exists history_events_chronology_idx on public.history_events (published, event_year, sort_order);
create index if not exists history_maps_period_order_idx on public.history_maps (period_id, published, sort_order);

alter table public.history_periods enable row level security;
alter table public.history_topics enable row level security;
alter table public.history_concepts enable row level security;
alter table public.history_events enable row level security;
alter table public.history_maps enable row level security;

grant select on public.history_periods, public.history_topics, public.history_concepts, public.history_events, public.history_maps to anon, authenticated;
grant insert, update, delete on public.history_periods, public.history_topics, public.history_concepts, public.history_events, public.history_maps to authenticated;

drop policy if exists history_periods_public_read on public.history_periods;
create policy history_periods_public_read on public.history_periods for select to anon, authenticated
using (published and source_verified and not needs_review);
drop policy if exists history_topics_public_read on public.history_topics;
create policy history_topics_public_read on public.history_topics for select to anon, authenticated
using (published and source_verified and not needs_review and exists (
  select 1 from public.history_periods p where p.id = history_topics.period_id
  and p.published and p.source_verified and not p.needs_review
));
drop policy if exists history_concepts_public_read on public.history_concepts;
create policy history_concepts_public_read on public.history_concepts for select to anon, authenticated
using (published and source_verified and not needs_review
  and (period_id is null or exists (select 1 from public.history_periods p where p.id = history_concepts.period_id and p.published and p.source_verified and not p.needs_review))
  and (topic_id is null or exists (select 1 from public.history_topics t where t.id = history_concepts.topic_id and t.published and t.source_verified and not t.needs_review))
);
drop policy if exists history_events_public_read on public.history_events;
create policy history_events_public_read on public.history_events for select to anon, authenticated
using (published and source_verified and not needs_review
  and (period_id is null or exists (select 1 from public.history_periods p where p.id = history_events.period_id and p.published and p.source_verified and not p.needs_review))
  and (topic_id is null or exists (select 1 from public.history_topics t where t.id = history_events.topic_id and t.published and t.source_verified and not t.needs_review))
);
drop policy if exists history_maps_public_read on public.history_maps;
create policy history_maps_public_read on public.history_maps for select to anon, authenticated
using (published and source_verified and not needs_review
  and (period_id is null or exists (select 1 from public.history_periods p where p.id = history_maps.period_id and p.published and p.source_verified and not p.needs_review))
  and (topic_id is null or exists (select 1 from public.history_topics t where t.id = history_maps.topic_id and t.published and t.source_verified and not t.needs_review))
);

-- Yönetim yazmaları yalnızca admin profili olan oturumlara açıktır.
do $policies$
declare tab text;
begin
  foreach tab in array array['history_periods','history_topics','history_concepts','history_events','history_maps'] loop
    execute format('drop policy if exists %I on public.%I', tab || '_admin_manage', tab);
    execute format(
      'create policy %I on public.%I for all to authenticated using (exists (select 1 from public.profiles p where p.id = (select auth.uid()) and p.role = ''admin'')) with check (exists (select 1 from public.profiles p where p.id = (select auth.uid()) and p.role = ''admin''))',
      tab || '_admin_manage', tab
    );
  end loop;
end
$policies$;

create or replace function public.set_history_updated_at()
returns trigger language plpgsql set search_path = pg_catalog
as $function$
begin
  new.updated_at := now();
  return new;
end;
$function$;

do $triggers$
declare tab text;
begin
  foreach tab in array array['history_periods','history_topics','history_concepts','history_events','history_maps'] loop
    execute format('drop trigger if exists set_%I_updated_at on public.%I', tab, tab);
    execute format('create trigger set_%I_updated_at before update on public.%I for each row execute function public.set_history_updated_at()', tab, tab);
  end loop;
end
$triggers$;

comment on table public.history_topics is 'Kaynak doğrulamalı Tarih konu anlatımları; soru/test kaydı içermez.';
comment on table public.history_events is 'Tarih kronolojisi. MÖ event_year negatif, MS pozitif; sıfır kullanılmaz.';
comment on table public.history_maps is 'Kaynak ve kullanım hakkı kontrol edilmiş Tarih haritaları.';

commit;
