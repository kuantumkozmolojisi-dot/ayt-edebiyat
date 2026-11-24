begin;

-- Complete the first curriculum outline so the admin catalogue matches the
-- 59 headings shown in HISTORY_CURRICULUM. These remain unpublished drafts.
with source_set as (
  select jsonb_build_array(
    jsonb_build_object('title','OGM Materyal — Tarih ders ve konu materyalleri','url','https://ogmmateryal.eba.gov.tr/dersler-cepte?ders=Tarih&sinif=9','kind','Resmî eğitim materyali; başlık sınıflandırması için'),
    jsonb_build_object('title','Yenimahalle İlçe Millî Eğitim Müdürlüğü — 2025–2026 YKS konu ve soru dağılımları','url','https://yenimahalle.meb.gov.tr/meb_iys_dosyalar/2025_11/19151058_2025ykskitapcikkonuvesorudagilimi.pdf','kind','Resmî yerel MEB yayını; TYT/AYT başlıklarını karşılaştırmak için')
  ) as sources
),
topic_seed(period_slug, title, slug, sort_order) as (
  values
  ('degisen-dunya-dengeleri-osmanli','Avrupa''daki dönüşümler ve Osmanlı','degisen-dunya-avrupa-etkileri',2),
  ('degisen-dunya-dengeleri-osmanli','Osmanlı''nın siyasi ve askerî sorunları','osmanlinin-siyasi-askeri-sorunlari',3),
  ('degisim-caginda-avrupa-ve-osmanli','Fransız İhtilali ve siyasi sonuçları','fransiz-ihtilali-siyasi-sonuclari',3),
  ('uluslararasi-iliskilerde-denge','Doğu Sorunu ve büyük güçler','dogu-sorunu-buyuk-gucler',2),
  ('uluslararasi-iliskilerde-denge','XIX. yüzyılda reform ve modernleşme','on-dokuzuncu-yuzyilda-reform-modernlesme',3),
  ('devrimler-caginda-devlet-toplum','Milliyetçilik ve ulus-devlet','milliyetcilik-ve-ulus-devlet',1),
  ('devrimler-caginda-devlet-toplum','Anayasal hareketler ve vatandaşlık','anayasal-hareketler-vatandaslik',2),
  ('devrimler-caginda-devlet-toplum','Sanayileşmenin toplumsal etkileri','sanayilesmenin-toplumsal-etkileri',3),
  ('sermaye-emek-gundelik-hayat','Ulaşım, iletişim ve şehir hayatı','ulasim-iletisim-sehir-hayati',2),
  ('sermaye-emek-gundelik-hayat','XIX. ve XX. yüzyılda gündelik yaşam','modern-donemde-gundelik-yasam',3),
  ('yirminci-yuzyil-baslarinda-osmanli','Trablusgarp ve Balkan savaşları','trablusgarp-balkan-savaslari',3),
  ('ataturkculuk-ve-turk-inkilabi','Toplumsal, kültürel ve ekonomik dönüşüm','toplumsal-kulturel-ekonomik-donusum',3),
  ('ataturk-donemi-dis-politika','Bölgesel ve uluslararası ilişkiler','ataturk-donemi-bolgesel-iliskiler',2),
  ('ikinci-dunya-savasi-ve-turkiye','II. Dünya Savaşı''nın genel seyri','ikinci-dunya-savasi-genel-seyir',2),
  ('ikinci-dunya-savasi-ve-turkiye','Savaş sonrası yeni dünya düzeni','savas-sonrasi-yeni-dunya-duzeni',3)
)
insert into public.history_topics
  (period_id, title, slug, summary, lesson_content, exam_notes, sort_order, sources, source_verified, needs_review, published)
select p.id, t.title, t.slug, '', '', '', t.sort_order, s.sources, false, true, false
from topic_seed t
join public.history_periods p on p.slug = t.period_slug
cross join source_set s
on conflict (slug) do nothing;

commit;
