update public.questions
set body = 'Tevfik Fikret’in II. Abdülhamid dönemi İstanbul’unu sis imgesi üzerinden eleştirdiği şiir hangisidir?',
    option_a = 'Sis',
    option_b = 'Elhân-ı Şitâ',
    option_c = 'O Belde',
    option_d = 'Han Duvarları',
    option_e = 'Kin',
    correct_option = 'A',
    explanation = 'Tevfik Fikret, “Sis” şiirinde II. Abdülhamid dönemi İstanbul’unu ve dönemin baskıcı atmosferini sis imgesi üzerinden eleştirir.',
    source_title = 'TDV İslâm Ansiklopedisi – Tevfik Fikret',
    source_url = 'https://islamansiklopedisi.org.tr/tevfik-fikret',
    difficulty = 'hard'::public.difficulty,
    source_verified = true,
    needs_review = false,
    published = true,
    reviewed_at = now()
where id = '4d168e81-d616-4aee-8b36-179c9dcbc27b'::uuid;
