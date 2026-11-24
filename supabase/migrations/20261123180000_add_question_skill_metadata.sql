alter table public.questions
  add column if not exists question_type text,
  add column if not exists learning_objective text;

alter table public.questions
  drop constraint if exists questions_question_type_check;

alter table public.questions
  add constraint questions_question_type_check
  check (
    question_type is null
    or question_type in (
      'bilgi',
      'yazar_eser',
      'metin_yorumlama',
      'siir_cozumleme',
      'karsilastirma',
      'cikarim'
    )
  );

alter table public.questions
  drop constraint if exists questions_learning_objective_nonblank;

alter table public.questions
  add constraint questions_learning_objective_nonblank
  check (
    learning_objective is null
    or nullif(btrim(learning_objective), '') is not null
  );

comment on column public.questions.question_type is
  'Soru beceri türü: bilgi, yazar_eser, metin_yorumlama, siir_cozumleme, karsilastirma veya cikarim.';
comment on column public.questions.learning_objective is
  'Sorunun ölçtüğü açık ve gözlenebilir AYT Türk Dili ve Edebiyatı kazanımı.';