import type { Soru } from "@/types";

export const TRAFIK_SORULARI: Soru[] = [
  {
    id: "tr-001",
    dersId: "trafik",
    konuId: "hiz-kurallari",
    metin: "Aksine bir işaret bulunmadıkça, yerleşim yeri dışındaki bölünmüş karayollarında otomobiller için azami (en yüksek) hız sınırı saatte kaç kilometredir?",
    secenekler: ["90", "110", "120", "130"],
    dogruIndex: 1,
    aciklama: "Otomobiller için hız sınırları: Yerleşim yeri içi 50 km/s, şehirler arası çift yönlü yollar 90 km/s, bölünmüş yollar 110 km/s, KGM otoyolları 130 km/s (Yap-İşlet-Devret otoyollarında 140 km/s)'dir.",
    zorluk: "kolay"
  },
  {
    id: "tr-002",
    dersId: "trafik",
    konuId: "isikli-isaretler",
    metin: "Kırmızı ışıkla birlikte yanan sarı ışık sürücüye neyi bildirir?",
    secenekler: ["Yolun trafiğe kapanmak üzere olduğunu", "Harekete hazırlanılması gerektiğini", "Yavaşlayıp durulması gerektiğini", "Yalnızca sağa dönüş yapılabileceğini"],
    dogruIndex: 1,
    aciklama: "Kırmızı ışıkla birlikte yanan sarı ışık, yeşil ışığın yanmak üzere olduğunu ve sürücünün kalkışa hazırlanması gerektiğini bildirir.",
    zorluk: "kolay"
  },
  {
    id: "tr-003",
    dersId: "trafik",
    konuId: "cevre-guvenlik",
    metin: "Sürücülerin önlerinde giden araçları güvenli bir mesafeden takip etmeleri zorunludur. Bu 'takip mesafesi' aracın kilometre cinsinden saatteki hızının en az ne kadarı olmalıdır?",
    secenekler: ["Hızın yarısı kadar metre", "Hızın tamamı kadar metre", "Hızın üçte biri kadar metre", "Sabit olarak 50 metre"],
    dogruIndex: 0,
    aciklama: "Normal hava ve yol şartlarında güvenli takip mesafesi, aracın kilometre cinsinden saatteki hızının en az yarısı kadar (örneğin 90 km/s hızla giden aracın takip mesafesi 45 metre) olmalıdır.",
    zorluk: "kolay"
  },
  {
    id: "tr-004",
    dersId: "trafik",
    konuId: "gecis-ustunlugu",
    metin: "Kavşaklarda geçiş hakkı kurallarına göre, trafik polisi, ışık veya işaret levhası bulunmayan kontrolsüz bir kavşakta karşılaşan araçlardan hangisi ilk geçiş hakkına sahiptir?",
    secenekler: ["Hızı en yüksek olan araç", "Dönüş yapan araç", "Sağdan gelen araç", "Ağır vasıta olan araç"],
    dogruIndex: 2,
    aciklama: "Eşdeğer yolların kesiştiği kontrolsüz kavşaklarda, aksine bir kural yoksa, her sürücü kendi sağından gelen araca ilk geçiş hakkını vermek zorundadır.",
    zorluk: "orta"
  },
  {
    id: "tr-005",
    dersId: "trafik",
    konuId: "gecis-ustunlugu",
    metin: "Aşağıdaki araçlardan hangisi, görev halindeyken (sirenleri ve tepe lambaları açıkken) trafik kurallarına (kırmızı ışık, hız limiti) uymak zorunda DEĞİLDİR?",
    secenekler: ["Yolcu otobüsü", "Makam aracı", "İtfaiye aracı", "Öğrenci servisi"],
    dogruIndex: 2,
    aciklama: "Cankurtaran, itfaiye, zabıta ile afet ve acil durum araçları görev hâlindeyken trafik kısıtlama ve yasaklarına bağlı değildir. Ancak duyulur ve görünür işaret vermek, can ve mal güvenliğini tehlikeye atmamak zorundadırlar.",
    zorluk: "kolay"
  },
  {
    id: "tr-006",
    dersId: "trafik",
    konuId: "sollama",
    metin: "Aşağıdaki yerlerden hangisinde öndeki aracı geçmek (sollama yapmak) YASAK değildir?",
    secenekler: ["Yaya ve okul geçitlerine yaklaşırken", "Görüşün yetersiz olduğu tepe üstleri ve dönemeçlerde", "İki yönlü trafiğin kullanıldığı köprü ve tünellerde", "Yeterli görüş olan bölünmüş yollarda"],
    dogruIndex: 3,
    aciklama: "Yaya geçitleri, tepe üstleri, virajlar, köprüler ve tüneller gibi görüşün kısıtlı veya yaya riskinin yüksek olduğu yerlerde sollama yapmak yasaktır. Bölünmüş yollarda ise kurallara uygun sollama yapılabilir.",
    zorluk: "kolay"
  },
  {
    id: "tr-007",
    dersId: "trafik",
    konuId: "yer-isaretlemeleri",
    metin: "Yol üzerine çizilmiş kesikli çizgi sürücülere neyi bildirir?",
    secenekler: ["Şerit değiştirmenin yasak olduğunu", "Yolun bu kesiminin tek yönlü olduğunu", "Kurallara uyarak şerit değiştirilebileceğini", "Yol kenarına park edilebileceğini"],
    dogruIndex: 2,
    aciklama: "Devamlı (düz) çizgi sollama ve şerit değiştirme yasağını; kesikli çizgi ise uygun şartlarda öndeki aracın geçilebileceğini bildirir.",
    zorluk: "kolay"
  },
  {
    id: "tr-008",
    dersId: "trafik",
    konuId: "aydinlatma-sinyal",
    metin: "Geceleri karşıdan gelen bir araçla karşılaşıldığında veya öndeki araç yakından takip edildiğinde hangi farların kullanılması zorunludur?",
    secenekler: ["Uzun hüzmeli (uzun) farların", "Kısa hüzmeli (kısa) farların", "Sis farlarının", "Dörtlü ikaz flaşörlerinin"],
    dogruIndex: 1,
    aciklama: "Karşıdan gelen sürücünün ve öndeki sürücünün dikiz aynasından gözünün kamaşmasını önlemek için karşılaşmalarda ve takiplerde mutlaka kısa farlar kullanılmalıdır.",
    zorluk: "kolay"
  },
  {
    id: "tr-009",
    dersId: "trafik",
    konuId: "belgeler-cezalar",
    metin: "Aday sürücü olmayan hususi otomobil sürücüsü için yasal alkol sınırı kaç promildir?",
    secenekler: ["0.00 promil", "0.20 promil", "0.50 promil", "1.00 promil"],
    dogruIndex: 2,
    aciklama: "Hususi otomobil sürücülerinde sınır 0.50 promildir. Diğer bütün araçların (taksi, kamyonet, motosiklet vb.) sürücülerinde ve aday sürücülerde 0.20 promildir.",
    zorluk: "orta"
  },
  {
    id: "tr-010",
    dersId: "trafik",
    konuId: "gecis-ustunlugu",
    metin: "Geçiş üstünlüğüne sahip araçların (Ambulans, İtfaiye, Polis) bir kavşakta aynı anda karşılaşması durumunda ilk geçiş hakkı sırası nasıl olmalıdır?",
    secenekler: ["1. İtfaiye, 2. Ambulans, 3. Polis", "1. Ambulans, 2. İtfaiye, 3. Polis", "1. Polis, 2. İtfaiye, 3. Ambulans", "Kavşağa ilk gelen önce geçer"],
    dogruIndex: 1,
    aciklama: "Karşılaşma sırası: 1) cankurtaran, 2) itfaiye ve orman yangınıyla mücadele araçları, 3) polis, jandarma gibi zabıta araçları; ardından trafik ile afet ve acil durum görevlilerinin araçları gelir.",
    zorluk: "zor"
  },
  {
    id: "tr-011",
    dersId: "trafik",
    konuId: "duraklama-park",
    metin: "Park etmenin yasak olduğu yerleri belirten işaret levhasının bulunmadığı bir yolda, yangın musluklarına her iki yönden kaç metre mesafe içinde park etmek yasaktır?",
    secenekler: ["5 metre", "10 metre", "15 metre", "20 metre"],
    dogruIndex: 0,
    aciklama: "Yangın musluklarına (hidrantlara) acil durumlarda itfaiyenin yanaşabilmesi için her iki yönden 5 metrelik mesafe içinde araç park etmek yasaktır.",
    zorluk: "zor"
  },
  {
    id: "tr-012",
    dersId: "trafik",
    konuId: "belgeler-cezalar",
    metin: "Aşağıdakilerden hangisi trafik kazalarında asli kusur sayılan hâllerdendir?",
    secenekler: ["Kırmızı ışıkta geçmek", "Gündüz farları açık araç kullanmak", "Araçta yedek lastik bulundurmamak", "Araçta ilk yardım çantası bulundurmamak"],
    dogruIndex: 0,
    aciklama: "Kırmızı ışıkta veya görevlinin dur işaretinde geçmek, arkadan çarpmak, geçme yasağı olan yerde geçmek ve kavşakta geçiş önceliğine uymamak asli kusur sayılan hâllerdendir.",
    zorluk: "kolay"
  },
  {
    id: "tr-013",
    dersId: "trafik",
    konuId: "trafik-isaretleri",
    metin: "Trafik görevlisinin her iki kolunu omuz hizasında yere paralel olarak iki yana açtığı duruş pozisyonu sürücülere neyi ifade eder?",
    secenekler: [
      "Bütün yönlerin trafiğe kapandığını",
      "Kolların gösterdiği yönün açık, ön ve arkanın kapalı olduğunu",
      "Ön ve arkanın açık, kolların gösterdiği yönün kapalı olduğunu",
      "Yalnızca sağa ve sola dönüşlerin serbest olduğunu",
    ],
    dogruIndex: 1,
    aciklama: "Trafik görevlisinin kollarını iki yana açtığı pozisyonda, kolların gösterdiği doğrultudaki (sağ ve sol omuz hizası) yollar trafiğe AÇIK, görevlinin ön ve arka cephesine bakan yollar trafiğe KAPALIDIR.",
    zorluk: "orta"
  },
  {
    id: "tr-014",
    dersId: "trafik",
    konuId: "sollama",
    metin: "Trafikte arkasından yaklaşan bir aracın kendisini geçmek (sollamak) istediğini bildiren ışıklı veya sesli işaretini (selektör veya korna) alan bir sürücü ne yapmalıdır?",
    secenekler: ["Hızını artırıp öndeki araçla arasını kapatmalıdır", "Sola yaklaşıp geçişin uygun olmadığını göstermelidir", "Hızını artırmamalı, şeridini koruyup geçişi kolaylaştırmalıdır", "Sol sinyal vererek geçişe hazır olduğunu bildirmelidir"],
    dogruIndex: 2,
    aciklama: "Sollanan araç sürücüsü hızını sabit tutmalı, bulunduğu şeridi izlemeli ve geçiş yapan araca engel olmamalıdır.",
    zorluk: "kolay"
  },
  {
    id: "tr-015",
    dersId: "trafik",
    konuId: "belgeler-cezalar",
    metin: "B Sınıfı sürücü belgesi alan bir kişi, aşağıdaki araçlardan hangisini KULLANAMAZ?",
    secenekler: ["Otomobil", "Kamyonet (3.500 kg'a kadar)", "Traktör", "Motosiklet (A Sınıfı)"],
    dogruIndex: 3,
    aciklama: "B sınıfı ehliyet; Otomobil, Kamyonet ve Traktör kullanabilir. Ancak A sınıfı (Motor) kullanabilmek için özel motosiklet ehliyeti gereklidir (Moped hariç).",
    zorluk: "orta"
  },
  {
    id: "tr-016",
    dersId: "trafik",
    konuId: "gecis-ustunlugu",
    metin: "Aksine bir işaret bulunmayan dönel kavşaklara yaklaşan bir sürücü nasıl davranmalıdır?",
    secenekler: [
      "Kavşak içindeki araçlara yol vermelidir",
      "Sağdan yaklaştığı için önce kendisi geçmelidir",
      "Kavşağa önce ulaşan araç olduğunu görürse durmadan girmelidir",
      "Ada etrafında dönmeden en kısa yoldan sola geçmelidir",
    ],
    dogruIndex: 0,
    aciklama: "Dönel kavşaklarda aksine bir işaret yoksa, ilk geçiş hakkı her zaman kavşak İÇİNDE dönmekte olan araçlarındır.",
    zorluk: "orta"
  },
  {
    id: "tr-017",
    dersId: "trafik",
    konuId: "duraklama-park",
    metin: "Aşağıdaki yerlerin hangisinde duraklama yapmak yasaktır?",
    secenekler: ["Taşıt yolu kenarındaki ceplerde", "Yerleşim yerinde trafik levhalarına 10 metre kala", "Yerleşim yeri dışında kavşağa 200 metre kala", "Tek yönlü yolun sağ kenarında"],
    dogruIndex: 1,
    aciklama: "İşaret levhalarına yaklaşım yönünde yerleşim yeri içinde 15 metre, yerleşim yeri dışında 100 metre mesafe içinde duraklamak ve park etmek yasaktır. 10 metre bu yasak alanın içindedir.",
    zorluk: "zor"
  },
  {
    id: "tr-018",
    dersId: "trafik",
    konuId: "belgeler-cezalar",
    metin: "Yeni alınan 0 km (Sıfır) bir hususi otomobilin ilk muayenesi kaç yaş (yıl) sonunda yaptırılmalıdır?",
    secenekler: ["1 yıl", "2 yıl", "3 yıl", "5 yıl"],
    dogruIndex: 2,
    aciklama: "Sıfır alınan hususi otomobillerin ilk muayenesi 3. yılın sonunda yapılır, ondan sonra ise her 2 yılda bir tekrarlanır. (Ticari araçlarda her yıldır.)",
    zorluk: "orta"
  },
  {
    id: "tr-019",
    dersId: "trafik",
    konuId: "gecis-ustunlugu",
    metin: "İki yönlü dar bir dağ yolunda (eğimli yolda) karşılaşan inen araç ile çıkan araç sürücüleri arasında geçiş hakkı kuralı nasıldır?",
    secenekler: ["Çıkan araç, inen araca yol verir", "İnen araç, çıkan araca yol verir", "Hafif araç, ağır araca yol verir", "Dar kesime sonra ulaşan araç yol verir"],
    dogruIndex: 1,
    aciklama: "Eğimli (yokuşlu) iki yönlü dar yollarda aksi bir işaret yoksa, daima inen araç, çıkan araca yol vermek, gerekirse sağa yanaşıp durmak veya geri gitmek zorundadır.",
    zorluk: "orta"
  },
  {
    id: "tr-020",
    dersId: "trafik",
    konuId: "cevre-guvenlik",
    metin: "Çocukların otomobilde taşınmasıyla ilgili aşağıdakilerden hangisi doğrudur?",
    secenekler: ["Çocuk koltuğu yalnızca şehirler arası yolculuklarda zorunludur", "Boyu 150 cm'den kısa ve 36 kg'dan hafif çocukta çocuk koltuğu zorunludur", "Arka koltukta bir yetişkinin kucağında oturan çocuk için koltuk gerekmez", "Çocuk koltuğu zorunluluğu çocuk 3 yaşını doldurunca sona erer"],
    dogruIndex: 1,
    aciklama: "Boyu 150 cm'den kısa ve 36 kg'dan hafif çocuklar, ağırlıklarına uygun çocuk bağlama sistemiyle taşınır. Boyu 135 cm'den uzun olanlar ön koltuk dışındaki koltuklarda emniyet kemeriyle de oturabilir.",
    zorluk: "orta"
  },
  {
    id: "tr-021",
    dersId: "trafik",
    konuId: "yaya-gecit",
    metin: "Işıksız bir yaya geçidine yaklaşan sürücü ne yapmalıdır?",
    secenekler: ["Yaya henüz yola inmediyse aynı hızla geçmeli", "Kornayla uyarıp yayanın kaldırımda beklemesini sağlamalı", "Yavaşlayıp geçen veya geçmek üzere olan yayaya yol vermeli", "Yalnızca trafik görevlisi varsa yavaşlamalı"],
    dogruIndex: 2,
    aciklama: "Yaya geçitlerinde ilk geçiş hakkı mutlak suretle yayalarındır. Sürücüler yaklaşırken hızını azaltmalı ve yayalara yol vermelidir.",
    zorluk: "kolay"
  },
  {
    id: "tr-022",
    dersId: "trafik",
    konuId: "belgeler-cezalar",
    metin: "Ülkemizde tescil belgesi (ruhsat) ve tescil plakası olmadan karayoluna çıkarılan araçlar hakkında uygulanacak yaptırım nedir?",
    secenekler: [
      "Sürücüye 7 gün tescil süresi tanınır, yola devam eder",
      "Para cezası uygulanır ve araç trafikten men edilir",
      "Yalnızca sürücüye 20 ceza puanı yazılır, araç bırakılır",
      "Araç yalnızca şehirler arası yollarda trafikten men edilir",
    ],
    dogruIndex: 1,
    aciklama: "Plakasız ve tescilsiz araçla karayoluna çıkmak yasaktır; idari para cezası uygulanır ve araç trafikten men edilir.",
    zorluk: "orta"
  },
  {
    id: "tr-023",
    dersId: "trafik",
    konuId: "isikli-isaretler",
    metin: "Aralıklı (fasılalı) olarak yanıp sönen kırmızı ışık, sürücüye hangi trafik işaret levhası ile aynı anlamı taşır?",
    secenekler: ["Yol Ver levhası", "Dur levhası", "Girişi Olmayan Yol levhası", "İleri Mecburi Yön levhası"],
    dogruIndex: 1,
    aciklama: "Fasılalı yanan kırmızı ışık 'DUR' levhası ile aynı anlamdadır. Sürücü mutlaka durmalı, yolu kontrol ettikten sonra geçmelidir.",
    zorluk: "kolay"
  },
  {
    id: "tr-024",
    dersId: "trafik",
    konuId: "aydinlatma-sinyal",
    metin: "Sisli, karlı ve sağanak yağmurlu havalarda (görüşün yetersiz olduğu durumlarda) gündüz vakti bile araçlarda hangi farların kullanılması zorunludur?",
    secenekler: ["Yalnızca park lambalarının", "Uzağı gösteren (uzun) farların", "Yakını gösteren (kısa) farların", "Dörtlü ikaz lambalarının"],
    dogruIndex: 2,
    aciklama: "Sis, kar veya şiddetli yağmur gibi görüşün azaldığı durumlarda gündüz bile yakını gösteren farlar yakılır; varsa sis farları da kullanılır.",
    zorluk: "orta"
  },
  {
    id: "tr-025",
    dersId: "trafik",
    konuId: "cevre-guvenlik",
    metin: "Otoyollarda (Erişme Kontrollü Karayollarında) aşağıdakilerden hangisinin yapılması YASAKTIR?",
    secenekler: ["Şerit değiştirmek", "Geri geri gitmek", "Öndeki aracı soldan geçmek", "130 km/s hızla gitmek"],
    dogruIndex: 1,
    aciklama: "Otoyollarda durmak, duraklamak, park etmek, geri gitmek, geriye dönmek ve zorunluluk yokken 40 km/s asgari hızın altında gitmek yasaktır.",
    zorluk: "kolay"
  }
];
