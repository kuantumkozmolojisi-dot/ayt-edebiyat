insert into public.questions (
  id, period_id, topic_id, body, option_a, option_b, option_c, option_d, option_e,
  correct_option, explanation, difficulty, published, needs_review,
  source_title, source_url, source_verified, reviewed_at
)
select gen_random_uuid(),
  '070d8005-e1ad-4c4d-aec2-85c9751ad3a2'::uuid,
  '6b453656-7710-44fa-a8e8-a47d33e6c543'::uuid,
  'Garip şiirinin özellikleri düşünüldüğünde aşağıdakilerden hangisi bu anlayışla bağdaşmaz?',
  'Günlük konuşma diline yaklaşmak',
  'Sıradan insanı ve gündelik yaşamı şiire taşımak',
  'Aruzu şiirin temel ve vazgeçilmez ölçüsü kabul etmek',
  'Ölçü ve uyağı zorunlu görmemek',
  'Şairanelik ve kalıplaşmış söyleyişe karşı çıkmak',
  'C',
  'Garipçiler ölçü ve uyağın şiir için zorunlu olmadığını savunmuş; günlük konuşma dilini ve sıradan insanın yaşamını şiire taşımıştır. Aruzu vazgeçilmez ölçü saymak bu anlayışla bağdaşmaz.',
  'medium'::public.difficulty,
  true, false,
  'MEB OGM – Türk Dili ve Edebiyatı 12, Garip Şiiri',
  'https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/calisma_defteri/f3/12/edebiyat/edebiyat.pdf',
  true, now()
where not exists (
  select 1 from public.questions q
  where lower(btrim(q.body)) = lower(btrim('Garip şiirinin özellikleri düşünüldüğünde aşağıdakilerden hangisi bu anlayışla bağdaşmaz?'))
);