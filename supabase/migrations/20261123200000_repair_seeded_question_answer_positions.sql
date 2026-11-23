-- Repair eight answer-option positions in the first 50-question seed.
-- The explanation metadata identifies the correct choice; keep the intended answer-key
-- distribution by swapping A with the originally assigned letter, not by forcing all to A.
with fixes(id, target_letter) as (
  values
    ('f1e00000-0000-4000-8000-000000000002'::uuid, 'B'),
    ('f1e00000-0000-4000-8000-000000000003'::uuid, 'C'),
    ('f1e00000-0000-4000-8000-000000000004'::uuid, 'D'),
    ('f1e00000-0000-4000-8000-000000000005'::uuid, 'E'),
    ('f1e00000-0000-4000-8000-000000000007'::uuid, 'B'),
    ('f1e00000-0000-4000-8000-000000000008'::uuid, 'C'),
    ('f1e00000-0000-4000-8000-000000000009'::uuid, 'D'),
    ('f1e00000-0000-4000-8000-000000000010'::uuid, 'E')
)
update public.questions q
set
  option_a = case f.target_letter
    when 'B' then q.option_b when 'C' then q.option_c
    when 'D' then q.option_d when 'E' then q.option_e end,
  option_b = case when f.target_letter = 'B' then q.option_a else q.option_b end,
  option_c = case when f.target_letter = 'C' then q.option_a else q.option_c end,
  option_d = case when f.target_letter = 'D' then q.option_a else q.option_d end,
  option_e = case when f.target_letter = 'E' then q.option_a else q.option_e end,
  option_explanations = jsonb_set(
    jsonb_set(q.option_explanations, '{A}', q.option_explanations -> f.target_letter),
    array[f.target_letter],
    q.option_explanations -> 'A'
  )
from fixes f
where q.id = f.id
  and q.option_explanations ->> 'A' ~* '^Doğru\\s*:'
  and not (q.option_explanations ->> f.target_letter ~* '^Doğru\\s*:');
