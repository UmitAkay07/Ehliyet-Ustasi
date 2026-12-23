export interface TrafikCezasi {
  id: string;
  ihlal: string;
  kategori: "hiz" | "isik" | "park" | "belge" | "guvenlik" | "diger";
  aciklama: string;
  tipikSonuc: string;
  cezaPuani?: string;
}

export const CEZA_KATEGORILERI = [
  { id: "hiz", ad: "Hız", renk: "#EF4444" },
  { id: "isik", ad: "Işık / Kavşak", renk: "#F59E0B" },
  { id: "park", ad: "Park / Duraklama", renk: "#8B5CF6" },
  { id: "belge", ad: "Belge / Alkol", renk: "#3B82F6" },
  { id: "guvenlik", ad: "Güvenlik", renk: "#10B981" },
  { id: "diger", ad: "Diğer", renk: "#64748B" },
] as const;

/** Ceza rehberinin en son hangi tarihte kanunla karşılaştırıldığı (ekranda gösterilir). */
export const CEZALAR_SON_KONTROL = "Aralık 2026";

/**
 * Bilgilendirme amaçlı özet rehber. TL tutarları yalnızca 2026'da değişen kanun maddelerinde yazılır
 * (2918 sayılı Kanun, 7574 ve 7590 sayılı kanunlarla değişik); her yıl ocak ayında yeniden değerlenir.
 */
export const TRAFIK_CEZALARI: TrafikCezasi[] = [
  {
    id: "c1",
    ihlal: "Hız sınırını aşmak",
    kategori: "hiz",
    aciklama: "Azami hız sınırının üzerinde araç kullanmak. Ceza, sınırın kaç km/s aşıldığına göre artar.",
    tipikSonuc: "2.000–30.000 TL. Yerleşim yeri içinde 46, dışında 51 km/s ve üzeri aşımda belge 30, 60 veya 90 gün geri alınır",
  },
  {
    id: "c2",
    ihlal: "Kırmızı ışık ihlali",
    kategori: "isik",
    aciklama: "Trafik ışığında kırmızı yanarken geçmek. Aynı yıl içinde tekrarlandıkça ceza büyür.",
    tipikSonuc: "5.000 TL. Bir yılda 3., 4. ve 5. ihlalde belge 30, 60, 90 gün geri alınır; 6. ihlalde iptal edilir",
  },
  {
    id: "c3",
    ihlal: "Emniyet kemeri takmamak",
    kategori: "guvenlik",
    aciklama: "Sürücü veya yolcuların kemer takmaması. Ön ve arka bütün koltuklarda zorunludur.",
    tipikSonuc: "2.500 TL. Bir yılda 4 veya daha fazla ihlalde belge 30 gün geri alınır",
  },
  {
    id: "c4",
    ihlal: "Telefonla konuşarak araç kullanmak",
    kategori: "guvenlik",
    aciklama: "Seyir hâlinde cep telefonunu veya benzer haberleşme cihazını kullanmak.",
    tipikSonuc: "5.000 TL, bir yıl içinde 2. kez 10.000 TL, 3. ve sonrası 20.000 TL + belge 30 gün geri alınır",
  },
  {
    id: "c5",
    ihlal: "Alkollü araç kullanmak",
    kategori: "belge",
    aciklama: "Hususi otomobilde 0.50, diğer bütün araçlarda ve aday sürücüde 0.20 promilin üzerinde araç kullanmak.",
    tipikSonuc: "5 yıl içinde 1. kez 25.000 TL + belge 6 ay, 2. kez 50.000 TL + 2 yıl, 3. ve sonrası 150.000 TL + 5 yıl geri alınır. 1.00 promilin üstünde ayrıca adli işlem yapılır",
  },
  {
    id: "c26",
    ihlal: "Alkol veya uyuşturucu ölçümünü reddetmek",
    kategori: "belge",
    aciklama: "Kolluğun istediği ölçümü yaptırmamak.",
    tipikSonuc: "150.000 TL + belge 5 yıl geri alınır (2026 öncesinde 2 yıldı)",
  },
  {
    id: "c27",
    ihlal: "Uyuşturucu etkisinde araç kullanmak",
    kategori: "belge",
    aciklama: "Uyuşturucu veya uyarıcı madde almış olarak araç kullanmak.",
    tipikSonuc: "150.000 TL + belge iptal edilir. En az 5 yıl sonra kurs, sınav ve sağlık kurulu raporuyla yeniden alınabilir",
  },
  {
    id: "c6",
    ihlal: "Yaya geçidinde yayaya yol vermemek",
    kategori: "isik",
    aciklama: "Yaya geçidinde geçmekte olan/geçmek üzere olan yayaya öncelik vermemek.",
    tipikSonuc: "Para cezası + ceza puanı. Aday sürücüde 3 ihlal belgenin iptaline yol açar",
  },
  {
    id: "c28",
    ihlal: "Ambulans veya itfaiyeye yol vermemek",
    kategori: "isik",
    aciklama: "Görev hâlindeki cankurtaran ve itfaiye araçlarına geçiş hakkı vermemek.",
    tipikSonuc: "46.000 TL + belge 30 gün geri alınır + araç 30 gün trafikten men",
  },
  {
    id: "c7",
    ihlal: "Yasak yerde park / duraklama",
    kategori: "park",
    aciklama: "Kavşak, yaya geçidi, durak, engelli yeri vb. yasak alanlarda park.",
    tipikSonuc: "Para cezası; çekici riski",
  },
  {
    id: "c25",
    ihlal: "Engelli park yerine park etmek",
    kategori: "park",
    aciklama: "Engelliler için ayrılmış alanlara yetkisiz park.",
    tipikSonuc: "Normal park cezasının 2 katı para cezası + araç çekimi",
  },
  {
    id: "c8",
    ihlal: "Sollama yasağı ihlali",
    kategori: "hiz",
    aciklama: "Devamlı çizgi, köprü, kavşak, viraj gibi yasak yerlerde sollama.",
    tipikSonuc: "Para cezası + ceza puanı",
  },
  {
    id: "c16",
    ihlal: "Takip mesafesine uymamak",
    kategori: "hiz",
    aciklama: "Öndeki aracı güvenli mesafeden takip etmemek.",
    tipikSonuc: "Para cezası + ceza puanı",
  },
  {
    id: "c13",
    ihlal: "Emniyet şeridi ihlali",
    kategori: "hiz",
    aciklama: "Kaza, arıza ve acil yardım gibi durumlar dışında emniyet şeridini veya banketi kullanmak.",
    tipikSonuc: "20.000 TL + ceza puanı",
  },
  {
    id: "c29",
    ihlal: "Makas atmak",
    kategori: "hiz",
    aciklama: "Trafiği tehlikeye sokacak şekilde ardı ardına birden fazla şerit değiştirmek.",
    tipikSonuc: "90.000 TL + belge 60 gün geri alınır + araç 60 gün trafikten men",
  },
  {
    id: "c18",
    ihlal: "Ters yönde araç kullanmak",
    kategori: "isik",
    aciklama: "Tek yönlü yolda veya bölünmüş yolda araçları ters istikamette sürmek.",
    tipikSonuc: "Tek yönlü yolda 10.000 TL, yerleşim yeri içi bölünmüş yolda 20.000 TL. Otoyolda ve yerleşim yeri dışı bölünmüş yolda 90.000 TL + belge 60 gün geri alınır + araç 60 gün men",
  },
  {
    id: "c30",
    ihlal: "Dur ikazına uymayıp kaçmak",
    kategori: "guvenlik",
    aciklama: "Denetim yapan görevlinin dur işaretine rağmen kaçmak.",
    tipikSonuc: "200.000 TL + belge 60 gün geri alınır + araç 60 gün trafikten men",
  },
  {
    id: "c31",
    ihlal: "Trafikte saldırı amacıyla takip etmek veya araçtan inmek",
    kategori: "guvenlik",
    aciklama: "Başka bir aracı saldırı amacıyla ısrarla takip etmek ya da bu amaçla araçtan inmek.",
    tipikSonuc: "180.000 TL + belge 60 gün geri alınır + araç 60 gün trafikten men",
  },
  {
    id: "c32",
    ihlal: "Yolu keyfî olarak kapatmak",
    kategori: "guvenlik",
    aciklama: "Konvoyla veya tek başına aracı durdurarak trafiğin akışını engellemek.",
    tipikSonuc: "90.000 TL + belge 60 gün geri alınır + araç 60 gün men. Otoyol, köprü ve tünelde iki kat uygulanır",
  },
  {
    id: "c21",
    ihlal: "Drift atmak (Spin atmak)",
    kategori: "guvenlik",
    aciklama: "Kasıtlı olarak aracı kaydırmak, etrafında döndürmek.",
    tipikSonuc: "140.000 TL + belge 60 gün geri alınır + araç 60 gün men. Belge ancak psikoteknik ve psikiyatri muayenesinden sonra geri verilir",
  },
  {
    id: "c33",
    ihlal: "İzinsiz yarış yapmak",
    kategori: "guvenlik",
    aciklama: "Karayolunda izin almadan araç yarıştırmak.",
    tipikSonuc: "46.000 TL + belge 2 yıl geri alınır + araç 60 gün trafikten men",
  },
  {
    id: "c34",
    ihlal: "Kaza yerini izinsiz terk etmek",
    kategori: "diger",
    aciklama: "Taraflar anlaşmadan ya da görevlinin izni olmadan kaza yerinden ayrılmak.",
    tipikSonuc: "46.000 TL. Ölümlü veya yaralanmalı kazada ayrıca 1–3 yıl hapis + belge 2 yıl geri alınır",
  },
  {
    id: "c9",
    ihlal: "Ehliyetsiz araç kullanmak",
    kategori: "belge",
    aciklama: "Sürücü belgesi olmadan ya da belgesi geri alınmış veya iptal edilmişken araç kullanmak.",
    tipikSonuc: "Belgesi hiç olmayana 40.000 TL; belgesi geri alınmış veya iptal edilmiş sürücüye 200.000 TL",
  },
  {
    id: "c10",
    ihlal: "Sigortasız araç kullanmak",
    kategori: "belge",
    aciklama: "Zorunlu mali sorumluluk (trafik) sigortası olmadan trafiğe çıkmak.",
    tipikSonuc: "Para cezası + araç trafikten men edilir",
  },
  {
    id: "c17",
    ihlal: "Muayenesiz araçla trafiğe çıkmak",
    kategori: "belge",
    aciklama: "Periyodik teknik muayenesi yapılmamış araç kullanmak.",
    tipikSonuc: "Para cezası + araç trafikten men edilir",
  },
  {
    id: "c23",
    ihlal: "Plakasız araç kullanmak",
    kategori: "belge",
    aciklama: "Tescilli aracı plakasız trafiğe çıkarmak.",
    tipikSonuc: "46.000 TL + belge 30 gün geri alınır + araç 30 gün trafikten men",
  },
  {
    id: "c15",
    ihlal: "100 ceza puanı doldurmak",
    kategori: "belge",
    aciklama: "Bir yıl içinde 100 ceza puanına ulaşmak.",
    tipikSonuc: "1. kez belge 2 ay geri alınır + eğitim; 2. kez 4 ay + psikoteknik ve psikiyatri muayenesi; 3. kez iptal",
    cezaPuani: "100 puan eşiği",
  },
  {
    id: "c11",
    ihlal: "Motosiklette kask takmamak",
    kategori: "guvenlik",
    aciklama: "Motosiklet sürücü/yolcusunun koruma başlığı (kask) kullanmaması.",
    tipikSonuc: "2.500 TL. Bir yıl içinde tekrarlanırsa ceza artar",
  },
  {
    id: "c14",
    ihlal: "Çocuk bağlama sistemi kullanmamak",
    kategori: "guvenlik",
    aciklama: "150 cm'den kısa ve 36 kg'dan hafif çocuğu uygun çocuk koltuğu olmadan taşımak.",
    tipikSonuc: "Para cezası",
  },
  {
    id: "c20",
    ihlal: "Yetkisiz çakar veya siren kullanmak",
    kategori: "guvenlik",
    aciklama: "Mevzuatta izin verilmeyen araçlara ışıklı/sesli uyarı cihazı takmak ve kullanmak.",
    tipikSonuc: "Çok ağır para cezası + belge 30 gün geri alınır + araç 30 gün men. Bir yılda tekrarında ceza iki katı, süreler 60 gün",
  },
  {
    id: "c35",
    ihlal: "Radar tespit cihazı bulundurmak",
    kategori: "diger",
    aciklama: "Hız denetim cihazlarının yerini bildiren veya sürücüyü ikaz eden cihazı araçta bulundurmak.",
    tipikSonuc: "185.000 TL + cihaza el konur",
  },
  {
    id: "c12",
    ihlal: "Gereksiz / uzun korna",
    kategori: "diger",
    aciklama: "Tehlike dışı amaçla veya uzun süreli korna kullanımı.",
    tipikSonuc: "Para cezası (gürültü / kural ihlali)",
  },
  {
    id: "c19",
    ihlal: "Araçtan dışarıya çöp/madde atmak",
    kategori: "diger",
    aciklama: "Seyir hâlindeyken araçtan bir şey atmak veya dökmek.",
    tipikSonuc: "1.000 TL",
  },
  {
    id: "c22",
    ihlal: "Gereksiz yere sis farı kullanmak",
    kategori: "isik",
    aciklama: "Sis, kar veya şiddetli yağmur dışında sis farlarını yakmak.",
    tipikSonuc: "Para cezası + ceza puanı",
  },
  {
    id: "c24",
    ihlal: "Yayaya / sürücüye su sıçratmak",
    kategori: "diger",
    aciklama: "Yağmurlu/çamurlu yolda yaya veya araçları kasıtlı ıslatmak, saygısızca araç kullanmak.",
    tipikSonuc: "1.000 TL",
  },
];
