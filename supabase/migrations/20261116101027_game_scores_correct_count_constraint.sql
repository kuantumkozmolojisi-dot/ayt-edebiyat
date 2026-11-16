alter table public.game_scores
  add constraint game_scores_correct_not_over_questions
  check (correct_count <= question_count);
