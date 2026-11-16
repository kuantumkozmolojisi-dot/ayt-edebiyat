-- Do not expose quizzes that have fewer than five reviewed, published questions.
-- Their linked draft questions remain unpublished and marked for review.
update public.quizzes
set published = false, updated_at = now()
where slug in (
  'tanzimat-milli-edebiyat-testi',
  'ayt-edebiyat-deneme-1',
  'cumhuriyet-ve-akimlar-testi',
  'ilk-donemler-halk-divan-testi'
)
and published = true;
