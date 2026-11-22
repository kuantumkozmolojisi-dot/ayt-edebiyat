-- Remove two overlapping new questions from the 50-question batch.
delete from public.questions
where id in (
  '641f43ed-2e56-4053-b1f8-cc0f14f865b3'::uuid,
  'f6845945-a276-4ace-bb8e-347ab58d245a'::uuid
);
