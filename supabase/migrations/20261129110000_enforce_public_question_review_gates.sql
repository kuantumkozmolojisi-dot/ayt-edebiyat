-- Public question access must obey the same academic publication gates as the admin workflow.
-- Keep existing question rows and student attempt data untouched.
DROP POLICY IF EXISTS questions_select ON public.questions;

CREATE POLICY questions_select
ON public.questions
FOR SELECT
TO anon, authenticated
USING (
  (
    published IS TRUE
    AND source_verified IS TRUE
    AND needs_review IS FALSE
  )
  OR (SELECT private.is_admin() AS is_admin)
);
