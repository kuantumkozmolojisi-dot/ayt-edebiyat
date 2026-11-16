alter table public.questions add column if not exists source_title text;
alter table public.questions add column if not exists source_url text;
alter table public.questions add column if not exists source_verified boolean not null default false;
alter table public.questions add column if not exists reviewed_at timestamptz;
alter table public.questions add constraint questions_source_url_https check (source_url is null or source_url ~ '^https://');
