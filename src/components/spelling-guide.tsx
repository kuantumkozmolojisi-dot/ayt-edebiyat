"use client";

import { useMemo, useState } from "react";
import { Search, Check, X, BookOpen, Sparkles, ExternalLink, BookText, ListChecks } from "lucide-react";

type WordEntry = {
  commonWrong: string;
  correct: string;
  category: "Sık karıştırılan" | "Bitişik / ayrı" | "Anlam ayrımı";
  explanation: string;
  example: string;
};
type RuleEntry = {
  id: string;
  category: string;
  title: string;
  summary: string;
  examples: string[];
  note: string;
};
type ViewMode = "words" | "rules";

const wordEntries: WordEntry[] = [
  {
    "commonWrong": "Acenta",
    "correct": "Acente",
    "category": "Sık karıştırılan",
    "explanation": "Aracılık veya temsil işi yapan işletme için doğru biçim acentedir.",
    "example": "Bir seyahat acentesiyle görüştük."
  },
  {
    "commonWrong": "Aferim",
    "correct": "Aferin",
    "category": "Sık karıştırılan",
    "explanation": "Övgü bildiren ünlem n ile yazılır.",
    "example": "Aferin, soruyu doğru çözdün."
  },
  {
    "commonWrong": "Ahçı",
    "correct": "Aşçı",
    "category": "Sık karıştırılan",
    "explanation": "Yemek pişirmeyi meslek edinen kişi aşçı biçiminde yazılır.",
    "example": "Aşçı yeni menüyü hazırladı."
  },
  {
    "commonWrong": "Akapunktur",
    "correct": "Akupunktur",
    "category": "Sık karıştırılan",
    "explanation": "Tedavi yönteminin adı akupunkturdur.",
    "example": "Akupunktur hakkında bilgi aldı."
  },
  {
    "commonWrong": "Aliminyum",
    "correct": "Alüminyum",
    "category": "Sık karıştırılan",
    "explanation": "Element adı alüminyum biçimindedir.",
    "example": "Alüminyum hafif bir metaldir."
  },
  {
    "commonWrong": "Allerji",
    "correct": "Alerji",
    "category": "Sık karıştırılan",
    "explanation": "Türkçedeki standart yazım alerjidir.",
    "example": "Bahar aylarında alerjisi artıyor."
  },
  {
    "commonWrong": "Antreman",
    "correct": "Antrenman",
    "category": "Sık karıştırılan",
    "explanation": "Spor çalışması anlamındaki kelime antrenmandır.",
    "example": "Takım antrenmana erken başladı."
  },
  {
    "commonWrong": "Apandist",
    "correct": "Apandisit",
    "category": "Sık karıştırılan",
    "explanation": "Organ ve hastalık adı apandisittir.",
    "example": "Apandisit belirtilerini araştırdı."
  },
  {
    "commonWrong": "Aptes",
    "correct": "Abdest",
    "category": "Sık karıştırılan",
    "explanation": "Dinî temizlik için kullanılan kelime abdesttir.",
    "example": "Abdest aldıktan sonra derse geçti."
  },
  {
    "commonWrong": "Arasıra",
    "correct": "Ara sıra",
    "category": "Bitişik / ayrı",
    "explanation": "Bu zarf ayrı yazılır.",
    "example": "Ara sıra kitapçıya uğrarım."
  },
  {
    "commonWrong": "Asvalt",
    "correct": "Asfalt",
    "category": "Sık karıştırılan",
    "explanation": "Yol kaplamasının adı asfalt biçimindedir.",
    "example": "Yol yeni asfaltlandı."
  },
  {
    "commonWrong": "Atmış",
    "correct": "Altmış",
    "category": "Sık karıştırılan",
    "explanation": "60 sayısı altmış biçiminde yazılır.",
    "example": "Altmış soruyu tamamladı."
  },
  {
    "commonWrong": "Azerbeycan",
    "correct": "Azerbaycan",
    "category": "Sık karıştırılan",
    "explanation": "Ülke adı Azerbaycan biçimindedir.",
    "example": "Azerbaycan'a seyahat etti."
  },
  {
    "commonWrong": "Baya",
    "correct": "Bayağı",
    "category": "Sık karıştırılan",
    "explanation": "“Oldukça, epey” anlamında bayağı kullanılır.",
    "example": "Bugün bayağı yoruldum."
  },
  {
    "commonWrong": "Beyenmek",
    "correct": "Beğenmek",
    "category": "Sık karıştırılan",
    "explanation": "Fiil ğ ile yazılır.",
    "example": "Bu kitabı çok beğendim."
  },
  {
    "commonWrong": "Bir çok",
    "correct": "Birçok",
    "category": "Bitişik / ayrı",
    "explanation": "Belirsizlik bildiren birçok bitişik yazılır.",
    "example": "Birçok öğrenci denemeye katıldı."
  },
  {
    "commonWrong": "Bir kaç",
    "correct": "Birkaç",
    "category": "Bitişik / ayrı",
    "explanation": "Belirsizlik bildiren birkaç bitişik yazılır.",
    "example": "Birkaç gün sonra görüşürüz."
  },
  {
    "commonWrong": "Birşey",
    "correct": "Bir şey",
    "category": "Bitişik / ayrı",
    "explanation": "Şey sözcüğü bu kullanımda ayrı yazılır.",
    "example": "Sana bir şey soracağım."
  },
  {
    "commonWrong": "Bu gün",
    "correct": "Bugün",
    "category": "Bitişik / ayrı",
    "explanation": "Zaman bildiren bugün bitişik yazılır.",
    "example": "Bugün Türkçe çalışacağım."
  },
  {
    "commonWrong": "Burda",
    "correct": "Burada",
    "category": "Sık karıştırılan",
    "explanation": "Standart yazım burada biçimindedir.",
    "example": "Burada seni bekleyeceğim."
  },
  {
    "commonWrong": "Çukulata",
    "correct": "Çikolata",
    "category": "Sık karıştırılan",
    "explanation": "Yiyecek adı çikolata biçimindedir.",
    "example": "Bir parça çikolata yedi."
  },
  {
    "commonWrong": "Çünki",
    "correct": "Çünkü",
    "category": "Sık karıştırılan",
    "explanation": "Bağlaç çünkü ü ile yazılır.",
    "example": "Gelmedim çünkü hastaydım."
  },
  {
    "commonWrong": "Dakka",
    "correct": "Dakika",
    "category": "Sık karıştırılan",
    "explanation": "Zaman birimi dakika biçimindedir.",
    "example": "Beş dakika bekledi."
  },
  {
    "commonWrong": "Diil",
    "correct": "Değil",
    "category": "Sık karıştırılan",
    "explanation": "Olumsuzluk bildiren kelime değil biçimindedir.",
    "example": "Bu cevap doğru değil."
  },
  {
    "commonWrong": "Dinazor",
    "correct": "Dinozor",
    "category": "Sık karıştırılan",
    "explanation": "Hayvan adı dinozor biçimindedir.",
    "example": "Dinozor fosillerini inceledi."
  },
  {
    "commonWrong": "Dolayısıyle",
    "correct": "Dolayısıyla",
    "category": "Sık karıştırılan",
    "explanation": "Bağlayıcı zarf dolayısıyla biçimindedir.",
    "example": "Dolayısıyla yeniden denemeliyiz."
  },
  {
    "commonWrong": "Döküman",
    "correct": "Doküman",
    "category": "Sık karıştırılan",
    "explanation": "Belge anlamındaki kelimenin ilk ünlüsü o'dur.",
    "example": "Dokümanı bilgisayara kaydetti."
  },
  {
    "commonWrong": "Dövüz",
    "correct": "Döviz",
    "category": "Sık karıştırılan",
    "explanation": "Yabancı ülke parası veya kambiyo anlamındaki kelime dövizdir.",
    "example": "Döviz kurunu kontrol etti."
  },
  {
    "commonWrong": "Düblaj",
    "correct": "Dublaj",
    "category": "Sık karıştırılan",
    "explanation": "Seslendirme işleminin adı dublajdır.",
    "example": "Filmin dublajı başarılıydı."
  },
  {
    "commonWrong": "Eksoz",
    "correct": "Egzoz",
    "category": "Sık karıştırılan",
    "explanation": "Motor gazlarının atıldığı bölüm egzozdur.",
    "example": "Aracın egzozu kontrol edildi."
  },
  {
    "commonWrong": "Ehemniyet",
    "correct": "Ehemmiyet",
    "category": "Sık karıştırılan",
    "explanation": "Önem anlamındaki kelimede çift m bulunur.",
    "example": "Bu konuya büyük ehemmiyet veriyor."
  },
  {
    "commonWrong": "Enstantene",
    "correct": "Enstantane",
    "category": "Sık karıştırılan",
    "explanation": "Fotoğrafçılıkta anlık görüntü enstantane olarak adlandırılır.",
    "example": "Fotoğrafın enstantanesi değiştirildi."
  },
  {
    "commonWrong": "Erezyon",
    "correct": "Erozyon",
    "category": "Sık karıştırılan",
    "explanation": "Toprağın aşınması erozyon biçiminde yazılır.",
    "example": "Erozyon tarım alanlarını etkiliyor."
  },
  {
    "commonWrong": "Espiri",
    "correct": "Espri",
    "category": "Sık karıştırılan",
    "explanation": "Nükte anlamındaki kelime espridir.",
    "example": "Yerinde bir espri yaptı."
  },
  {
    "commonWrong": "Eşortman",
    "correct": "Eşofman",
    "category": "Sık karıştırılan",
    "explanation": "Spor giysisinin doğru yazımı eşofmandır.",
    "example": "Eşofmanını giyip yürüyüşe çıktı."
  },
  {
    "commonWrong": "Ezzane",
    "correct": "Eczane",
    "category": "Sık karıştırılan",
    "explanation": "İlaç satılan yer eczane biçiminde yazılır.",
    "example": "Nöbetçi eczaneyi buldu."
  },
  {
    "commonWrong": "Filim",
    "correct": "Film",
    "category": "Sık karıştırılan",
    "explanation": "Sinema yapıtı film biçiminde yazılır.",
    "example": "Akşam bir film izledik."
  },
  {
    "commonWrong": "Florasan",
    "correct": "Floresan",
    "category": "Sık karıştırılan",
    "explanation": "Aydınlatma türünün adı floresandır.",
    "example": "Floresan lamba değiştirildi."
  },
  {
    "commonWrong": "Fortmanto",
    "correct": "Portmanto",
    "category": "Sık karıştırılan",
    "explanation": "Giysi ve eşya asılan mobilya portmantodur.",
    "example": "Montunu portmantoya astı."
  },
  {
    "commonWrong": "Gardolap",
    "correct": "Gardırop",
    "category": "Sık karıştırılan",
    "explanation": "Giysi dolabı gardırop biçiminde yazılır.",
    "example": "Gardırobunu düzenledi."
  },
  {
    "commonWrong": "Genede",
    "correct": "Gene de",
    "category": "Bitişik / ayrı",
    "explanation": "“Buna rağmen” anlamındaki gene de ayrı yazılır.",
    "example": "Yoruldu gene de çalıştı."
  },
  {
    "commonWrong": "Göz yaşı",
    "correct": "Gözyaşı",
    "category": "Bitişik / ayrı",
    "explanation": "Anlamca kalıplaşmış bu birleşik kelime bitişik yazılır.",
    "example": "Gözyaşlarını sildi."
  },
  {
    "commonWrong": "Grayder",
    "correct": "Greyder",
    "category": "Sık karıştırılan",
    "explanation": "Yol yapım makinesinin adı greyderdir.",
    "example": "Greyder yolu düzeltti."
  },
  {
    "commonWrong": "Halısinasyon",
    "correct": "Halüsinasyon",
    "category": "Sık karıştırılan",
    "explanation": "Gerçekte olmayan algı halüsinasyon biçiminde yazılır.",
    "example": "İlaçların yan etkileri arasında halüsinasyon olabilir."
  },
  {
    "commonWrong": "Haparlör",
    "correct": "Hoparlör",
    "category": "Sık karıştırılan",
    "explanation": "Ses yükseltme aygıtının adı hoparlördür.",
    "example": "Hoparlörün sesini kıstı."
  },
  {
    "commonWrong": "Hergün",
    "correct": "Her gün",
    "category": "Bitişik / ayrı",
    "explanation": "Her sözcüğü gün ile ayrı yazılır.",
    "example": "Her gün paragraf çözüyorum."
  },
  {
    "commonWrong": "Herkez",
    "correct": "Herkes",
    "category": "Sık karıştırılan",
    "explanation": "Bütün kişiler anlamındaki kelime s ile biter.",
    "example": "Herkes toplantıya katıldı."
  },
  {
    "commonWrong": "Herşey",
    "correct": "Her şey",
    "category": "Bitişik / ayrı",
    "explanation": "Her ve şey ayrı yazılır.",
    "example": "Her şey zamanla düzelecek."
  },
  {
    "commonWrong": "Herhangibir",
    "correct": "Herhangi bir",
    "category": "Bitişik / ayrı",
    "explanation": "Herhangi bitişik, bir ayrı yazılır.",
    "example": "Herhangi bir kitabı seçebilirsin."
  },
  {
    "commonWrong": "İddaa",
    "correct": "İddia",
    "category": "Sık karıştırılan",
    "explanation": "Sav veya ileri sürülen düşünce iddia biçiminde yazılır.",
    "example": "Bu iddia kanıtlanmadı."
  },
  {
    "commonWrong": "İllizyon",
    "correct": "İllüzyon",
    "category": "Sık karıştırılan",
    "explanation": "Göz yanıltma veya yanılsama anlamındaki kelime illüzyondur.",
    "example": "Sahnedeki illüzyon şaşırtıcıydı."
  },
  {
    "commonWrong": "İmtahan",
    "correct": "İmtihan",
    "category": "Sık karıştırılan",
    "explanation": "Sınav anlamındaki kelime imtihandır.",
    "example": "İmtihan için tekrar yaptı."
  },
  {
    "commonWrong": "İnsiyatif",
    "correct": "İnisiyatif",
    "category": "Sık karıştırılan",
    "explanation": "Ön alma veya karar verme yetkisi inisiyatif biçiminde yazılır.",
    "example": "İnisiyatif kullanması gerekti."
  },
  {
    "commonWrong": "Kalörüfer",
    "correct": "Kalorifer",
    "category": "Sık karıştırılan",
    "explanation": "Isıtma sistemi kalorifer biçiminde yazılır.",
    "example": "Kalorifer bu kış erken yandı."
  },
  {
    "commonWrong": "Karnıbahar",
    "correct": "Karnabahar",
    "category": "Sık karıştırılan",
    "explanation": "Sebze adı karnabahar biçiminde yazılır.",
    "example": "Karnabahar yemeği hazırladı."
  },
  {
    "commonWrong": "Kitapevi",
    "correct": "Kitabevi",
    "category": "Sık karıştırılan",
    "explanation": "Kitap satılan yer kitabevi biçiminde yazılır.",
    "example": "Yeni açılan kitabevine uğradı."
  },
  {
    "commonWrong": "Komidin",
    "correct": "Komodin",
    "category": "Sık karıştırılan",
    "explanation": "Yatak yanı küçük dolap komodin biçiminde yazılır.",
    "example": "Lambayı komodinin üzerine koydu."
  },
  {
    "commonWrong": "Kontür",
    "correct": "Kontör",
    "category": "Sık karıştırılan",
    "explanation": "Telefon kredisi anlamındaki kelime kontördür.",
    "example": "Telefonuna kontör yükledi."
  },
  {
    "commonWrong": "Kurdale",
    "correct": "Kurdele",
    "category": "Sık karıştırılan",
    "explanation": "Süsleme şeridi kurdele biçiminde yazılır.",
    "example": "Hediyeyi kurdeleyle bağladı."
  },
  {
    "commonWrong": "Labaratuvar",
    "correct": "Laboratuvar",
    "category": "Sık karıştırılan",
    "explanation": "Bilimsel deney yapılan yer laboratuvar biçiminde yazılır.",
    "example": "Laboratuvarda deney yaptı."
  },
  {
    "commonWrong": "Lavoba",
    "correct": "Lavabo",
    "category": "Sık karıştırılan",
    "explanation": "El yıkama yeri lavabo biçiminde yazılır.",
    "example": "Lavaboyu temizledi."
  },
  {
    "commonWrong": "Laylon",
    "correct": "Naylon",
    "category": "Sık karıştırılan",
    "explanation": "Sentetik malzemenin adı naylondur.",
    "example": "Naylon poşet kullanmadı."
  },
  {
    "commonWrong": "Mahçup",
    "correct": "Mahcup",
    "category": "Sık karıştırılan",
    "explanation": "Utanmış veya sıkılmış anlamındaki kelime mahcuptur.",
    "example": "Övgüler karşısında mahcup oldu."
  },
  {
    "commonWrong": "Mahfolmak",
    "correct": "Mahvolmak",
    "category": "Sık karıştırılan",
    "explanation": "Yok olmak, kötü duruma düşmek anlamındaki fiil mahvolmaktır.",
    "example": "Planları bir anda mahvoldu."
  },
  {
    "commonWrong": "Malesef",
    "correct": "Maalesef",
    "category": "Sık karıştırılan",
    "explanation": "Üzüntü bildiren kelime iki a ile yazılır.",
    "example": "Maalesef bugün gelemiyorum."
  },
  {
    "commonWrong": "Maydonoz",
    "correct": "Maydanoz",
    "category": "Sık karıştırılan",
    "explanation": "Bitkinin adı maydanoz biçimindedir.",
    "example": "Salataya maydanoz ekledi."
  },
  {
    "commonWrong": "Melemen",
    "correct": "Menemen",
    "category": "Sık karıştırılan",
    "explanation": "Yemek adı menemen biçiminde yazılır.",
    "example": "Kahvaltıda menemen yaptı."
  },
  {
    "commonWrong": "Melhem",
    "correct": "Merhem",
    "category": "Sık karıştırılan",
    "explanation": "Cilde sürülen ilaç türü merhemdir.",
    "example": "Yaraya merhem sürdü."
  },
  {
    "commonWrong": "Menejer",
    "correct": "Menajer",
    "category": "Sık karıştırılan",
    "explanation": "Sanatçı veya sporcu temsilcisi menajer biçiminde yazılır.",
    "example": "Menajeriyle görüştü."
  },
  {
    "commonWrong": "Meteroloji",
    "correct": "Meteoroloji",
    "category": "Sık karıştırılan",
    "explanation": "Hava olaylarını inceleyen bilim meteorolojidir.",
    "example": "Meteoroloji yağış uyarısı yayımladı."
  },
  {
    "commonWrong": "Mobilye",
    "correct": "Mobilya",
    "category": "Sık karıştırılan",
    "explanation": "Ev eşyaları genel adı mobilyadır.",
    "example": "Yeni mobilya aldı."
  },
  {
    "commonWrong": "Muhattap",
    "correct": "Muhatap",
    "category": "Sık karıştırılan",
    "explanation": "Kendisine söz yöneltilen kişi muhatap biçiminde yazılır.",
    "example": "Bu konuda doğru muhatap sensin."
  },
  {
    "commonWrong": "Müsade",
    "correct": "Müsaade",
    "category": "Sık karıştırılan",
    "explanation": "İzin anlamındaki kelime müsaadedir.",
    "example": "Biraz müsaade eder misiniz?"
  },
  {
    "commonWrong": "Müstehak",
    "correct": "Müstahak",
    "category": "Sık karıştırılan",
    "explanation": "Bir şeyi hak etmiş olma anlamındaki kelime müstahaktır.",
    "example": "Bu sonucu hak etti, müstahak oldu."
  },
  {
    "commonWrong": "Mütevazi",
    "correct": "Mütevazı",
    "category": "Sık karıştırılan",
    "explanation": "Alçak gönüllü anlamındaki kelime son hecede noktasız ı ile yazılır.",
    "example": "Mütevazı bir insandır."
  },
  {
    "commonWrong": "Nacizane",
    "correct": "Naçizane",
    "category": "Sık karıştırılan",
    "explanation": "“Bendenizce, küçük bir katkı olarak” anlamındaki kelime ç ile yazılır.",
    "example": "Naçizane fikrimi paylaşayım."
  },
  {
    "commonWrong": "Nufus",
    "correct": "Nüfus",
    "category": "Sık karıştırılan",
    "explanation": "Bir yerde yaşayan insan sayısı nüfus biçiminde yazılır.",
    "example": "Şehrin nüfusu arttı."
  },
  {
    "commonWrong": "Nüfus (etki anlamında)",
    "correct": "Nüfuz",
    "category": "Anlam ayrımı",
    "explanation": "Etki, söz geçirme veya içine işleme anlamındaki kelime z ile yazılır.",
    "example": "Bu konuda büyük nüfuzu var."
  },
  {
    "commonWrong": "Orjinal",
    "correct": "Orijinal",
    "category": "Sık karıştırılan",
    "explanation": "Özgün veya aslına uygun anlamındaki kelimede i harfi korunur.",
    "example": "Orijinal belgeyi sakladı."
  },
  {
    "commonWrong": "Orjin",
    "correct": "Orijin",
    "category": "Sık karıştırılan",
    "explanation": "Başlangıç veya köken anlamındaki kelime orijin biçimindedir.",
    "example": "Grafiğin orijini gösterildi."
  },
  {
    "commonWrong": "Palyanço",
    "correct": "Palyaço",
    "category": "Sık karıştırılan",
    "explanation": "Güldürücü gösteri yapan sanatçı palyaço biçiminde yazılır.",
    "example": "Palyaço çocukları güldürdü."
  },
  {
    "commonWrong": "Panaroma",
    "correct": "Panorama",
    "category": "Sık karıştırılan",
    "explanation": "Geniş çevre görünüşü panorama biçiminde yazılır.",
    "example": "Tepeden güzel bir panorama görünüyordu."
  },
  {
    "commonWrong": "Parantes",
    "correct": "Parantez",
    "category": "Sık karıştırılan",
    "explanation": "Ayraç anlamındaki kelime parantez biçiminde yazılır.",
    "example": "Açıklamayı parantez içinde verdi."
  },
  {
    "commonWrong": "Patatez",
    "correct": "Patates",
    "category": "Sık karıştırılan",
    "explanation": "Sebze adı patates biçiminde yazılır.",
    "example": "Patatesleri fırına verdi."
  },
  {
    "commonWrong": "Poaça",
    "correct": "Poğaça",
    "category": "Sık karıştırılan",
    "explanation": "Hamur işi adı poğaça biçiminde yazılır.",
    "example": "Fırından poğaça aldı."
  },
  {
    "commonWrong": "Rakkam",
    "correct": "Rakam",
    "category": "Sık karıştırılan",
    "explanation": "Sayıları yazmaya yarayan işaret rakamdır.",
    "example": "Rakamları dikkatle kontrol etti."
  },
  {
    "commonWrong": "Randevü",
    "correct": "Randevu",
    "category": "Sık karıştırılan",
    "explanation": "Görüşmek için belirlenen zaman randevu biçiminde yazılır.",
    "example": "Doktordan randevu aldı."
  },
  {
    "commonWrong": "Rütuş",
    "correct": "Rötuş",
    "category": "Sık karıştırılan",
    "explanation": "Düzeltme veya son dokunuş anlamındaki kelime rötuştur.",
    "example": "Fotoğrafa küçük bir rötuş yaptı."
  },
  {
    "commonWrong": "Sezeryan",
    "correct": "Sezaryen",
    "category": "Sık karıştırılan",
    "explanation": "Doğum yöntemi adı sezaryen biçiminde yazılır.",
    "example": "Sezaryen hakkında bilgi aldı."
  },
  {
    "commonWrong": "Slagon",
    "correct": "Slogan",
    "category": "Sık karıştırılan",
    "explanation": "Kısa ve çarpıcı söz slogan biçiminde yazılır.",
    "example": "Takım yeni sloganını açıkladı."
  },
  {
    "commonWrong": "Sohpet",
    "correct": "Sohbet",
    "category": "Sık karıştırılan",
    "explanation": "Karşılıklı konuşma sohbet biçiminde yazılır.",
    "example": "Akşam uzun bir sohbet ettik."
  },
  {
    "commonWrong": "Süpriz",
    "correct": "Sürpriz",
    "category": "Sık karıştırılan",
    "explanation": "Beklenmedik olay anlamındaki kelimede iki r bulunur.",
    "example": "Sana küçük bir sürprizim var."
  },
  {
    "commonWrong": "Şarter",
    "correct": "Şalter",
    "category": "Sık karıştırılan",
    "explanation": "Elektrik devresini açıp kapayan aygıt şalterdir.",
    "example": "Şalteri indirdi."
  },
  {
    "commonWrong": "Şarz",
    "correct": "Şarj",
    "category": "Sık karıştırılan",
    "explanation": "Bataryaya enerji yükleme işlemi şarj biçiminde yazılır.",
    "example": "Telefonun şarjı bitti."
  },
  {
    "commonWrong": "Şemşiye",
    "correct": "Şemsiye",
    "category": "Sık karıştırılan",
    "explanation": "Yağmurdan korunma aracı şemsiye biçiminde yazılır.",
    "example": "Şemsiyeni yanına al."
  },
  {
    "commonWrong": "Şevkat",
    "correct": "Şefkat",
    "category": "Sık karıştırılan",
    "explanation": "Sevgi ve acıma duygusu şefkat biçiminde yazılır.",
    "example": "Çocuğa şefkat gösterdi."
  },
  {
    "commonWrong": "Şöför",
    "correct": "Şoför",
    "category": "Sık karıştırılan",
    "explanation": "Motorlu taşıt kullanan kişi şoför biçiminde yazılır.",
    "example": "Şoför aracı dikkatle kullandı."
  },
  {
    "commonWrong": "Şuan",
    "correct": "Şu an",
    "category": "Bitişik / ayrı",
    "explanation": "Zaman bildiren şu an ayrı yazılır.",
    "example": "Şu an müsait değilim."
  },
  {
    "commonWrong": "Taktir (değer verme anlamında)",
    "correct": "Takdir",
    "category": "Anlam ayrımı",
    "explanation": "Beğenme ve değer verme anlamındaki kelime takdirdir.",
    "example": "Çabasını takdir etti."
  },
  {
    "commonWrong": "Tastik",
    "correct": "Tasdik",
    "category": "Sık karıştırılan",
    "explanation": "Onaylama anlamındaki kelime tasdik biçiminde yazılır.",
    "example": "Belge tasdik edildi."
  },
  {
    "commonWrong": "Tatanoz",
    "correct": "Tetanos",
    "category": "Sık karıştırılan",
    "explanation": "Hastalık adı tetanos biçiminde yazılır.",
    "example": "Tetanos aşısını yaptırdı."
  },
  {
    "commonWrong": "Tenefüs",
    "correct": "Teneffüs",
    "category": "Sık karıştırılan",
    "explanation": "Ders arası anlamındaki kelime çift f ile yazılır.",
    "example": "Teneffüste bahçeye çıktı."
  },
  {
    "commonWrong": "Tiskinmek",
    "correct": "Tiksinmek",
    "category": "Sık karıştırılan",
    "explanation": "İğrenme duymak anlamındaki fiil tiksinmektir.",
    "example": "Bu kokudan tiksindi."
  },
  {
    "commonWrong": "Traş",
    "correct": "Tıraş",
    "category": "Sık karıştırılan",
    "explanation": "Saç veya sakal kesme işlemi tıraş biçiminde yazılır.",
    "example": "Tıraş oldu."
  },
  {
    "commonWrong": "Tualet",
    "correct": "Tuvalet",
    "category": "Sık karıştırılan",
    "explanation": "Kelimenin doğru yazımı tuvalettir.",
    "example": "Tuvalet nerede?"
  },
  {
    "commonWrong": "Ünvan",
    "correct": "Unvan",
    "category": "Sık karıştırılan",
    "explanation": "Meslek veya görev adı unvan biçiminde yazılır.",
    "example": "Yeni unvanını duyurdu."
  },
  {
    "commonWrong": "Vejeteryan",
    "correct": "Vejetaryen",
    "category": "Sık karıştırılan",
    "explanation": "Et yemeyen kişi için kullanılan kelime vejetaryendir.",
    "example": "Vejetaryen menüyü seçti."
  },
  {
    "commonWrong": "Veleybol",
    "correct": "Voleybol",
    "category": "Sık karıştırılan",
    "explanation": "Spor dalının adı voleybol biçiminde yazılır.",
    "example": "Voleybol maçını izledik."
  },
  {
    "commonWrong": "Yalnış",
    "correct": "Yanlış",
    "category": "Sık karıştırılan",
    "explanation": "Doğru olmayan anlamındaki kelime yanlış biçimindedir.",
    "example": "Yanlış cevabı yeniden inceledi."
  },
  {
    "commonWrong": "Yanyana",
    "correct": "Yan yana",
    "category": "Bitişik / ayrı",
    "explanation": "İkileme ayrı yazılır.",
    "example": "Yan yana oturdular."
  },
  {
    "commonWrong": "Yinede",
    "correct": "Yine de",
    "category": "Bitişik / ayrı",
    "explanation": "Bağlaç olan de ayrı yazılır.",
    "example": "Yine de denemeye katıldı."
  },
  {
    "commonWrong": "Zerafet",
    "correct": "Zarafet",
    "category": "Sık karıştırılan",
    "explanation": "İncelik ve naziklik anlamındaki kelime zarafet biçiminde yazılır.",
    "example": "Zarafetiyle dikkat çekti."
  },
  {
    "commonWrong": "Klavuz",
    "correct": "Kılavuz",
    "category": "Sık karıştırılan",
    "explanation": "Yol gösteren kaynak veya kişi kılavuz biçiminde yazılır.",
    "example": "Kılavuzu dikkatle okudu."
  },
  {
    "commonWrong": "Kiprik",
    "correct": "Kirpik",
    "category": "Sık karıştırılan",
    "explanation": "Göz kapağındaki kılların adı kirpiktir.",
    "example": "Gözüne kirpik kaçtı."
  },
  {
    "commonWrong": "Makina",
    "correct": "Makine",
    "category": "Sık karıştırılan",
    "explanation": "Standart yazım makinedir.",
    "example": "Makine düzenli çalışıyor."
  },
  {
    "commonWrong": "Meyva",
    "correct": "Meyve",
    "category": "Sık karıştırılan",
    "explanation": "Yenilen bitki ürünü meyve biçiminde yazılır.",
    "example": "Günde bir meyve yiyor."
  },
  {
    "commonWrong": "Pantalon",
    "correct": "Pantolon",
    "category": "Sık karıştırılan",
    "explanation": "Giysi adı pantolon biçiminde yazılır.",
    "example": "Pantolonunu ütüledi."
  },
  {
    "commonWrong": "Sandoviç",
    "correct": "Sandviç",
    "category": "Sık karıştırılan",
    "explanation": "Ekmek arasına hazırlanan yiyecek sandviçtir.",
    "example": "Öğle yemeğinde sandviç yedi."
  },
  {
    "commonWrong": "Kıravat",
    "correct": "Kravat",
    "category": "Sık karıştırılan",
    "explanation": "Boyna takılan giysi aksesuarı kravat biçiminde yazılır.",
    "example": "Kravatını düzeltti."
  },
  {
    "commonWrong": "Entellektüel",
    "correct": "Entelektüel",
    "category": "Sık karıştırılan",
    "explanation": "Düşünsel birikimi olan kişi entelektüel biçiminde yazılır.",
    "example": "Entelektüel tartışmaya katıldı."
  },
  {
    "commonWrong": "Restorant",
    "correct": "Restoran",
    "category": "Sık karıştırılan",
    "explanation": "Yemek yenen işletme restoran biçiminde yazılır.",
    "example": "Yeni restoran açıldı."
  },
  {
    "commonWrong": "Kordinasyon",
    "correct": "Koordinasyon",
    "category": "Sık karıştırılan",
    "explanation": "Eşgüdüm anlamındaki kelime koordinasyondur.",
    "example": "Ekipler arası koordinasyon sağlandı."
  },
  {
    "commonWrong": "Profösör",
    "correct": "Profesör",
    "category": "Sık karıştırılan",
    "explanation": "Akademik unvan profesör biçiminde yazılır.",
    "example": "Profesör konferans verdi."
  },
  {
    "commonWrong": "Hastahane",
    "correct": "Hastane",
    "category": "Sık karıştırılan",
    "explanation": "Sağlık kurumu hastane biçiminde yazılır.",
    "example": "Hastane bugün çok yoğundu."
  },
  {
    "commonWrong": "Aparatif",
    "correct": "Aperitif",
    "category": "Sık karıştırılan",
    "explanation": "Yemekten önce sunulan küçük yiyecek veya içecek aperitif biçiminde yazılır.",
    "example": "Aperitif ikram edildi."
  },
  {
    "commonWrong": "Anaktar",
    "correct": "Anahtar",
    "category": "Sık karıştırılan",
    "explanation": "Kilit açmaya yarayan araç anahtar biçiminde yazılır.",
    "example": "Anahtarı masaya bıraktı."
  },
  {
    "commonWrong": "Kıral",
    "correct": "Kral",
    "category": "Sık karıştırılan",
    "explanation": "Hükümdar anlamındaki kelime kral biçiminde yazılır.",
    "example": "Kral tahta çıktı."
  },
  {
    "commonWrong": "Kaparo",
    "correct": "Kapora",
    "category": "Sık karıştırılan",
    "explanation": "Önceden verilen para veya güvence bedeli anlamındaki kelime kapora biçiminde yazılır.",
    "example": "Rezervasyon için kapora bıraktı."
  },
  {
    "commonWrong": "Antiparantez",
    "correct": "Antrparantez",
    "category": "Sık karıştırılan",
    "explanation": "Parantez arasında anlamındaki kelime antrparantez biçiminde yazılır.",
    "example": "Antrparantez bir not düşeyim."
  },
  {
    "commonWrong": "Bilader",
    "correct": "Birader",
    "category": "Sık karıştırılan",
    "explanation": "Erkek kardeş veya yakın arkadaş anlamındaki kelime birader biçiminde yazılır.",
    "example": "Birader, buraya gelir misin?"
  },
  {
    "commonWrong": "Çinekop",
    "correct": "Çinakop",
    "category": "Sık karıştırılan",
    "explanation": "Balık adı çinakop biçiminde yazılır.",
    "example": "Balıkçıdan çinakop aldı."
  },
  {
    "commonWrong": "Eşki",
    "correct": "Ekşi",
    "category": "Sık karıştırılan",
    "explanation": "Ekşi tat bildiren kelime k ile yazılır.",
    "example": "Limon ekşi bir meyvedir."
  },
  {
    "commonWrong": "Kırem",
    "correct": "Krem",
    "category": "Sık karıştırılan",
    "explanation": "Kozmetik veya ilaç türü krem biçiminde yazılır.",
    "example": "El kremi kullandı."
  },
  {
    "commonWrong": "Menapoz",
    "correct": "Menopoz",
    "category": "Sık karıştırılan",
    "explanation": "Kadınlarda üreme döneminin sona ermesiyle ilgili terim menopoz biçiminde yazılır.",
    "example": "Menopoz konusunda bilgi aldı."
  },
  {
    "commonWrong": "Meshep",
    "correct": "Mezhep",
    "category": "Sık karıştırılan",
    "explanation": "Dinî yorum ve ekol anlamındaki kelime mezhep biçiminde yazılır.",
    "example": "Mezhep tarihi üzerine okudu."
  },
  {
    "commonWrong": "Mundar",
    "correct": "Murdar",
    "category": "Sık karıştırılan",
    "explanation": "Kirli veya pis anlamındaki kelime murdar biçiminde yazılır.",
    "example": "Murdar bir su birikintisi oluşmuştu."
  },
  {
    "commonWrong": "Orda",
    "correct": "Orada",
    "category": "Sık karıştırılan",
    "explanation": "Yer bildiren kelimenin standart biçimi oradadır.",
    "example": "Orada buluşalım."
  },
  {
    "commonWrong": "Saol",
    "correct": "Sağ ol",
    "category": "Bitişik / ayrı",
    "explanation": "Teşekkür ifadesi sağ ol biçiminde ayrı yazılır.",
    "example": "Yardımın için sağ ol."
  },
  {
    "commonWrong": "Ünüversite",
    "correct": "Üniversite",
    "category": "Sık karıştırılan",
    "explanation": "Yükseköğretim kurumu üniversite biçiminde yazılır.",
    "example": "Üniversite tercihlerini araştırıyor."
  },
  {
    "commonWrong": "Yanısıra",
    "correct": "Yanı sıra",
    "category": "Bitişik / ayrı",
    "explanation": "“Bunun yanında” anlamındaki yanı sıra ayrı yazılır.",
    "example": "Derslerinin yanı sıra spor da yapıyor."
  },
  {
    "commonWrong": "Zebze",
    "correct": "Sebze",
    "category": "Sık karıştırılan",
    "explanation": "Bitkilerin yenilebilen kısımları için sebze yazılır.",
    "example": "Sebze tüketimini artırdı."
  },
  {
    "commonWrong": "Hiç bir",
    "correct": "Hiçbir",
    "category": "Bitişik / ayrı",
    "explanation": "Belirsizlik zamiri hiçbir bitişik yazılır.",
    "example": "Hiçbir soruyu boş bırakmadı."
  },
  {
    "commonWrong": "Komünükasyon",
    "correct": "Komünikasyon",
    "category": "Sık karıştırılan",
    "explanation": "İletişim anlamındaki kelime komünikasyon biçiminde yazılır.",
    "example": "Komünikasyon teknolojileri hızla gelişiyor."
  },
  {
    "commonWrong": "Muzur",
    "correct": "Muzır",
    "category": "Sık karıştırılan",
    "explanation": "Zararlı, yaramaz veya kötü etkili anlamındaki kelime muzır biçiminde yazılır.",
    "example": "Muzır bir çocuk gibi davranıyordu."
  }
];
const ruleEntries: RuleEntry[] = [
  {
    "id": "alphabet",
    "category": "Ses, harf ve alfabe",
    "title": "Türk alfabesi ve harflerin yazımı",
    "summary": "Türk alfabesi 29 harften oluşur. Büyük-küçük harf eşleşmelerini ve Türkçeye özgü I/İ ayrımını doğru kullan.",
    "examples": [
      "I → ı: ışık, ılık",
      "İ → i: incelik, İzmir",
      "Ç, Ğ, Ö, Ş, Ü harflerini atlama."
    ],
    "note": "Özel adları ve kısaltmaları yazarken büyük-küçük harf biçimini koru."
  },
  {
    "id": "sounds",
    "category": "Ses, harf ve alfabe",
    "title": "Ünlü uyumu ve eklerin yazılışı",
    "summary": "Ekler çoğu zaman kelimenin son ünlüsüne ve son sesine göre biçimlenir. Büyük ünlü uyumu kalınlık-incelik, küçük ünlü uyumu düzlük-yuvarlaklık ilişkisine dayanır.",
    "examples": [
      "kitap + -da → kitapta",
      "ev + -de → evde",
      "ağaç + -ı → ağacı",
      "burun + -u → burnu"
    ],
    "note": "Her kelime ses uyumuna eksiksiz uymaz; yerleşik istisnalar sözlükten kontrol edilir."
  },
  {
    "id": "de",
    "category": "Bazı kelime ve eklerin yazılışı",
    "title": "Bağlaç olan de / da ayrı yazılır",
    "summary": "“Dahi, bile” anlamındaki de/da ayrı yazılır; kendinden önceki kelimeye kesme işaretiyle bağlanmaz. Bağlaç asla te/ta biçimine dönüşmez.",
    "examples": [
      "Ben de geliyorum.",
      "Kitabı da okudum.",
      "Gidip de görmelisin.",
      "Ya da"
    ],
    "note": "“Evde kaldım.” cümlesindeki -de ise bulunma hâli ekidir ve bitişik yazılır."
  },
  {
    "id": "locative",
    "category": "Bazı kelime ve eklerin yazılışı",
    "title": "Bulunma hâli eki -da / -de / -ta / -te bitişik",
    "summary": "Bir yerde bulunma anlamı veren hâl eki kelimeye bitişik yazılır. Ünsüz benzeşmesi nedeniyle -ta/-te biçimi kullanılabilir.",
    "examples": [
      "okulda, evde, sınıfta, sokakta",
      "Ankara'da yaşıyor.",
      "Kitapta bu bilgi var."
    ],
    "note": "Bağlaç ve ek ayrımını anlam üzerinden yap: “Ben de” ayrı, “bende” bitişik yazılır."
  },
  {
    "id": "ki",
    "category": "Bazı kelime ve eklerin yazılışı",
    "title": "Bağlaç olan ki genellikle ayrı yazılır",
    "summary": "Cümleleri veya yargıları bağlayan ki ayrı yazılır. Kalıplaşmış bazı örnekler bitişiktir.",
    "examples": [
      "Biliyorum ki başaracaksın.",
      "Demek ki doğruymuş.",
      "Kaldı ki bunu konuştuk.",
      "Bitişik istisnalar: belki, çünkü, hâlbuki, mademki, meğerki, oysaki, sanki."
    ],
    "note": "İlgi zamiri ve sıfat yapan -ki eki bitişiktir: benimki, evdeki, dünkü."
  },
  {
    "id": "question",
    "category": "Bazı kelime ve eklerin yazılışı",
    "title": "Soru eki mı / mi / mu / mü ayrı yazılır",
    "summary": "Soru eki kendinden önceki kelimeden ayrı yazılır. Sonrasına gelen kişi veya zaman eki soru ekine bitişir.",
    "examples": [
      "Gelecek misin?",
      "Biliyor muyuz?",
      "Çocuk muyum?",
      "Gelecek miydi?",
      "Vaz mı geçtin?"
    ],
    "note": "Soru dışında pekiştirme ve bazı kalıplaşmış kullanımlarda da ayrı yazılır: Güzel mi güzel!"
  },
  {
    "id": "compound-attached",
    "category": "Birleşik kelimelerin yazılışı",
    "title": "Birleşik kelimeler hangi durumlarda bitişik yazılır?",
    "summary": "Birleşme sırasında ses düşmesi, ses türemesi veya ses değişmesi olursa kelimeler genellikle bitişik yazılır. İkinci unsur anlam değişmesine uğradığında da bitişik yazım görülebilir.",
    "examples": [
      "pazar ertesi → pazartesi",
      "ne için → niçin",
      "af + etmek → affetmek",
      "his + etmek → hissetmek",
      "aslan + ağzı → aslanağzı"
    ],
    "note": "Bu başlıkta kuralın istisnaları vardır; birleşik kelimenin TDK yazımı ayrıca kontrol edilmelidir."
  },
  {
    "id": "compound-separated",
    "category": "Birleşik kelimelerin yazılışı",
    "title": "Birleşik kelimeler hangi durumlarda ayrı yazılır?",
    "summary": "Yardımcı fiille kurulan birleşik fiillerde ses düşmesi veya türemesi yoksa ayrı yazılır. Birleşme sırasında anlam değişikliği olmayan birçok tamlama da ayrı yazılır.",
    "examples": [
      "fark etmek, arz etmek, kabul etmek, not etmek",
      "yurt dışı, hafta içi, olağan dışı",
      "ön söz, ön yargı, art niyet, yan etki",
      "ana dili, ana bilim dalı"
    ],
    "note": "Birtakım “bazı” anlamında bitişik; bir takım “ekip/set” anlamında ayrı yazılır."
  },
  {
    "id": "redup",
    "category": "Birleşik kelimelerin yazılışı",
    "title": "İkilemeler ve deyimler ayrı yazılır",
    "summary": "İkilemelerin ve deyimlerin kelimeleri ayrı yazılır. Araya noktalama veya ek getirilmesi bu temel yazımı değiştirmez.",
    "examples": [
      "baş başa, el ele, yan yana, iç içe",
      "art arda, peş peşe, ağır ağır",
      "çoluk çocuk, eski püskü, allak bullak",
      "göz atmak, kulak vermek, çam devirmek"
    ],
    "note": "Gözyaşı gibi anlamca kalıplaşmış bazı kelimeler ise bitişik yazılır; ikileme ile birleşik kelimeyi karıştırma."
  },
  {
    "id": "numbers",
    "category": "Sayıların yazılışı",
    "title": "Sayılar, tarih ve saatler",
    "summary": "Metinde sayılar harfle de yazılabilir. Saat, para, ölçü ve istatistiklerde rakam kullanımı yaygındır. Birden fazla kelimeden oluşan sayılar ayrı yazılır.",
    "examples": [
      "iki yüz elli, bin dokuz yüz",
      "17.30'da, 25 kilogram, 1.500 lira",
      "29 Ekim 1923",
      "Saat 09.15'te başlayacak."
    ],
    "note": "Rakamla yazılan sayılara gelen ekler kesme işaretiyle ayrılır: 2026'da, 8'inci."
  },
  {
    "id": "capital",
    "category": "Büyük harfler ve özel adlar",
    "title": "Büyük harflerin kullanıldığı yerler",
    "summary": "Cümle başları, kişi ve yer adları, kurum adları, millet ve dil adları, kitap ve eser adları ile belirli tarihî ve dinî adlar büyük harfle başlar.",
    "examples": [
      "Mustafa Kemal Atatürk",
      "Türkiye Büyük Millet Meclisi",
      "Türkçe, Türk, İstanbullu",
      "29 Ekim Cumhuriyet Bayramı",
      "Küçük Ağa romanı"
    ],
    "note": "Belirli bir tarihi bildiren ay ve gün adları büyük; genel kullanımda küçük yazılır: 5 Mayıs, mayıs ayında."
  },
  {
    "id": "apostrophe",
    "category": "Büyük harfler ve özel adlar",
    "title": "Kesme işareti ve özel adlara gelen ekler",
    "summary": "Kişi ve yer adlarına gelen çekim ekleri kesmeyle ayrılır. Özel addan türeyen yapım ekleri ve kurum/kuruluş adlarına gelen ekler ise genel olarak kesmeyle ayrılmaz.",
    "examples": [
      "Ankara'ya, Ece'nin, Türkiye'de",
      "Türkçenin gelişimi",
      "Türk Dil Kurumuna başvurdu.",
      "TBMM'nin kararı"
    ],
    "note": "Kurum adlarının tam yazımında kesme kullanma: Türk Dil Kurumuna. Kısaltmalarda ek, kısaltmanın okunuşuna göre gelir."
  },
  {
    "id": "borrowed",
    "category": "Alıntı kelimeler ve özel adlar",
    "title": "Alıntı kelimeler ve yabancı özel adlar",
    "summary": "Türkçeye yerleşmiş alıntı kelimeler Türkçedeki kabul edilmiş yazımlarıyla yazılır. Yabancı özel adların yazımında dil ve ad türüne göre TDK'nin özel kuralları izlenir.",
    "examples": [
      "doküman, egzoz, laboratuvar",
      "orijinal, şoför, eşofman",
      "Yabancı özel adlarda özgün yazım veya Türkçe çevriyazı, dilin kuralına göre belirlenir."
    ],
    "note": "Telaffuza bakarak kendiliğinden yazım üretme; TDK Yazım Kılavuzu ve Güncel Türkçe Sözlük'e bak."
  },
  {
    "id": "capitalization",
    "category": "Büyük harfler ve özel adlar",
    "title": "Kurum, kuruluş, eser ve başlık adları",
    "summary": "Kurum ve kuruluşların tam adlarında kelimeler büyük harfle başlar. Eser adlarında özel ad niteliğindeki kelimelerin yazımı ve bağlaçların küçük yazımı korunur.",
    "examples": [
      "Türk Dil Kurumu",
      "Millî Eğitim Bakanlığı",
      "Suç ve Ceza",
      "Saatleri Ayarlama Enstitüsü"
    ],
    "note": "Eser adını yazarken kaynağın kabul ettiği özgün başlık biçimini esas al."
  },
  {
    "id": "punct",
    "category": "Noktalama işaretleri",
    "title": "Nokta, virgül, noktalı virgül ve iki nokta",
    "summary": "Nokta tamamlanmış cümleyi; virgül eş görevli sözleri ve ara sözleri; noktalı virgül kendi içinde virgül bulunan grupları; iki nokta açıklama veya örnekleri başlatır.",
    "examples": [
      "Bugün çalıştım.",
      "Elma, armut ve üzüm aldım.",
      "Kısa olanlar birinci grupta; uzun olanlar ikinci grupta.",
      "Şunu unutma: düzenli tekrar önemlidir."
    ],
    "note": "Özne ile yüklem arasına yalnızca uzun olduğu için virgül koyulmaz."
  },
  {
    "id": "punct2",
    "category": "Noktalama işaretleri",
    "title": "Soru, ünlem, üç nokta ve tırnak işaretleri",
    "summary": "Soru işareti soru cümlelerinde; ünlem duygu ve seslenmelerde; üç nokta tamamlanmamış anlatımda; tırnak işareti doğrudan alıntı ve özel vurguda kullanılır.",
    "examples": [
      "Nereye gidiyorsun?",
      "Ne güzel bir haber!",
      "Sana söyleyecektim ama…",
      "“Yurtta sulh, cihanda sulh.”"
    ],
    "note": "Soru ekiyle kurulan dolaylı anlatım cümlelerinin sonuna her zaman soru işareti konmaz."
  },
  {
    "id": "dash",
    "category": "Noktalama işaretleri",
    "title": "Kısa çizgi, uzun çizgi, eğik çizgi ve ayraç",
    "summary": "Çizgi türleri, eğik çizgi ve ayraç farklı işlevler taşır. Aralık, konuşma çizgisi, ara söz ve seçenek gösteriminde doğru işaret seçilmelidir.",
    "examples": [
      "Türkçe-Fransızca sözlük",
      "— Nereye gidiyorsun?",
      "2025/2026 eğitim yılı",
      "Açıklama (gerekirse) burada verilir."
    ],
    "note": "Kısa çizgi ile uzun çizgiyi aynı amaçta gelişigüzel kullanma."
  },
  {
    "id": "abbrev",
    "category": "Kısaltmalar",
    "title": "Kısaltmaların yazılışı ve ek alması",
    "summary": "Kurum ve ülke adlarının büyük harfli kısaltmaları genellikle noktasız yazılır. Gelen ekin yazımı kısaltmanın okunuşuna göre belirlenir; yerleşik istisnalar vardır.",
    "examples": [
      "TBMM, TDK, UNESCO",
      "TDK'nin sözlüğü",
      "kg, cm, mm gibi birim simgeleri",
      "T.C. gibi gelenekleşmiş noktalı kısaltmalar"
    ],
    "note": "Bir kısaltmanın noktalı mı noktasız mı olduğu TDK Kısaltmalar Dizini'nden kontrol edilmelidir."
  },
  {
    "id": "symbols",
    "category": "Simgeler ve ölçü birimleri",
    "title": "Simgeler, ölçü birimleri ve yüzde işareti",
    "summary": "Uluslararası ölçü birimi simgeleri standart biçimleriyle yazılır. Sayı ile birim simgesi arasında boşluk bırakılır; simgeye Türkçe çokluk eki getirilmez.",
    "examples": [
      "5 kg, 12 cm, 20 km",
      "%25 (yüzde işareti sayıdan önce)",
      "20 °C (sayı ile derece simgesi arasında boşluk)"
    ],
    "note": "Birim simgelerinin büyük-küçük harfini değiştirme: m metre, km kilometre."
  },
  {
    "id": "hyphenation",
    "category": "Satır sonu ve heceleme",
    "title": "Heceleme ve satır sonunda kelime bölme",
    "summary": "Kelimeler hecelerine göre bölünür. Satır sonunda bölünen kelimenin bölündüğünü göstermek için kısa çizgi kullanılır; tek harf hece tek başına bırakılmaz.",
    "examples": [
      "öğ-ren-ci",
      "ki-tap-lık",
      "Türk-çe"
    ],
    "note": "Birleşik kelimeleri rastgele değil, hece yapısına uygun böl."
  },
  {
    "id": "emphasis",
    "category": "Birleşik kelimelerin yazılışı",
    "title": "Pekiştirmeli sözler bitişik yazılır",
    "summary": "Anlamı güçlendiren pekiştirmeli kelimeler bitişik yazılır. Pekiştirme biçimi kelimenin ses yapısına göre oluşur.",
    "examples": [
      "bembeyaz, masmavi, yemyeşil",
      "sapasağlam, dümdüz, paramparça",
      "çırılçıplak, sırılsıklam"
    ],
    "note": "Pekiştirmeli biçim ile ikileme yapısını karıştırma: masmavi bitişik, mavi mavi ayrı yazılır."
  },
  {
    "id": "dates",
    "category": "Sayıların yazılışı",
    "title": "Tarih, gün, ay ve saat yazımı",
    "summary": "Belirli bir tarihi bildiren ay ve gün adları büyük harfle yazılır. Genel anlamda kullanılan gün ve ay adları küçük harfle başlar.",
    "examples": [
      "29 Ekim 1923",
      "23 Nisan Salı günü",
      "Sınav mayıs ayında yapılacak.",
      "Saat 09.30'da başlayacak."
    ],
    "note": "Rakamla yazılan tarihlere gelen ekler kesme işaretiyle ayrılır: 29 Ekim 1923'te."
  },
  {
    "id": "currency",
    "category": "Sayıların yazılışı",
    "title": "Para, ölçü, yüzde ve kesirler",
    "summary": "Para tutarı ve ölçülerde rakam tercih edilir. Ölçü birimi sayıya bitiştirilmez; yüzde işareti sayıdan önce gelir. Kesirler metin içinde harfle de yazılabilir.",
    "examples": [
      "1.250 lira, 3,5 metre",
      "%40 başarı oranı",
      "bir buçuk saat",
      "1/2 oranında"
    ],
    "note": "Ondalık ve binlik ayırıcıları aynı sayıda karıştırma; kurumun istediği biçimi koru."
  },
  {
    "id": "properdates",
    "category": "Büyük harfler ve özel adlar",
    "title": "Ay, gün, bayram ve tarihî olay adları",
    "summary": "Tarih bildiren gün ve ay adları, bayram adları ve belirli tarihî olay adları büyük harfle başlar. Genel kullanımlarda gün ve ay adları küçük yazılır.",
    "examples": [
      "15 Temmuz Demokrasi ve Millî Birlik Günü",
      "Ramazan Bayramı",
      "pazartesi günü görüşürüz",
      "nisan ayı yağışlı geçti"
    ],
    "note": "Tarih belirtilmeden kullanılan ay ve gün adlarını özel ad gibi büyük harfle başlatma."
  },
  {
    "id": "apostrophe2",
    "category": "Büyük harfler ve özel adlar",
    "title": "Özel adlarda kesme işaretinin kullanılmadığı durumlar",
    "summary": "Özel adlara getirilen yapım ekleri, çokluk ekleri ve bunlardan sonra gelen diğer ekler kesmeyle ayrılmaz. Kurum ve kuruluş adlarının tam yazımına gelen ekler de kesmeyle ayrılmaz.",
    "examples": [
      "Türkçe, Türkçenin, İstanbullu",
      "Türk Dil Kurumuna başvurdu.",
      "Ahmetler, Ankaralı"
    ],
    "note": "Özel adın yalın hâline gelen çekim ekleri ile türemiş kelimeyi ayırt et."
  },
  {
    "id": "period",
    "category": "Noktalama işaretleri",
    "title": "Nokta (.)",
    "summary": "Tamamlanmış cümlelerin sonuna, bazı kısaltmalara ve sıra sayılarını gösteren rakamlardan sonra konur.",
    "examples": [
      "Ders bitti.",
      "Dr., Prof.",
      "5. soru, 2. kat"
    ],
    "note": "Saat ve tarih yazımında noktanın görevini bağlama göre belirle."
  },
  {
    "id": "comma",
    "category": "Noktalama işaretleri",
    "title": "Virgül (,)",
    "summary": "Eş görevli kelime ve kelime gruplarını ayırır; sıralı cümleleri ve ara sözleri belirginleştirir.",
    "examples": [
      "Kalem, silgi, defter aldım.",
      "Evet, seni dinliyorum.",
      "Ankara, Türkiye'nin başkentidir."
    ],
    "note": "Özne ile yüklem arasına yalnızca uzun olduğu için virgül konmaz; ve/veya bağlacından önce gelişigüzel virgül kullanılmaz."
  },
  {
    "id": "semicolon",
    "category": "Noktalama işaretleri",
    "title": "Noktalı virgül (;)",
    "summary": "Kendi içinde virgül bulunan grupları birbirinden ayırır veya anlamca bağlı sıralı cümleleri belirginleştirir.",
    "examples": [
      "Erkekler mavi; kızlar kırmızı forma giydi.",
      "İzmir, Aydın, Muğla; Ankara, Konya, Kayseri."
    ],
    "note": "Virgülden daha güçlü, noktadan daha zayıf bir ayırma işlevi vardır."
  },
  {
    "id": "colon",
    "category": "Noktalama işaretleri",
    "title": "İki nokta (:)",
    "summary": "Açıklama, örnek veya doğrudan alıntıdan önce kullanılır.",
    "examples": [
      "Şunu unutma: düzenli çalış.",
      "Çantamda üç şey var: kitap, kalem, defter.",
      "Öğretmen şöyle dedi: “Tekrar yapın.”"
    ],
    "note": "İki noktadan sonra gelen ifade tam cümleyse büyük harfle başlayabilir."
  },
  {
    "id": "ellipsis",
    "category": "Noktalama işaretleri",
    "title": "Üç nokta (…) ve tırnak işaretleri",
    "summary": "Üç nokta tamamlanmamış veya devamı okuyucuya bırakılmış cümlelerde; tırnak işareti doğrudan alıntı ve özel olarak belirtilen ifadelerde kullanılır.",
    "examples": [
      "Bir gün yine karşılaşırız…",
      "“Hayatta en hakiki mürşit ilimdir.”",
      "Bu söze “özgürlük” adını verdi."
    ],
    "note": "Üç nokta üç adet nokta karakteriyle veya tek üç nokta işaretiyle gösterilir; art arda gereksiz nokta koyma."
  },
  {
    "id": "apostrophe3",
    "category": "Noktalama işaretleri",
    "title": "Kesme işareti (’)",
    "summary": "Özel adlara gelen çekim eklerini ve rakamlarla yazılan sayılara gelen ekleri ayırır. Kurum adlarının tam yazımına gelen eklerde kullanılmaz.",
    "examples": [
      "İstanbul'a, Ece'nin",
      "2026'da, 3'üncü",
      "Türk Dil Kurumuna"
    ],
    "note": "Kesme işaretini bağlaç olan de/da'dan önce veya sonra kullanma."
  },
  {
    "id": "quote",
    "category": "Noktalama işaretleri",
    "title": "Tırnak, tek tırnak ve ayraç işaretleri",
    "summary": "Tırnak doğrudan alıntıyı, tek tırnak alıntı içindeki alıntıyı, yay ayraç ek bilgiyi; köşeli ayraç ise metin içi açıklama ve eklemeleri gösterir.",
    "examples": [
      "“Yarın gelirim.” dedi.",
      "“Şair, ‘Söz gümüşse sükût altındır.’ der.”",
      "Ankara (başkent) İç Anadolu'dadır."
    ],
    "note": "Tırnak içine alınan cümlenin noktalama işaretlerini alıntının bütünlüğüne göre yerleştir."
  },
  {
    "id": "slash",
    "category": "Noktalama işaretleri",
    "title": "Eğik çizgi (/), kısa çizgi (-) ve uzun çizgi (—)",
    "summary": "Eğik çizgi seçenek, tarih ve bazı adreslerde; kısa çizgi satır sonu, heceleme ve aralık belirtmede; uzun çizgi konuşma çizgisi olarak kullanılabilir.",
    "examples": [
      "2025/2026 eğitim yılı",
      "Türkçe-İngilizce sözlük",
      "— Bugün geliyor musun?",
      "Ankara-İzmir yolu"
    ],
    "note": "Tarih, aralık ve konuşma çizgilerinde aynı işareti her amaç için kullanma."
  },
  {
    "id": "abbrev2",
    "category": "Kısaltmalar",
    "title": "Kısaltmaların ekleri",
    "summary": "Büyük harfli kısaltmalara gelen ekler genellikle son harfin okunuşuna göre yazılır. Küçük harfli kısaltmalarda kelimenin okunuşu esas alınır.",
    "examples": [
      "TBMM'nin, TDK'nin",
      "kg'dan, cm'yi",
      "NATO'da"
    ],
    "note": "Kısaltmanın kendisi noktalı veya noktasız olabilir; TDK Kısaltmalar Dizini'nden biçimini kontrol et."
  }
];
const wordCategories = ["Tümü","Sık karıştırılan","Bitişik / ayrı","Anlam ayrımı"];

function normalize(value: string) {
  return value.toLocaleLowerCase("tr-TR").normalize("NFC");
}

export function SpellingGuide() {
  const [view, setView] = useState<ViewMode>("words");
  const [wordQuery, setWordQuery] = useState("");
  const [wordCategory, setWordCategory] = useState("Tümü");
  const [ruleQuery, setRuleQuery] = useState("");
  const [ruleCategory, setRuleCategory] = useState("Tüm kurallar");

  const filteredWords = useMemo(() => {
    const q = normalize(wordQuery.trim());
    return wordEntries.filter((entry) => {
      const categoryMatch = wordCategory === "Tümü" || entry.category === wordCategory;
      const searchText = normalize([entry.correct, entry.commonWrong, entry.explanation, entry.example].join(" "));
      return categoryMatch && (!q || searchText.includes(q));
    }).sort((a,b)=>a.correct.localeCompare(b.correct,"tr"));
  }, [wordQuery, wordCategory]);

  const ruleCategories = useMemo(() => ["Tüm kurallar", ...Array.from(new Set(ruleEntries.map((rule)=>rule.category)))], []);
  const filteredRules = useMemo(() => {
    const q = normalize(ruleQuery.trim());
    return ruleEntries.filter((rule) => {
      const categoryMatch = ruleCategory === "Tüm kurallar" || rule.category === ruleCategory;
      const text = normalize([rule.category,rule.title,rule.summary,rule.note,...rule.examples].join(" "));
      return categoryMatch && (!q || text.includes(q));
    });
  }, [ruleQuery, ruleCategory]);

  return (
    <div className="space-y-6">
      <section className="overflow-hidden rounded-3xl border border-violet-200 bg-gradient-to-br from-violet-50 via-white to-indigo-50 p-5 dark:border-violet-900 dark:from-violet-950/30 dark:via-slate-900 dark:to-indigo-950/20 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-black uppercase tracking-[.16em] text-violet-700 dark:text-violet-300">Türkçe yazım merkezi</p>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-950 dark:text-white sm:text-3xl">Doğru yazımı bul, kuralı öğren.</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">Önce kelimenin doğru yazılışını ara. Ardından yazım kuralını, kısa açıklamasını ve örneklerini incele.</p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-violet-700 shadow-sm dark:bg-slate-800 dark:text-violet-300">
            <BookOpen className="h-6 w-6" />
          </div>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/80 bg-white/90 p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900/80">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Doğru yazım arşivi</p>
            <p className="mt-1 text-3xl font-black text-violet-700 dark:text-violet-300">{wordEntries.length}</p>
            <p className="text-xs text-slate-500">Yanlış yazılan biçim ve doğru karşılığı</p>
          </div>
          <div className="rounded-2xl border border-white/80 bg-white/90 p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900/80">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Kural başlıkları</p>
            <p className="mt-1 text-3xl font-black text-violet-700 dark:text-violet-300">{ruleEntries.length}</p>
            <p className="text-xs text-slate-500">TDK kılavuzunun ana konularına göre</p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-2 gap-2 rounded-2xl border border-slate-200 bg-slate-100 p-1.5 dark:border-slate-800 dark:bg-slate-950" role="tablist" aria-label="Yazım merkezi bölümleri">
        <button type="button" role="tab" aria-selected={view === "words"} onClick={() => setView("words")} className={view === "words" ? "flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-3 text-sm font-extrabold text-violet-700 shadow-sm dark:bg-slate-800 dark:text-violet-300" : "flex min-h-12 items-center justify-center gap-2 rounded-xl px-3 text-sm font-bold text-slate-500"}>
          <BookText className="h-4 w-4" /> Kelimelerin doğru yazımı
        </button>
        <button type="button" role="tab" aria-selected={view === "rules"} onClick={() => setView("rules")} className={view === "rules" ? "flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-3 text-sm font-extrabold text-violet-700 shadow-sm dark:bg-slate-800 dark:text-violet-300" : "flex min-h-12 items-center justify-center gap-2 rounded-xl px-3 text-sm font-bold text-slate-500"}>
          <ListChecks className="h-4 w-4" /> Yazım kuralları
        </button>
      </div>

      {view === "words" ? (
        <section className="space-y-4" aria-label="Kelimelerin doğru yazımı">
          <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5">
            <label htmlFor="spelling-word-search" className="mb-2 block text-xs font-black uppercase tracking-[.14em] text-slate-500">Kelime ara</label>
            <div className="flex h-12 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 focus-within:border-violet-400 focus-within:ring-4 focus-within:ring-violet-500/10 dark:border-slate-700 dark:bg-slate-950">
              <Search className="h-5 w-5 shrink-0 text-violet-500" aria-hidden="true" />
              <input id="spelling-word-search" value={wordQuery} onChange={(e)=>setWordQuery(e.target.value)} placeholder="Örn. doküman, şoför, maalesef, sürpriz..." className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400" />
              {wordQuery && <button type="button" onClick={()=>setWordQuery("")} className="rounded-lg px-2 py-1 text-xs font-bold text-violet-700 hover:bg-violet-50 dark:text-violet-300">Temizle</button>}
            </div>
            <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Kelime kategorisi">
              {wordCategories.map((item)=><button key={item} type="button" onClick={()=>setWordCategory(item)} aria-pressed={wordCategory===item} className={wordCategory===item ? "rounded-full bg-violet-600 px-3.5 py-2 text-xs font-bold text-white" : "rounded-full border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-600 hover:border-violet-300 dark:border-slate-700 dark:text-slate-300"}>{item}</button>)}
            </div>
            <p className="mt-3 border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-slate-800"><strong className="text-slate-900 dark:text-white">{filteredWords.length}</strong> / {wordEntries.length} kelime gösteriliyor · Yanlış yazımı veya doğru biçimi arayabilirsin.</p>
          </div>

          {filteredWords.length ? (
            <div className="grid gap-3 md:grid-cols-2">
              {filteredWords.map((entry)=>(
                <article key={entry.correct + entry.category} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">{entry.category}</span>
                    <a href={`https://sozluk.gov.tr/?aranan=${encodeURIComponent(entry.correct)}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[11px] font-bold text-violet-700 hover:underline dark:text-violet-300">TDK'de kontrol et <ExternalLink className="h-3 w-3" /></a>
                  </div>
                  <div className="mt-4 flex items-start gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300"><Check className="h-4 w-4" /></span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">Doğru yazılışı</p>
                      <p className="mt-1 text-lg font-extrabold tracking-tight text-slate-950 dark:text-white">{entry.correct}</p>
                    </div>
                  </div>
                  <div className="mt-3 flex items-start gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-rose-50 text-rose-700 dark:bg-rose-400/10 dark:text-rose-300"><X className="h-4 w-4" /></span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold uppercase tracking-wide text-rose-700 dark:text-rose-300">Sık yapılan yanlış</p>
                      <p className="mt-1 text-sm font-semibold text-slate-500 line-through dark:text-slate-400">{entry.commonWrong}</p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-300">{entry.explanation}</p>
                  <p className="mt-3 rounded-xl bg-violet-50 p-3 text-xs leading-5 text-violet-950 dark:bg-violet-400/10 dark:text-violet-100"><strong>Örnek:</strong> {entry.example}</p>
                </article>
              ))}
            </div>
          ) : <div className="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500 dark:border-slate-700">Bu kelimeyi listede bulamadım. TDK Güncel Türkçe Sözlük'te de arayabilirsin.</div>}
        </section>
      ) : (
        <section className="space-y-4" aria-label="Yazım kuralları">
          <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5">
            <label htmlFor="spelling-rule-search" className="mb-2 block text-xs font-black uppercase tracking-[.14em] text-slate-500">Kural ara</label>
            <div className="flex h-12 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 focus-within:border-violet-400 focus-within:ring-4 focus-within:ring-violet-500/10 dark:border-slate-700 dark:bg-slate-950">
              <Search className="h-5 w-5 shrink-0 text-violet-500" aria-hidden="true" />
              <input id="spelling-rule-search" value={ruleQuery} onChange={(e)=>setRuleQuery(e.target.value)} placeholder="Örn. bağlaç olan de, büyük harf, sayı, virgül..." className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400" />
              {ruleQuery && <button type="button" onClick={()=>setRuleQuery("")} className="rounded-lg px-2 py-1 text-xs font-bold text-violet-700 hover:bg-violet-50 dark:text-violet-300">Temizle</button>}
            </div>
            <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Kural kategorisi">
              {ruleCategories.map((item)=><button key={item} type="button" onClick={()=>setRuleCategory(item)} aria-pressed={ruleCategory===item} className={ruleCategory===item ? "rounded-full bg-violet-600 px-3.5 py-2 text-xs font-bold text-white" : "rounded-full border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-600 hover:border-violet-300 dark:border-slate-700 dark:text-slate-300"}>{item}</button>)}
            </div>
            <p className="mt-3 border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-slate-800"><strong className="text-slate-900 dark:text-white">{filteredRules.length}</strong> / {ruleEntries.length} kural başlığı</p>
          </div>
          {filteredRules.map((rule)=>(
            <article key={rule.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <p className="text-[11px] font-bold uppercase tracking-[.12em] text-violet-700 dark:text-violet-300">{rule.category}</p>
              <h3 className="mt-2 text-lg font-extrabold text-slate-950 dark:text-white">{rule.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-700 dark:text-slate-300">{rule.summary}</p>
              <div className="mt-4 rounded-xl bg-slate-50 p-4 dark:bg-slate-950">
                <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">Örnekler</p>
                <ul className="mt-2 space-y-2 text-sm leading-6 text-slate-700 dark:text-slate-300">{rule.examples.map((example,i)=><li key={i} className="flex gap-2"><span className="font-bold text-violet-600">•</span><span>{example}</span></li>)}</ul>
              </div>
              <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-950 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-100"><strong>Dikkat:</strong> {rule.note}</p>
            </article>
          ))}
          {!filteredRules.length && <div className="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500 dark:border-slate-700">Bu aramayla eşleşen kural bulunamadı.</div>}
        </section>
      )}

      <section className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white"><Sparkles className="h-4 w-4 text-violet-600" /> Resmî kaynaklar</div>
        <p className="mt-2 text-xs leading-5 text-slate-600 dark:text-slate-300">Rehber, TDK Yazım Kılavuzu'nun 2026 baskısındaki ana başlıklar temel alınarak hazırlanmış bir çalışma özetidir. Özel ad, istisna ve bağlama göre değişen kullanımlarda resmî kaynağı kontrol et.</p>
        <div className="mt-3 flex flex-wrap gap-3 text-xs font-bold">
          <a className="inline-flex items-center gap-1 text-violet-700 hover:underline dark:text-violet-300" href="https://yazim.tdk.gov.tr/content" target="_blank" rel="noreferrer">TDK 2026 Yazım Kılavuzu <ExternalLink className="h-3 w-3" /></a>
          <a className="inline-flex items-center gap-1 text-violet-700 hover:underline dark:text-violet-300" href="https://sozluk.gov.tr/" target="_blank" rel="noreferrer">TDK Güncel Türkçe Sözlük <ExternalLink className="h-3 w-3" /></a>
          <a className="inline-flex items-center gap-1 text-violet-700 hover:underline dark:text-violet-300" href="https://tdk.gov.tr/icerik/yazim-kurallari/baglac-olan-da-denin-yazilisi/" target="_blank" rel="noreferrer">Bağlaç olan de/da <ExternalLink className="h-3 w-3" /></a>
          <a className="inline-flex items-center gap-1 text-violet-700 hover:underline dark:text-violet-300" href="https://tdk.gov.tr/icerik/yazim-kurallari/baglac-olan-kinin-yazilisi/" target="_blank" rel="noreferrer">Bağlaç olan ki <ExternalLink className="h-3 w-3" /></a>
        </div>
      </section>
    </div>
  );
}
