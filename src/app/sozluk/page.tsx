import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getGlossary } from "@/lib/queries";

export const metadata = { title: "Edebiyat Sözlüğü" };

const preIslamicTerms = [
  { term: "Sığır", definition: "Eski Türklerde toplu av töreni." },
  { term: "Şölen", definition: "Ziyafet, kutlama ve eğlence töreni." },
  { term: "Toy", definition: "Şölen, toplantı veya büyük toplumsal buluşma; bağlama göre kurultay anlamında da kullanılır." },
  { term: "Yuğ", definition: "Ölünün ardından düzenlenen yas ve cenaze töreni." },
  { term: "Ozan", definition: "Kopuz eşliğinde şiir söyleyen, sözlü anlatım geleneğinin temsilcisi." },
  { term: "Kam", definition: "Eski Türk inanç ve tören hayatında dinî-ritüel görevler üstlenen kişi; bazı kaynaklarda şiir söyleyicisi olarak da anılır." },
  { term: "Şaman", definition: "Ritüel ve inanç uygulamalarını yürüten kişi; sözlü şiir geleneğinde ozan, kam ve baksı adlarıyla birlikte anılabilir." },
  { term: "Baksı", definition: "Orta Asya Türk topluluklarında kam / şaman ve geleneksel icracı için kullanılan adlardan biri." },
  { term: "Kopuz", definition: "Sözlü şiirlerin ezgi eşliğinde söylenmesinde kullanılan geleneksel telli çalgı." },
  { term: "Kurgan", definition: "Eski Türk ve bozkır kültürlerinde mezar yapısı veya mezar tümseği." },
  { term: "Balbal", definition: "Mezar çevresine dikilen taş heykel / taş; anma ve eski Türk inançlarıyla ilişkilidir." },
  { term: "Uçmağ (Uçmak)", definition: "Eski Türkçede cennet, kutlu öte dünya." },
  { term: "Tamu", definition: "Cehennem; kötülerin gittiğine inanılan öte dünya." },
  { term: "Kımız", definition: "Kısrak sütünün mayalanmasıyla elde edilen geleneksel içecek." },
  { term: "Kut", definition: "Hükümdara Tanrı tarafından verildiğine inanılan meşruiyet ve yönetme gücü." },
  { term: "Töre", definition: "Toplum düzenini belirleyen geleneksel hukuk ve kurallar bütünü." }
];

export default async function GlossaryPage() {
  const terms = await getGlossary();
  const existing = new Set(terms.map((term: any) => String(term.term).toLocaleLowerCase("tr-TR")));
  const allTerms = [
    ...terms,
    ...preIslamicTerms.filter((term) => !existing.has(term.term.toLocaleLowerCase("tr-TR")))
  ];

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold">Edebiyat Sözlüğü</h1>
        <p className="max-w-3xl text-sm leading-6 text-muted-foreground">Edebiyat terimlerinin yanında İslamiyet öncesi Türk kültürü ve şiir geleneğinde karşılaşacağın temel kavramları da burada bulabilirsin.</p>
      </header>
      <div className="grid gap-4 md:grid-cols-2">
        {allTerms.map((term: any) => (
          <Card key={term.id ?? term.term}>
            <CardHeader><CardTitle>{term.term}</CardTitle></CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p>{term.definition}</p>
              {term.example && <p className="text-muted-foreground">Örnek: {term.example}</p>}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
