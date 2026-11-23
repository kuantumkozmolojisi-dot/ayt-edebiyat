alter table public.questions
  drop constraint if exists questions_question_type_check;

alter table public.questions
  add constraint questions_question_type_check
  check (
    question_type is null
    or question_type in (
      'bilgi',
      'kavram',
      'yazar_eser',
      'metin_yorumlama',
      'siir_cozumleme',
      'karsilastirma',
      'cikarim'
    )
  );