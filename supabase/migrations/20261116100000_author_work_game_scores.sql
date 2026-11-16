-- Account-owned scores for the author/work matching game.
create table if not exists public.game_scores (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  score integer not null check (score >= 0),
  correct_count integer not null check (correct_count >= 0 and correct_count <= 10),
  question_count integer not null default 10 check (question_count between 1 and 10),
  streak_bonus integer not null default 0 check (streak_bonus >= 0),
  created_at timestamptz not null default now()
);
create index if not exists game_scores_user_created_idx on public.game_scores (user_id, created_at desc);
alter table public.game_scores enable row level security;
create policy "game_scores_select_own" on public.game_scores for select to authenticated using ((select auth.uid()) = user_id);
create policy "game_scores_insert_own" on public.game_scores for insert to authenticated with check ((select auth.uid()) = user_id);
