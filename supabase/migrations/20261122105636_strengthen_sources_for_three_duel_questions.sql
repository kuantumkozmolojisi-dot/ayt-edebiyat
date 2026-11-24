update public.questions
set source_title = 'MEB K12 – Göç Destanı (Uygur)',
    source_url = 'https://burakbora.meb.k12.tr/meb_iys_dosyalar/34/14/218336/dosyalar/2020_11/20104714_Batuhan_Konukcu_-_Eski_Dunya_-_Burak_Bora_compressed_1.pdf'
where id = 'f73c89c7-2649-4d2c-8556-a83a0e4d3ffa'::uuid;

update public.questions
set source_title = 'TDV İslâm Ansiklopedisi – Fecr-i Âti',
    source_url = 'https://islamansiklopedisi.org.tr/fecr-i-ati'
where id = '613f0d3f-54db-4798-8860-b7e630e34f2e'::uuid;

update public.questions
set source_title = 'Türk Edebiyatı İsimler Sözlüğü (TEİS) – Refik Halit Karay',
    source_url = 'https://teis.yesevi.edu.tr/madde-detay/karay-refik-halit'
where id = '040c4532-dd8c-4541-9263-ed1a9f435869'::uuid;

update public.questions
set body = 'Fecr-i Âti beyannamesini imzalayan Emin Bülent Serdaroğlu’nun millî duyarlığı belirginleştiren şiiri hangisidir?',
    explanation = 'Emin Bülent Serdaroğlu Fecr-i Âti beyannamesinin imzacıları arasındadır. “Kin” şiiri, Victor Hugo’ya karşı yazılmış millî duyarlığı öne çıkaran şiiridir.',
    source_title = 'EBA – Fecr-i Âti Dönemi Türk Edebiyatının Sanatçıları',
    source_url = 'https://img.eba.gov.tr/240/531/603/c09/f08/754/8c6/8ea/581/b72/67a/dbf/a1f/bfe/001/240531603c09f087548c68ea581b7267adbfa1fbfe001.pdf?name=lys+edebiyat+bilgileri.pdf'
where id = 'd81d711d-0b1c-4d2b-88e1-271defbe16da'::uuid;
