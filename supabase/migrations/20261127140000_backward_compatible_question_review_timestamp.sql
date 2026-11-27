-- Preserve compatibility with the current production admin form.
-- The existing admin action marks source_verified and needs_review explicitly,
-- but does not yet submit reviewed_at. Stamp that timestamp server-side only
-- when the complete publication gate is satisfied.

create or replace function private.enforce_question_publication_gate()
returns trigger
language plpgsql
set search_path = ''
as $function$
begin
  if new.published is true then
    if (
      new.source_verified is distinct from true
      or new.needs_review is distinct from false
      or nullif(btrim(new.source_title), '') is null
      or coalesce(new.source_url, '') !~* '^https://'
    ) then
      raise exception 'A question can be published only after its source is verified, editorial review is complete, and an HTTPS source is recorded.'
        using errcode = '23514';
    end if;

    -- Backward-compatible with the current production admin form while still
    -- recording when an authorized administrator marks review as complete.
    new.reviewed_at := coalesce(new.reviewed_at, now());
  end if;

  return new;
end;
$function$;
