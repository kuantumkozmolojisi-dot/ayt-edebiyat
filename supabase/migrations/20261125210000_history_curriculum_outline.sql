begin;

-- Initial TYT–AYT Tarih curriculum outline.
-- Every imported record is a draft and is intentionally invisible to public readers
-- until its lesson content, sources and editorial review have been completed.
with source_set as (
  select jsonb_build_array(
    jsonb_build_object(
      'title', 'OGM Materyal — Tarih ders ve konu materyalleri',
      'url', 'https://ogmmateryal.eba.gov.tr/dersler-cepte?ders=Tarih&sinif=9',
      'kind', 'Resmî eğitim materyali; başlık sınıflandırması için'
    ),
    jsonb_build_object(
      'title', 'Yenimahalle İlçe Millî Eğitim Müdürlüğü — 2025–2026 YKS konu ve soru dağılımları',
      'url', 'https://yenimahalle.meb.gov.tr/meb_iys_dosyalar/2025_11/19151058_2025ykskitapcikkonuvesorudagilimi.pdf',
      'kind', 'Resmî yerel MEB yayını; TYT/AYT başlıklarını karşılaştırmak için'
    )
  ) as sources
),
period_seed(title, slug, summary, sort_order) as (
  values
  ('Tarih ve Zaman','tarih-ve-zaman','Tarih biliminin yöntemi, zamanın taksimi ve tarihî kaynaklarla çalışma.',1),
  ('İnsanlığın İlk Dönemleri','insanligin-ilk-donemleri','İnsanlığın ilk izleri, yazının gelişimi ve ilk medeniyet havzaları.',2),
  ('Orta Çağ''da Dünya','orta-cagda-dunya','Orta Çağ''da siyasi yapılar, ekonomi, ticaret ve askerî düzen.',3),
  ('İlk ve Orta Çağlarda Türk Dünyası','ilk-ve-orta-caglarda-turk-dunyasi','Türk toplulukları, bozkır hayatı, devlet yapıları ve çevre toplumlarla ilişkiler.',4),
  ('İslam Medeniyetinin Doğuşu','islam-medeniyetinin-dogusu','İslamiyet''in doğuşu, yayılışı ve ilk İslam devletleri.',5),
  ('Türklerin İslamiyet''i Kabulü ve İlk Türk-İslam Devletleri','ilk-turk-islam-devletleri','Türklerin İslamiyet''i kabulü ve Türk-İslam devletlerinin siyasi, sosyal ve kültürel yapısı.',6),
  ('Yerleşme ve Devletleşme Sürecinde Selçuklu Türkiyesi','selcuklu-turkiyesi','Anadolu''da Türk yerleşmesi, siyasi teşekküller ve Selçuklu düzeni.',7),
  ('Beylikten Devlete Osmanlı','beylikten-devlete-osmanli','Osmanlı Beyliği''nin kuruluşu, genişlemesi ve devletleşme süreci.',8),
  ('Dünya Gücü Osmanlı','dunya-gucu-osmanli','Osmanlı''nın siyasi genişlemesi, merkez teşkilatı ve klasik dönem toplum yapısı.',9),
  ('Değişen Dünya Dengeleri Karşısında Osmanlı','degisen-dunya-dengeleri-osmanli','Osmanlı''nın değişen askerî, siyasi ve ekonomik dengelere verdiği tepkiler.',10),
  ('Değişim Çağında Avrupa ve Osmanlı','degisim-caginda-avrupa-ve-osmanli','Avrupa''daki dönüşümler ve Osmanlı''nın bu gelişmelerle ilişkisi.',11),
  ('Uluslararası İlişkilerde Denge Stratejisi','uluslararasi-iliskilerde-denge','Osmanlı''nın 18. ve 19. yüzyıllarda izlediği diplomasi ve denge siyaseti.',12),
  ('Devrimler Çağında Değişen Devlet-Toplum İlişkileri','devrimler-caginda-devlet-toplum','Devrimlerin siyasi düşünceye, toplumsal yapılara ve devlet ilişkilerine etkisi.',13),
  ('Sermaye, Emek ve Değişen Gündelik Hayat','sermaye-emek-gundelik-hayat','Sanayileşme, ekonomik dönüşüm ve 19-20. yüzyılda gündelik yaşam.',14),
  ('XX. Yüzyıl Başlarında Osmanlı','yirminci-yuzyil-baslarinda-osmanli','Osmanlı''nın son dönemi, Trablusgarp ve Balkan savaşları ile I. Dünya Savaşı.',15),
  ('Millî Mücadele','milli-mucadele','Mondros sonrasından Millî Mücadele''nin sona ermesine uzanan süreç.',16),
  ('Atatürkçülük ve Türk İnkılabı','ataturkculuk-ve-turk-inkilabi','Atatürk ilkeleri, siyasi, hukuki, toplumsal, kültürel ve ekonomik dönüşümler.',17),
  ('Atatürk Dönemi Türk Dış Politikası','ataturk-donemi-dis-politika','Cumhuriyet''in kuruluş yıllarında dış politika ve uluslararası ilişkiler.',18),
  ('II. Dünya Savaşı Sürecinde Türkiye ve Dünya','ikinci-dunya-savasi-ve-turkiye','II. Dünya Savaşı''nın genel seyri ve Türkiye''nin savaş yıllarındaki politikası.',19)
)
insert into public.history_periods
  (title, slug, summary, sort_order, sources, source_verified, needs_review, published)
select p.title, p.slug, p.summary, p.sort_order, s.sources, false, true, false
from period_seed p cross join source_set s
on conflict (slug) do nothing;

with source_set as (
  select jsonb_build_array(
    jsonb_build_object('title','OGM Materyal — Tarih ders ve konu materyalleri','url','https://ogmmateryal.eba.gov.tr/dersler-cepte?ders=Tarih&sinif=9','kind','Resmî eğitim materyali; konu başlığı için'),
    jsonb_build_object('title','Yenimahalle İlçe Millî Eğitim Müdürlüğü — 2025–2026 YKS konu ve soru dağılımları','url','https://yenimahalle.meb.gov.tr/meb_iys_dosyalar/2025_11/19151058_2025ykskitapcikkonuvesorudagilimi.pdf','kind','Resmî yerel MEB yayını; sınav başlıklarını karşılaştırmak için')
  ) as sources
),
topic_seed(period_slug, title, slug, sort_order) as (
  values
  ('tarih-ve-zaman','Tarih bilimi, konusu ve yöntemi','tarih-bilimi-konusu-yontemi',1),
  ('tarih-ve-zaman','Tarihî kaynaklar ve yardımcı bilimler','tarihi-kaynaklar-yardimci-bilimler',2),
  ('tarih-ve-zaman','Takvimler ve zamanın taksimi','takvimler-zamanin-taksimi',3),
  ('insanligin-ilk-donemleri','İnsanlığın ilk izleri ve tarih öncesi dönemler','insanligin-ilk-izleri',1),
  ('insanligin-ilk-donemleri','Yazının gelişimi ve tarih çağları','yazinin-gelisimi',2),
  ('insanligin-ilk-donemleri','İlk Çağ''da başlıca medeniyet havzaları','ilk-cag-medeniyet-havzalari',3),
  ('insanligin-ilk-donemleri','İlk Çağ''da hukuk ve siyasi organizasyonlar','ilk-cag-hukuk-ve-siyasi-yapilar',4),
  ('orta-cagda-dunya','Orta Çağ''da siyasi yapılar','orta-cag-siyasi-yapilar',1),
  ('orta-cagda-dunya','Orta Çağ''da ekonomi, tarım ve ticaret','orta-cag-ekonomi-ve-ticaret',2),
  ('orta-cagda-dunya','Orta Çağ''da ordu ve savaş düzeni','orta-cag-ordu-ve-savas',3),
  ('ilk-ve-orta-caglarda-turk-dunyasi','Avrasya''da ilk Türk izleri ve Türk adının kullanımı','avrasya-ilk-turk-izleri',1),
  ('ilk-ve-orta-caglarda-turk-dunyasi','Asya Hun, Kök Türk ve Uygur devletleri','ilk-turk-devletleri',2),
  ('ilk-ve-orta-caglarda-turk-dunyasi','Bozkır kültüründe yaşam ve devlet anlayışı','bozkir-kulturunde-yasam',3),
  ('ilk-ve-orta-caglarda-turk-dunyasi','Kavimler Göçü ve sonuçları','kavimler-gocu-sonuclari',4),
  ('islam-medeniyetinin-dogusu','İslamiyet''in doğuşu ve yayılışı','islamiyetin-dogusu-yayilisi',1),
  ('islam-medeniyetinin-dogusu','Emevîler ve Abbâsîler','emeviler-abbasiler',2),
  ('islam-medeniyetinin-dogusu','Abbâsî Devleti ve Türkler','abbasiler-ve-turkler',3),
  ('ilk-turk-islam-devletleri','Türklerin İslamiyet''i kabulü','turklerin-islamiyeti-kabulu',1),
  ('ilk-turk-islam-devletleri','Karahanlılar ve Gazneliler','karahanlilar-gazneliler',2),
  ('ilk-turk-islam-devletleri','Büyük Selçuklu Devleti','buyuk-selcuklu-devleti',3),
  ('selcuklu-turkiyesi','Anadolu''da ilk Türk siyasi teşekkülleri','anadoluda-ilk-turk-siyasi-teskilatlari',1),
  ('selcuklu-turkiyesi','Türkiye Selçuklu Devleti','turkiye-selcuklu-devleti',2),
  ('selcuklu-turkiyesi','Anadolu''da ticaret yolları ve ekonomik hayat','anadolu-ticaret-yollari',3),
  ('beylikten-devlete-osmanli','Osmanlı-Bizans ilişkileri ve kuruluş siyaseti','osmanli-bizans-iliskileri',1),
  ('beylikten-devlete-osmanli','Osmanlı''nın kuruluş süreci ve devletleşme','osmanli-kurulus-sureci',2),
  ('beylikten-devlete-osmanli','İstanbul''un Fethi ve sonuçları','istanbulun-fethi',3),
  ('dunya-gucu-osmanli','Osmanlı''nın dünya gücü hâline gelmesi','osmanlinin-dunya-gucu-olmasi',1),
  ('dunya-gucu-osmanli','Osmanlı merkez teşkilatı ve yönetim','osmanli-merkez-teskilati',2),
  ('dunya-gucu-osmanli','Klasik dönem Osmanlı toplum yapısı','klasik-donem-osmanli-toplum-yapisi',3),
  ('degisen-dunya-dengeleri-osmanli','Osmanlı''da değişim, ıslahat ve yenileşme','osmanlida-degisim-islahat',1),
  ('degisim-caginda-avrupa-ve-osmanli','Avrupa''da bilimsel ve düşünsel dönüşüm','avrupada-degisim',1),
  ('degisim-caginda-avrupa-ve-osmanli','Sanayi ve Fransız Devrimlerinin etkileri','sanayi-fransiz-devrimleri',2),
  ('uluslararasi-iliskilerde-denge','Osmanlı diplomasisi ve denge siyaseti','denge-siyaseti-osmanli-diplomasisi',1),
  ('sermaye-emek-gundelik-hayat','Sanayileşme, sermaye ve emek','sanayilesme-sermaye-emek',1),
  ('yirminci-yuzyil-baslarinda-osmanli','Osmanlı''nın son döneminde siyasi gelişmeler','osmanlinin-son-donemi',1),
  ('yirminci-yuzyil-baslarinda-osmanli','I. Dünya Savaşı ve Osmanlı','birinci-dunya-savasi-osmanli',2),
  ('milli-mucadele','Mondros Ateşkes Antlaşması ve işgaller','mondros-ve-isgaller',1),
  ('milli-mucadele','Millî Mücadele''ye hazırlık dönemi','milli-mucadeleye-hazirlik',2),
  ('milli-mucadele','Millî Mücadele cepheleri ve önemli şahsiyetler','milli-mucadele-cepheleri',3),
  ('milli-mucadele','Lozan Barış Antlaşması ve Cumhuriyet''in ilanı','lozan-ve-cumhuriyetin-ilani',4),
  ('ataturkculuk-ve-turk-inkilabi','Atatürk ilkeleri','ataturk-ilkeleri',1),
  ('ataturkculuk-ve-turk-inkilabi','Siyasi, hukuki ve toplumsal inkılaplar','siyasi-hukuki-toplumsal-inkilaplar',2),
  ('ataturk-donemi-dis-politika','Atatürk dönemi dış politika gelişmeleri','ataturk-donemi-dis-politika-gelismeleri',1),
  ('ikinci-dunya-savasi-ve-turkiye','II. Dünya Savaşı yıllarında Türkiye','ikinci-dunya-savasi-yillarinda-turkiye',1)
)
insert into public.history_topics
  (period_id, title, slug, summary, lesson_content, exam_notes, sort_order, sources, source_verified, needs_review, published)
select p.id, t.title, t.slug, '', '', '', t.sort_order, s.sources, false, true, false
from topic_seed t
join public.history_periods p on p.slug = t.period_slug
cross join source_set s
on conflict (slug) do nothing;

commit;
