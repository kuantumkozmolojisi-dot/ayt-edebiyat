-- Keep the five TYT Biology Unit 1 quiz descriptions and durations aligned with their 10 questions.
UPDATE public.quizzes
SET description = replace(replace(description, '6 özgün soru', '10 özgün soru'), '8 dakika', '12 dakika'),
    duration_minutes = 12,
    updated_at = now()
WHERE subject = 'tyt_biyoloji'
  AND (
    description LIKE '%6 özgün soru%'
    OR description LIKE '%8 dakika%'
    OR duration_minutes <> 12
  );
