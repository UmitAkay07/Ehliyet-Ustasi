import type { Soru } from "@/types";

/**
 * MEB E-Sınavı Standardında Özgün Orta ve Zor Sorular (65 soru).
 * - Öncüllü (I, II, III) sorular, vaka ve arıza analizleri, mevzuat ayrımları.
 * - Dağılım: Trafik 25, İlk Yardım 18, Motor 14, Trafik Adabı 8.
 * - Telif riski sıfır (özgün ifadeler); değişken ceza TL tutarı / sınav ücreti içermez.
 */
export const MEB_KALITE_SORULARI: Soru[] = [
  // ═══════════════════════════════════════════════════════════
  // TRAFİK VE ÇEVRE BİLGİSİ (25 soru)
  // ═══════════════════════════════════════════════════════════
  {
    id: "meb-tr-01",
    dersId: "trafik",
    konuId: "belgeler-cezalar",
    metin:
      "Aşağıdakilerden hangileri trafik kazalarında asli kusur sayılan hallerdendir?\n\nI. Kırmızı ışıklı trafik işaretinde veya yetkili memurun dur işaretinde geçmek\nII. Arkadan çarpmak\nIII. Geçme yasağı olan yerlerde öndeki aracı geçmek",
    secenekler: ["Yalnız I", "I ve II", "II ve III", "I, II ve III"],
    dogruIndex: 3,
    aciklama:
      "KTK madde 84'e göre kırmızı ışıkta/memurun dur işaretinde geçmek, arkadan çarpmak ve geçme yasağı olan yerlerde sollama yapmak trafik kazalarında asli kusur sayılır.",
    zorluk: "orta",
  },
  {
    id: "meb-tr-02",
    dersId: "trafik",
    konuId: "gecis-ustunlugu",
    metin:
      "Geçiş üstünlüğüne sahip araç sürücülerinin bu hakkı kullanabilmesi için aşağıdaki koşullardan hangileri birlikte bulunmalıdır?\n\nI. Aracın görev halinde olması\nII. Sesli ve ışıklı uyarı (siren ve tepe lambası) işaretlerinin birlikte kullanılması\nIII. Başkalarının can ve mal güvenliğinin tehlikeye atılmaması",
    secenekler: ["Yalnız I", "I ve II", "I ve III", "I, II ve III"],
    dogruIndex: 3,
    aciklama:
      "Geçiş üstünlüğü yalnızca görev halindeyken, duyulur/görülür uyarı işaretleri verilerek ve halkın can-mal güvenliğini tehlikeye sokmamak şartıyla kullanılabilir.",
    zorluk: "orta",
  },
  {
    id: "meb-tr-03",
    dersId: "trafik",
    konuId: "cevre-guvenlik",
    metin:
      "Bozulan bir aracın başka bir araç tarafından çekilmesi sırasında uyulması gereken kurallarla ilgili aşağıdakilerden hangisi YANLIŞTIR?",
    secenekler: [
      "Çeken ve çekilen araçta yük veya yolcu taşınmamalıdır",
      "İki araç arasındaki bağlantı çeki halatı ise uzunluğu en fazla 5 metre olmalıdır",
      "Freni bozuk bir araç çekilirken iki araç arasındaki bağlantı en fazla 1 metrelik çeki demiri ile yapılmalıdır",
      "Çekilen aracın hızı otoyollarda saatte 70 km'ye kadar çıkarılabilir",
    ],
    dogruIndex: 3,
    aciklama:
      "Bozulan araç çekilirken freni sağlam ise saatte en fazla 20 km, freni bozuk ise (çeki demiri ile) saatte en fazla 15 km hız yapılabilir. 70 km/s kesinlikle yasaktır.",
    zorluk: "zor",
  },
  {
    id: "meb-tr-04",
    dersId: "trafik",
    konuId: "duraklama-park",
    metin:
      "Yerleşim yeri dışındaki karayollarında aşağıdaki mesafe eşleştirmelerinden hangisi DOĞRUDUR?",
    secenekler: [
      "Kavşak ve bağlantı yollarına 5 m içinde duraklama yasaktır",
      "Tepelere, dönemeçlere ve kavşaklara 100 m içinde duraklama yasaktır",
      "Yangın musluklarına her iki yönden 15 m içinde park yasaktır",
      "Otobüs durak levhalarına her iki yönden 5 m içinde park yasaktır",
    ],
    dogruIndex: 1,
    aciklama:
      "Yerleşim yeri dışında kavşak, tünel, köprü ve bağlantı yollarına 100 m içinde duraklama/park yasaktır (yerleşim içinde 5 m). Yangın musluğu 5 m, otobüs durağı 15 m'dir.",
    zorluk: "zor",
  },
  {
    id: "meb-tr-05",
    dersId: "trafik",
    konuId: "belgeler-cezalar",
    metin:
      "Aday sürücülük (ilk kez ehliyet alındıktan sonraki 2 yıl) süresince aşağıdakilerden hangisi sürücü belgesinin DAİMİ OLARAK İPTAL edilmesine neden olur?\n\nI. 0.20 promilin üzerinde alkollü olarak araç kullanılması\nII. Trafik ışıklarının üç kez ihlal edilmesi\nIII. Toplam 75 ceza puanının doldurulması",
    secenekler: ["Yalnız I", "I ve II", "II ve III", "I, II ve III"],
    dogruIndex: 3,
    aciklama:
      "Aday sürücülükte 0.20 promil üstü alkol, 3 kez kırmızı ışık/hız/emniyet kemeri/yaya önceliği ihlali veya 75 ceza puanının aşılması ehliyetin daimi iptaline yol açar.",
    zorluk: "zor",
  },
  {
    id: "meb-tr-06",
    dersId: "trafik",
    konuId: "belgeler-cezalar",
    metin:
      "Yeni tip sürücü belgelerinin geçerlilik süreleriyle ilgili aşağıdakilerden hangisi doğrudur?",
    secenekler: [
      "B sınıfı 5 yıl, C ve D sınıfları 10 yıl geçerlidir",
      "B sınıfı 10 yıl, C, CE, D ve DE sınıfları 5 yıl geçerlidir",
      "Tüm sürücü belgesi sınıfları ömür boyu geçerlidir",
      "Tüm sürücü belgesi sınıfları her 3 yılda bir yenilenmelidir",
    ],
    dogruIndex: 1,
    aciklama:
      "M, A1, A2, A, B1, B, BE, F ve G sınıfı sürücü belgeleri 10 yıl; C1, C1E, C, CE, D1, D1E, D ve DE sınıfı sürücü belgeleri ise 5 yıl süreyle geçerlidir.",
    zorluk: "zor",
  },
  {
    id: "meb-tr-07",
    dersId: "trafik",
    konuId: "hiz-kurallari",
    metin:
      "Şehirler arası iki yönlü bir karayolunda aksine bir işaret bulunmadıkça otomobil, otobüs ve kamyon için azami hız sınırları sırasıyla kaç km/s'dir?",
    secenekler: [
      "90 - 80 - 80",
      "110 - 90 - 85",
      "90 - 90 - 80",
      "100 - 85 - 70",
    ],
    dogruIndex: 0,
    aciklama:
      "Şehirler arası çift yönlü (bölünmemiş) karayollarında azami hız sınırları: Otomobil 90 km/s, Otobüs 80 km/s, Kamyon 80 km/s'dir.",
    zorluk: "zor",
  },
  {
    id: "meb-tr-08",
    dersId: "trafik",
    konuId: "hiz-kurallari",
    metin:
      "Tehlikeli madde taşıyan araç sürücülerinin yerleşim yeri dışındaki karayollarında diğer araçları en az kaç metre mesafeden takip etmeleri ve hız sınırlarıyla ilgili kural nedir?",
    secenekler: [
      "En az 20 m takip mesafesi bırakırlar ve otomobil hız sınırlarına uyarlar",
      "En az 50 m takip mesafesi bırakırlar; hızları yerleşim içinde 30, bölünmemiş yolda 50, bölünmüş yolda 60, otoyolda 70 km/s'yi geçemez",
      "En az 30 m takip mesafesi bırakırlar ve otoyolda en fazla 90 km/s hız yapabilirler",
      "Sadece gece saatlerinde seyahat edebilirler, takip mesafesi hızın yarısıdır",
    ],
    dogruIndex: 1,
    aciklama:
      "Tehlikeli madde taşıyan araçlar yerleşim dışında en az 50 m takip mesafesi bırakır; azami hızları yerleşim içi 30, şehir dışı çift yönlü 50, bölünmüş yol 60 ve otoyol 70 km/s'dir.",
    zorluk: "zor",
  },
  {
    id: "meb-tr-09",
    dersId: "trafik",
    konuId: "cevre-guvenlik",
    metin:
      "Otoyola (erişme kontrollü karayoluna) aşağıdaki araç veya yol kullanıcılarından hangilerinin girmesi YASAKTIR?\n\nI. Yayalar ve hayvanlar\nII. Bisiklet ve motorlu bisikletler (moped)\nIII. Lastik tekerlekli traktör ve iş makineleri",
    secenekler: ["Yalnız I", "I ve II", "II ve III", "I, II ve III"],
    dogruIndex: 3,
    aciklama:
      "Otoyollara yayaların, hayvanların, motorsuz araçların, bisiklet/mopedlerin, lastik tekerlekli traktörlerin ve izin alınmamış iş makinelerinin girmesi kesinlikle yasaktır.",
    zorluk: "orta",
  },
  {
    id: "meb-tr-10",
    dersId: "trafik",
    konuId: "sollama",
    metin:
      "Aşağıdaki yerlerin hangisinde öndeki aracı geçmek (sollama yapmak) YASAKTIR?\n\nI. Görüşün yetersiz olduğu tepe üstlerine ve dönemeçlere yaklaşırken\nII. Yaya ve okul geçitlerine yaklaşırken\nIII. Demiryolu (hemzemin) geçitlerinde ve bunlara yaklaşırken",
    secenekler: ["Yalnız I", "I ve II", "I ve III", "I, II ve III"],
    dogruIndex: 3,
    aciklama:
      "Tepe üstleri, dönemeçler, yaya/okul geçitleri, kavşaklar, hemzemin geçitler ile iki yönlü trafiğin kullanıldığı köprü ve tünellerde öndeki aracı geçmek yasaktır.",
    zorluk: "orta",
  },
  {
    id: "meb-tr-11",
    dersId: "trafik",
    konuId: "gecis-ustunlugu",
    metin:
      "Kontrolsüz bir kavşakta karşılaşan aşağıdaki araç çiftlerinden hangisinde İLK GEÇİŞ HAKKI yanlış verilmiştir?",
    secenekler: [
      "Tali yoldan çıkan otomobil - Ana yoldaki traktör → Ana yoldaki traktör önce geçer",
      "Motorsuz at arabası - Motorlu otomobil (eşdeğer yollar) → Otomobil önce geçer",
      "Tramvay hattı bulunan yoldaki tramvay - Otomobil → Tramvay önce geçer",
      "Dönel kavşağa yeni giren otomobil - Dönel kavşak içindeki otomobil → Yeni giren önce geçer",
    ],
    dogruIndex: 3,
    aciklama:
      "Dönel kavşaklarda daima kavşak (ada) İÇİNDE bulunan araç önce geçer; yeni giren araç ona yol vermek zorundadır. Ana yoldaki araç (traktör dahi olsa) tali yoldakine göre önceliklidir.",
    zorluk: "zor",
  },
  {
    id: "meb-tr-12",
    dersId: "trafik",
    konuId: "aydinlatma-sinyal",
    metin:
      "Uzağı gösteren (uzun) farların kullanımıyla ilgili aşağıdakilerden hangisi doğrudur?",
    secenekler: [
      "Yerleşim yeri içindeki aydınlatılmış caddelerde sürekli yakılmalıdır",
      "Yerleşim yeri dışındaki aydınlatması yetersiz yollarda, karşıdan veya önden araç yokken kullanılır",
      "Yoğun sisli havalarda görüş mesafesini artırmak için mutlaka uzun far açılmalıdır",
      "Öndeki aracı yakından takip ederken yolu daha net görmek için yakılır",
    ],
    dogruIndex: 1,
    aciklama:
      "Uzun farlar yalnızca yerleşim dışında aydınlatması yetersiz yollarda ve önde/karşıda sürücünün gözünü kamaştıracak araç yokken kullanılır; siste uzun far geri yansıma yaparak görüşü bozar.",
    zorluk: "orta",
  },
  {
    id: "meb-tr-13",
    dersId: "trafik",
    konuId: "trafik-isaretleri",
    metin:
      "Trafik işaret levhalarının şekil ve anlam ilişkisinde aşağıdakilerden hangisi YANLIŞ eşleştirilmiştir?",
    secenekler: [
      "Üçgen levhalar → Tehlike uyarı işaretleri",
      "Yuvarlak (kırmızı kenarlı) levhalar → Trafik tanzim (yasaklama ve kısıtlama) işaretleri",
      "Kare veya dikdörtgen levhalar → Bilgi işaretleri",
      "Ters üçgen levha → Ana yol başlangıcı işareti",
    ],
    dogruIndex: 3,
    aciklama:
      "Ters üçgen levha 'Ana Yol' değil 'YOL VER' işaretidir (tali yolda bulunur). Ana yol levhası beyaz kenarlı sarı eşkenar dörtgendir.",
    zorluk: "orta",
  },
  {
    id: "meb-tr-14",
    dersId: "trafik",
    konuId: "yer-isaretlemeleri",
    metin:
      "Taşıt yolu üzerinde çizilen 'yavaşlama uyarı çizgileri' (gittikçe sıklaşan enine çizgiler) sürücüye neyi bildirir?",
    secenekler: [
      "İleride sollama şeridinin başlayacağını",
      "Kavşak, gişe veya tehlikeli bir kesime yaklaşıldığını; hızın kademeli azaltılması gerektiğini",
      "Yolun yalnızca ağır vasıtalara ayrıldığını",
      "Bu bölgede araçların kısa süreli park edebileceğini",
    ],
    dogruIndex: 1,
    aciklama:
      "Sıklaşan enine yavaşlama uyarı çizgileri sürücüde hızın arttığı algısı uyandırarak kavşak, gişe veya dönemeç öncesinde hızını kademeli düşürmesini sağlar.",
    zorluk: "orta",
  },
  {
    id: "meb-tr-15",
    dersId: "trafik",
    konuId: "hiz-kurallari",
    metin:
      "Aracın hızının 50 km/s'den 100 km/s'ye çıkarılması (hızın 2 katına çıkması) halinde kuru asfalttaki fren mesafesi yaklaşık nasıl değişir?",
    secenekler: [
      "Değişmez, yalnızca tepki mesafesi artar",
      "Yaklaşık 2 katına çıkar",
      "Yaklaşık 4 katına çıkar",
      "Yaklaşık 8 katına çıkar",
    ],
    dogruIndex: 2,
    aciklama:
      "Fizik kurallarına göre kinetik enerji hızın karesiyle orantılıdır (v²). Hız 2 katına çıktığında fren mesafesi yaklaşık 4 katına, 3 katına çıktığında ise yaklaşık 9 katına çıkar.",
    zorluk: "orta",
  },
  {
    id: "meb-tr-16",
    dersId: "trafik",
    konuId: "trafik-kavramlar",
    metin:
      "Karayolları Trafik Kanunu tanımlarına göre 'gabari' kavramı aşağıdakilerden hangisini ifade eder?",
    secenekler: [
      "Bir aracın yüksüz olarak taşıyabileceği en fazla yük ağırlığını",
      "Araçların yüklü veya yüksüz olarak karayolunda güvenli seyirlerini temin amacıyla uzunluk, genişlik ve yüksekliklerini belirleyen ölçüleri",
      "Aracın tek bir dingiline düşen azami ağırlığı",
      "Aracın saatte ulaşabileceği en yüksek teknik hızı",
    ],
    dogruIndex: 1,
    aciklama:
      "Gabari, araçların karayolunda güvenli seyri için belirlenen azami uzunluk, genişlik ve yükseklik ölçüleridir. Taşıma sınırı (kapasite) ise ağırlıkla ilgilidir.",
    zorluk: "zor",
  },
  {
    id: "meb-tr-17",
    dersId: "trafik",
    konuId: "belgeler-cezalar",
    metin:
      "Aşağıdaki hallerden hangisinde sürücünün aracı trafikten men edilir?\n\nI. Zorunlu mali sorumluluk (trafik) sigortasının bulunmaması\nII. Aracın tescil plakasının okunamayacak şekilde değiştirilmiş veya hiç takılmamış olması\nIII. Sürücünün alkollü araç kullanması nedeniyle aracı kullanamayacak durumda olması ve başka yetkili sürücü bulunmaması",
    secenekler: ["Yalnız I", "I ve II", "II ve III", "I, II ve III"],
    dogruIndex: 3,
    aciklama:
      "Zorunlu trafik sigortasız araçlar, plakasız/sahte plakalı araçlar ve sürücüsü araç kullanmaktan men edilip teslim edecek yetkili kişi bulunmayan araçlar trafikten men edilir.",
    zorluk: "orta",
  },
  {
    id: "meb-tr-18",
    dersId: "trafik",
    konuId: "duraklama-park",
    metin:
      "Aşağıdaki yerlerin hangisinde DURAKLAMA yasaktır?\n\nI. Sol şeritte (raylı sistemin bulunduğu yollar dahil)\nII. Alt ve üst geçitler ile köprüler üzerinde\nIII. İşaret levhalarına yerleşim yeri içinde 15 metre mesafe içinde",
    secenekler: ["Yalnız I", "I ve II", "II ve III", "I, II ve III"],
    dogruIndex: 3,
    aciklama:
      "Sol şeritte, köprü ve alt/üst geçitlerde, tepe üstleri ve dönemeçlerde ve yerleşim içinde trafik işaret levhalarına 15 m (dışında 100 m) mesafede duraklama yapmak yasaktır.",
    zorluk: "orta",
  },
  {
    id: "meb-tr-19",
    dersId: "trafik",
    konuId: "yaya-gecit",
    metin:
      "Kontrolsüz bir demiryolu (hemzemin) geçidine yaklaşan sürücü ne yapmalıdır?",
    secenekler: [
      "Tren sesi duyulmuyorsa hızını koruyarak geçitten hızla geçmelidir",
      "Makul bir mesafede mutlaka durmalı, demiryolunun her iki yönünü kontrol edip tren gelmediğinden emin olduktan sonra geçmelidir",
      "Yalnızca gece saatlerinde durup uzun farlarla rayları kontrol etmelidir",
      "Öndeki araç geçiyorsa durmadan hemen arkasından geçidi aşmalıdır",
    ],
    dogruIndex: 1,
    aciklama:
      "Kontrolsüz (bariyersiz/ışıksız) hemzemin geçitlerde sürücü mutlaka durmalı, her iki yönden demiryolu aracının gelmediğinden emin olduktan sonra kontrollü şekilde geçmelidir.",
    zorluk: "orta",
  },
  {
    id: "meb-tr-20",
    dersId: "trafik",
    konuId: "belgeler-cezalar",
    metin:
      "Yasal sınırın üzerinde alkollü olarak araç kullandığı geriye doğru 5 yıl içinde İKİNCİ KEZ tespit edilen sürücünün sürücü belgesi ne kadar süreyle geri alınır?",
    secenekler: ["6 ay", "1 yıl", "2 yıl", "5 yıl"],
    dogruIndex: 2,
    aciklama:
      "Geriye doğru 5 yıl içinde alkollü araç kullanmada sürücü belgesi: 1. defada 6 ay, 2. defada 2 yıl, 3. ve daha fazlasında 5 yıl süreyle geri alınır.",
    zorluk: "zor",
  },
  {
    id: "meb-tr-21",
    dersId: "trafik",
    konuId: "sollama",
    metin:
      "Öndeki aracı geçmek (sollamak) isteyen sürücü, aşağıdaki durumlardan hangisinde sollamaya KESİNLİKLE BAŞLAMAMALIDIR?\n\nI. Arkadan gelen başka bir araç kendisini geçmeye başlamışsa\nII. Önündeki araç da başka bir aracı geçme niyetiyle sol sinyal vermişse\nIII. Geçiş için kullanılacak şerit, geçişi tamamlayacak kadar boş ve görünür değilse",
    secenekler: ["Yalnız III", "I ve III", "II ve III", "I, II ve III"],
    dogruIndex: 3,
    aciklama:
      "Sollamaya başlamadan önce arkadan geçen araç olmaması, öndeki aracın başka bir aracı geçmeye kalkışmamış olması ve karşı şeridin/görüşün tamamen güvenli olması şarttır.",
    zorluk: "orta",
  },
  {
    id: "meb-tr-22",
    dersId: "trafik",
    konuId: "isikli-isaretler",
    metin:
      "Aralıklı (fasılalı) yanıp sönen kırmızı ışık ile aralıklı yanıp sönen sarı ışık arasındaki fark nedir?",
    secenekler: [
      "Fasılalı kırmızı yavaşlayıp geçmeyi, fasılalı sarı ise mutlaka durmayı gerektirir",
      "Fasılalı kırmızı 'DUR' levhasıyla (mutlaka dur ve yol ver), fasılalı sarı 'YOL VER' levhasıyla (yavaşla ve dikkatli geç) aynı anlamdadır",
      "Her ikisi de ışığın arızalı olduğunu ve trafik polisinin bekleneceğini gösterir",
      "Fasılalı kırmızı yalnızca yayalar, fasılalı sarı yalnızca ağır vasıtalar içindir",
    ],
    dogruIndex: 1,
    aciklama:
      "Fasılalı kırmızı ışık = DUR levhası (tam duruş zorunlu, yol ver, güvenli ise geç). Fasılalı sarı ışık = YOL VER / uyarı anlamı (yavaşla ve dikkatli geç).",
    zorluk: "orta",
  },
  {
    id: "meb-tr-23",
    dersId: "trafik",
    konuId: "cevre-guvenlik",
    metin:
      "Çevre kirliliğini ve yakıt tüketimini azaltmak amacıyla sürücünün aşağıdakilerden hangisini yapması YANLIŞTIR?",
    secenekler: [
      "Araç bakımlarını ve hava/yakıt filtresi değişimlerini zamanında yaptırmak",
      "Lastik hava basınçlarını üretici tavsiyesinde tutmak",
      "Kısa mesafelerde dahi aracı yüksek devirde kullanıp ani hızlanma ve sert fren yapmak",
      "Gereksiz ağırlıkları bagajdan çıkarmak ve uzun beklemelerde motoru durdurmak",
    ],
    dogruIndex: 2,
    aciklama:
      "Yüksek devir, ani kalkış ve sert frenleme hem yakıt tüketimini hem de zararlı egzoz gazı emisyonunu ciddi oranda artırır.",
    zorluk: "kolay",
  },
  {
    id: "meb-tr-24",
    dersId: "trafik",
    konuId: "trafik-isaretleri",
    metin:
      "Aşağıdaki trafik levhalarından hangisi sürücüye 'ileriye doğru geçişin tamamen kapalı olduğunu (ters yön)' bildirir?",
    secenekler: [
      "Kırmızı daire içinde yatay kalın beyaz çubuk bulunan 'Girişi Olmayan Yol' levhası",
      "Mavi zemin içinde beyaz yukarı ok bulunan 'İleri Mecburi Yön' levhası",
      "Kırmızı kenarlı beyaz içi boş daire olan 'Taşıt Trafiğine Kapalı Yol' levhası",
      "Kırmızı üçgen içinde çift yönlü ok bulunan 'İki Yönlü Trafik' levhası",
    ],
    dogruIndex: 0,
    aciklama:
      "Kırmızı daire içinde yatay beyaz çizgi 'Girişi Olmayan Yol' (tek yönlü yolun ters istikameti) işaretidir; bu yönden giriş kesinlikle yasaktır ve asli kusur doğurur.",
    zorluk: "orta",
  },
  {
    id: "meb-tr-25",
    dersId: "trafik",
    konuId: "belgeler-cezalar",
    metin:
      "Aşağıdakilerden hangisi B sınıfı sürücü belgesi sahiplerinin kullanabileceği araçlar arasında yer ALMAZ?",
    secenekler: [
      "Otomobil ve kamyonet",
      "M sınıfı (moped) ve B1 sınıfı (dört tekerlekli motosiklet)",
      "F sınıfı (lastik tekerlekli traktör)",
      "D sınıfı (otobüs) ve CE sınıfı (römorklu tır)",
    ],
    dogruIndex: 3,
    aciklama:
      "B sınıfı sürücü belgesi M, B1 ve F sınıflarını kapsar (otomobil, kamyonet, moped, traktör); ancak otobüs (D) ve ağır yük/tır (C/CE) kullanımı için ayrı sınıf belgeler gerekir.",
    zorluk: "orta",
  },

  // ═══════════════════════════════════════════════════════════
  // İLK YARDIM BİLGİSİ (18 soru)
  // ═══════════════════════════════════════════════════════════
  {
    id: "meb-iy-01",
    dersId: "ilkyardim",
    konuId: "iy-tyd",
    metin:
      "Yalnız başına olan bir ilk yardımcı, bilinci kapalı ve solunumu olmayan bir YETİŞKİN ile bir BEBEK/ÇOCUK arasında 112'yi arama zamanlaması açısından nasıl farklı davranır?",
    secenekler: [
      "Her ikisinde de önce 5 tur temel yaşam desteği yapıp sonra 112'yi arar",
      "Yetişkinde bilinci kontrol edip solunum yoksa hemen 112'yi arar (önce ara); bebek/çocukta ise önce 5 tur (yaklaşık 2 dk) TYD uygulayıp sonra 112'yi arar",
      "Bebek/çocukta hemen 112'yi arar, yetişkinde önce 5 tur TYD uygular",
      "Her ikisinde de 112'yi aramadan sağlık ekibinin gelmesini bekler",
    ],
    dogruIndex: 1,
    aciklama:
      "Yetişkinlerde ani kalp durması çoğunlukla kalp kaynaklıdır (erken 112/AED hayat kurtarır). Bebek ve çocuklarda ise çoğunlukla solunum kaynaklı olduğu için yalnız kurtarıcı önce 5 tur TYD yapıp sonra 112'yi arar.",
    zorluk: "zor",
  },
  {
    id: "meb-iy-02",
    dersId: "ilkyardim",
    konuId: "iy-kanama-sok",
    metin:
      "Aşağıdaki yaralanma durumlarından hangisinde yaralıya ŞOK POZİSYONU (ayakları 30 cm yukarı kaldırma) KESİNLİKLE VERİLMEZ?\n\nI. Baş yaralanması ve kulak/burundan kan gelmesi\nII. Göğüs yaralanması ve solunum güçlüğü\nIII. Omurga veya bacak kırığı şüphesi",
    secenekler: ["Yalnız I", "I ve II", "II ve III", "I, II ve III"],
    dogruIndex: 3,
    aciklama:
      "Baş travmasında (kafa içi basıncı artırır), göğüs travmasında (solunumu zorlaştırır) ve omurga/bacak kırıklarında şok pozisyonu verilmez.",
    zorluk: "zor",
  },
  {
    id: "meb-iy-03",
    dersId: "ilkyardim",
    konuId: "iy-kanama-sok",
    metin:
      "Turnike (boğucu sargı) uygulamasıyla ilgili aşağıdakilerden hangisi YANLIŞTIR?",
    secenekler: [
      "Yalnızca tek kemikli bölgeye (üst kol veya uyluk) uygulanır",
      "Tel, ip veya kesici ince malzeme yerine en az 8-10 cm genişliğinde sargı malzemesi kullanılır",
      "Uygulama saati yaralının görülebilecek bir yerine mutlaka yazılır",
      "Turnike uygulanan bölgenin üzeri kalın battaniyeyle tamamen kapatılarak gizlenir",
    ],
    dogruIndex: 3,
    aciklama:
      "Turnike uygulanan bölge kesinlikle örtülmez; sağlık ekiplerinin ve ilk yardımcının turnikeyi ve saatini hemen görebilmesi için açıkta bırakılır.",
    zorluk: "zor",
  },
  {
    id: "meb-iy-04",
    dersId: "ilkyardim",
    konuId: "iy-kirik-yanik",
    metin:
      "Karın bölgesinden delici yaralanma sonucu iç organları dışarı çıkmış bir yaralıya ilk yardımda aşağıdakilerden hangisi uygulanır?",
    secenekler: [
      "Dışarı çıkan organlar temiz elle dikkatlice karın boşluğuna geri itilir",
      "Organlar içeri itilmez; üzeri temiz ve ıslak/nemli bir bezle örtülüp bacaklar dizlerden bükülerek sırt üstü yatırılır",
      "Yaralı yüzüstü yatırılır ve ağızdan bol su verilir",
      "Yara bölgesi kuru pamukla sıkıca bastırılarak sarılır",
    ],
    dogruIndex: 1,
    aciklama:
      "Delici karın yaralanmasında dışarı çıkan organlar asla içeri itilmez. Üzeri nemli temiz bezle örtülür, karın kaslarını gevşetmek için dizler bükülü (veya yara yönüne göre uygun pozisyonda) sırt üstü yatırılır ve ağızdan hiçbir şey verilmez.",
    zorluk: "zor",
  },
  {
    id: "meb-iy-05",
    dersId: "ilkyardim",
    konuId: "iy-kirik-yanik",
    metin:
      "Göğüs bölgesinde bıçak veya metal parçası gibi BATAN BİR CİSİM bulunan yaralıya ilk yardımda doğru yaklaşım nedir?",
    secenekler: [
      "Cisim hızlıca çekilip çıkarılır ve yara üzerine turnike uygulanır",
      "Batan cisim kesinlikle çıkarılmaz; etrafı temiz bezlerle desteklenerek sabitlenir ve yaralı yarı oturur pozisyonda 112 beklenir",
      "Yaralı sırt üstü yatırılıp ayakları 30 cm yukarı kaldırılır",
      "Cisim yarım santimetre gevşetilip üzeri bantla kapatılır",
    ],
    dogruIndex: 1,
    aciklama:
      "Vücuda saplanmış batan cisimler tıkaç görevi görerek iç kanamayı kısmen tutabilir; çıkarılırsa ani şiddetli kanama ve doku yırtılması olur. Cisim yerinde sabitlenir.",
    zorluk: "orta",
  },
  {
    id: "meb-iy-06",
    dersId: "ilkyardim",
    konuId: "iy-bilinc-tasima",
    metin:
      "Kafa travması geçiren bir yaralının kulağından veya burnundan kan ya da berrak (beyin omurilik) sıvı geliyorsa ne yapılmalıdır?",
    secenekler: [
      "Kanama dursun diye kulak ve burun pamukla sıkıca tıkanır",
      "Kanama engellenmez, kanayan kulak altta kalacak şekilde temiz bezle hafifçe örtülüp acilen 112 aranır",
      "Yaralının başı geriye yaslanıp soğuk suyla yıkanır",
      "Yaralıya şok pozisyonu verilerek ayakları yukarı kaldırılır",
    ],
    dogruIndex: 1,
    aciklama:
      "Kafa travmasında kulak/burun akıntısı kafa tabanı kırığı belirtisidir; akıntı kesinlikle tıkanmaz (kafa içi basıncı ölümcül artırır), serbest akışı sağlanıp 112 çağrılır.",
    zorluk: "zor",
  },
  {
    id: "meb-iy-07",
    dersId: "ilkyardim",
    konuId: "iy-temel-kavramlar",
    metin:
      "Sindirim yoluyla zehirlenmelerde aşağıdakilerden hangisinin içilmiş olması halinde yaralı KESİNLİKLE KUSTURULMAZ?\n\nI. Çamaşır suyu, tuz ruhu gibi yakıcı (asit/baz) maddeler\nII. Benzin, tiner, gaz yağı gibi petrol ürünleri\nIII. Bilinci kapalı veya yarı kapalı olan tüm zehirlenme vakaları",
    secenekler: ["Yalnız I", "I ve II", "II ve III", "I, II ve III"],
    dogruIndex: 3,
    aciklama:
      "Yakıcı maddeler kusarken yemek borusunu ikinci kez yakar; petrol ürünleri akciğere kaçıp kimyasal zatürre yapar; bilinci kapalı kişide kusmuk solunum yolunu tıkar. Hiçbirinde kusturulmaz.",
    zorluk: "zor",
  },
  {
    id: "meb-iy-08",
    dersId: "ilkyardim",
    konuId: "iy-tyd",
    metin:
      "Solunum kontrolü yapılırken uygulanan 'Bak - Dinle - Hisset' yönteminin süresi en fazla kaç saniye olmalıdır?",
    secenekler: ["2 saniye", "5 saniye", "10 saniye", "30 saniye"],
    dogruIndex: 2,
    aciklama:
      "Hava yolu açıldıktan sonra göğüs kafesinin hareketine bakılır, soluk sesi dinlenir ve yanakla nefes sıcaklığı hissedilir; bu işlem en fazla 10 saniye sürer.",
    zorluk: "orta",
  },
  {
    id: "meb-iy-09",
    dersId: "ilkyardim",
    konuId: "iy-tyd",
    metin:
      "Yetişkin, çocuk (1-8 yaş) ve bebek (0-1 yaş) temel yaşam desteğinde göğüs basısı tekniği sırasıyla nasıl uygulanır?",
    secenekler: [
      "İki el - Tek el - İki parmak",
      "Tek el - İki el - İki parmak",
      "İki el - İki el - Tek el",
      "İki parmak - Tek el - İki el",
    ],
    dogruIndex: 0,
    aciklama:
      "Göğüs basısı yetişkinlerde iki el üst üste kenetlenerek (5 cm), çocuklarda tek el topuğuyla (5 cm), bebeklerde ise iki parmakla (4 cm) ve hepsinde 30:2 oranıyla dakikada 100-120 hızında uygulanır.",
    zorluk: "orta",
  },
  {
    id: "meb-iy-10",
    dersId: "ilkyardim",
    konuId: "iy-bilinc-tasima",
    metin:
      "Rentek manevrası ile araçtan yaralı çıkarılırken uyulması gereken adımlarla ilgili aşağıdakilerden hangisi DOĞRUDUR?",
    secenekler: [
      "Önce yaralının ayaklarının pedallara sıkışmadığından emin olunur, emniyet kemeri açılır ve baş-boyun-gövde ekseni bozulmadan çıkarılır",
      "Yaralının önce kollarından tutulup hızlıca dışarı çekilir, ardından emniyet kemeri kesilir",
      "Araçta yangın tehlikesi olmasa bile her kazada tüm yaralılar Rentek ile çıkarılır",
      "Yaralının başı öne eğilerek nefes alması kolaylaştırılır",
    ],
    dogruIndex: 0,
    aciklama:
      "Rentek manevrası yalnızca hayati tehlike (yangın/patlama) veya solunum durması varsa uygulanır: güvenlik sağlanır, ayakların sıkışmadığı kontrol edilir, kemer açılır ve baş-boyun-gövde ekseni korunarak tek hamlede çıkarılır.",
    zorluk: "orta",
  },
  {
    id: "meb-iy-11",
    dersId: "ilkyardim",
    konuId: "iy-kirik-yanik",
    metin:
      "Açık göğüs yaralanmasında (yaradan nefesle birlikte hava girip çıkıyorsa) ilk yardımda yara nasıl kapatılır?",
    secenekler: [
      "Yara tamamen açık bırakılır, hiçbir örtü konmaz",
      "Yara üzerine plastik poşet veya naylon sarılı temiz bez konup üç kenarı bantlanır, bir kenarı açık bırakılır",
      "Yara içi pamuk ve gazlı bezle sıkıca doldurulup dört kenarı hava almayacak şekilde kapatılır",
      "Yaralı yüzüstü yatırılıp sırtına soğuk kompres uygulanır",
    ],
    dogruIndex: 1,
    aciklama:
      "Delici göğüs yaralanmasında içeri hava girişini engelleyip içerideki havanın çıkışına izin vermek için üç tarafı kapalı, bir tarafı açık örtü tekniği kullanılır ve yaralı yarı oturur pozisyonda tutulur.",
    zorluk: "zor",
  },
  {
    id: "meb-iy-12",
    dersId: "ilkyardim",
    konuId: "iy-kanama-sok",
    metin:
      "İç kanama ve şok gelişmekte olan bir kazazedede aşağıdaki belirtilerden hangilerinin görülmesi beklenir?\n\nI. Hızlı ve yüzeysel (zayıf) nabız\nII. Soluk, soğuk ve nemli cilt\nIII. Huzursuzluk, baş dönmesi ve susuzluk hissi",
    secenekler: ["Yalnız I", "I ve II", "II ve III", "I, II ve III"],
    dogruIndex: 3,
    aciklama:
      "Şok ve iç kanama tablosunda kan basıncı düşer, nabız hızlanıp zayıflar, cilt soluk-soğuk-nemli olur, susuzluk hissi, huzursuzluk ve bilinç bulanıklığı gelişir.",
    zorluk: "orta",
  },
  {
    id: "meb-iy-13",
    dersId: "ilkyardim",
    konuId: "iy-bilinc-tasima",
    metin:
      "Egzoz gazı (karbonmonoksit) zehirlenmesi şüphesiyle kapalı garajda baygın bulunan bir kişiye ilk yardımda İLK yapılması gereken nedir?",
    secenekler: [
      "Garaj içinde hemen suni solunuma başlanır",
      "İlk yardımcı kendi güvenliğini sağlayarak kişiyi derhal temiz havaya çıkarır, yaşamsal bulgularını değerlendirir ve 112'yi arar",
      "Kişiye ayran veya süt içirilir",
      "Kişi olduğu yerde bırakılıp üzerine ıslak havlu konur",
    ],
    dogruIndex: 1,
    aciklama:
      "Solunum yolu zehirlenmelerinde (CO) ilk yardımcı kendini koruyarak ortamı havalandırmalı ve yaralıyı derhal temiz havaya çıkarıp ABC değerlendirmesi yaparak 112'yi aramalıdır.",
    zorluk: "orta",
  },
  {
    id: "meb-iy-14",
    dersId: "ilkyardim",
    konuId: "iy-kirik-yanik",
    metin:
      "Aşırı soğuğa maruz kalarak donma yaşayan bir kişiye ilk yardımda aşağıdakilerden hangisi YANLIŞTIR?",
    secenekler: [
      "Kişi ılık bir ortama alınır, ıslak giysileri çıkarılıp kuru giysiler giydirilir",
      "Bilinci açıksa ılık ve şekerli içecekler verilebilir",
      "Donmuş uzuvlar karla ovulur ve doğrudan sıcak soba/suya tutulur",
      "Su toplamış bölgeler patlatılmadan temiz bezle örtülür",
    ],
    dogruIndex: 2,
    aciklama:
      "Donmuş uzuvlar kesinlikle karla ovulmaz ve doğrudan yüksek ısıya/sıcak suya tutulmaz; bu işlemler donmuş dokuda ağır hücre yırtılmasına ve doku ölümüne yol açar.",
    zorluk: "orta",
  },
  {
    id: "meb-iy-15",
    dersId: "ilkyardim",
    konuId: "iy-tikanma",
    metin:
      "Yemek yerken aniden ellerini boğazına götüren, konuşamayan, öksüremeyen ve yüzü morarmaya başlayan bilinci açık bir yetişkinde ilk yardım sırası nasıl olmalıdır?",
    secenekler: [
      "Öksürmesi teşvik edilir, kesinlikle dokunulmaz",
      "Sırtına (iki kürek kemiği arasına) 5 kez süpürür tarzda vurulur, çıkmazsa 5 kez Heimlich (karına bası) uygulanır ve dönüşümlü sürdürülür",
      "Hemen sırt üstü yatırılıp 30:2 temel yaşam desteğine başlanır",
      "Bol su içirilip başı geriye yaslanır",
    ],
    dogruIndex: 1,
    aciklama:
      "Konuşamama, öksürememe ve morarma TAM tıkanmadır. Bilinci açık yetişkinde 5 sırt vuruşu ve 5 karına bası (Heimlich) cisim çıkana veya bilinç kapanana dek dönüşümlü uygulanır.",
    zorluk: "orta",
  },
  {
    id: "meb-iy-16",
    dersId: "ilkyardim",
    konuId: "iy-bilinc-tasima",
    metin:
      "Aşağıdakilerden hangisi omurga (boyun veya sırt) yaralanması şüphesini güçlü biçimde düşündüren durumlardandır?\n\nI. Yüksekten düşme veya yüksek hızlı trafik kazası\nII. Kol ve bacaklarda uyuşma, karıncalanma veya hareket kaybı\nIII. Boyun ve sırt bölgesinde şiddetli ağrı",
    secenekler: ["Yalnız II", "I ve III", "II ve III", "I, II ve III"],
    dogruIndex: 3,
    aciklama:
      "Trafik kazaları, yüksekten düşmeler, boyun/sırt ağrısı ve uzuvlarda his/hareket kaybı omurga travması şüphesidir; aksi ispatlanana dek yaralı baş-boyun-gövde ekseni korunarak sabitlenir.",
    zorluk: "orta",
  },
  {
    id: "meb-iy-17",
    dersId: "ilkyardim",
    konuId: "iy-kanama-sok",
    metin:
      "Kopmuş bir uzvun (örneğin parmak) hastaneyle birlikte taşınmasında doğru muhafaza yöntemi hangisidir?",
    secenekler: [
      "Kopmuş uzuv doğrudan buz parçalarının içine konularak dondurulur",
      "Kopmuş uzuv nemli steril gazlı beze sarılıp su geçirmez temiz poşete konur; bu poşet içi buzlu su dolu ikinci bir poşetin içine yerleştirilir",
      "Kopmuş uzuv alkol veya tentürdiyot dolu kavanoz içinde taşınır",
      "Kopmuş uzuv sıcak suya batırılmış bezle sarılarak ılık tutulur",
    ],
    dogruIndex: 1,
    aciklama:
      "Kopmuş uzuv doğrudan buza veya suya temas etmemelidir (doku donar/bozulur). Nemli temiz beze sarılıp kapalı poşete konur, o poşet buzlu su dolu ikinci torbaya yerleştirilir ve en geç 6 saat içinde hastaneye ulaştırılır.",
    zorluk: "zor",
  },
  {
    id: "meb-iy-18",
    dersId: "ilkyardim",
    konuId: "iy-bilinc-tasima",
    metin:
      "Kan şekeri aniden düşen (hipoglisemi: soğuk terleme, titreme, hızlı nabız, halsizlik) ancak bilinci AÇIK olan bir kişiye ilk yardımda ne yapılır?",
    secenekler: [
      "Ağızdan kesinlikle hiçbir şey verilmez, yalnızca sırt üstü yatırılır",
      "Ağızdan şekerli su veya kesme şeker verilir, durumu 15-20 dakikada düzelmezse 112 aranır",
      "Kişiye tuzlu ayran içirilip soğuk duş aldırılır",
      "Hemen koma pozisyonuna getirilip insülin enjekte edilir",
    ],
    dogruIndex: 1,
    aciklama:
      "Kan şekeri düşmesinde kişi bilinçliyse ağızdan şekerli su/şeker vermek hızlıca toparlanmasını sağlar (bilinci kapalıysa kesinlikle ağızdan bir şey verilmez ve 112 aranır).",
    zorluk: "orta",
  },

  // ═══════════════════════════════════════════════════════════
  // ARAÇ TEKNİĞİ / MOTOR (14 soru)
  // ═══════════════════════════════════════════════════════════
  {
    id: "meb-mt-01",
    dersId: "motor",
    konuId: "mt-gosterge-guvenlik",
    metin:
      "Araç seyir halindeyken gösterge panelinde aşağıdaki ikaz lambalarından hangilerinin yanması durumunda araç derhal trafik kurallarına uyarak durdurulmalı ve kontak kapatılmalıdır?\n\nI. Yağ basıncı ikaz lambası\nII. Akü (şarj) ikaz lambası\nIII. Hararet (motor soğutma suyu sıcaklığı) ikaz lambası",
    secenekler: ["Yalnız I", "I ve III", "II ve III", "I, II ve III"],
    dogruIndex: 3,
    aciklama:
      "MEB motor sınavının altın kuralı: seyir halinde Yağ, Şarj (Akü) veya Hararet lambalarından herhangi biri yanarsa araç derhal güvenli biçimde sağa çekilip motor durdurulmalıdır.",
    zorluk: "orta",
  },
  {
    id: "meb-mt-02",
    dersId: "motor",
    konuId: "mt-yaglama-sogutma",
    metin:
      "Su soğutmalı bir araçta alternatörü ve su pompasını (devirdaimi) birlikte tahrik eden V kayışı (vantilatör kayışı) seyir halinde koparsa aşağıdakilerden hangileri gerçekleşir?\n\nI. Motor soğutma suyu dolaşımı durduğu için motor kısa sürede hararet yapar\nII. Alternatör dönmediği için akü şarj ikaz lambası yanar\nIII. Aracın ayak freni tamamen devre dışı kalır",
    secenekler: ["Yalnız I", "I ve II", "II ve III", "I, II ve III"],
    dogruIndex: 1,
    aciklama:
      "V kayışı koptuğunda su pompası ve alternatör durur: hem hararet yükselir hem şarj lambası yanar. Ayak freni hidrolik sistemle çalıştığından doğrudan V kayışına bağlı değildir.",
    zorluk: "zor",
  },
  {
    id: "meb-mt-03",
    dersId: "motor",
    konuId: "mt-yakit-atesleme",
    metin:
      "Benzinli bir motorun egzozundan normal çalışma sıcaklığında yoğun SİYAH duman çıkıyorsa ve yakıt tüketimi belirgin artmışsa bunun en olası nedeni nedir?",
    secenekler: [
      "Motor soğutma suyunun yanma odasına karışması",
      "Hava filtresinin tıkanması veya yakıt sistemindeki arıza nedeniyle motorun zengin karışımla (fazla yakıtla) çalışması",
      "Motorun yağ segmanlarının aşınıp yağ yakması",
      "Egzoz susturucusunun paslanarak delinmesi",
    ],
    dogruIndex: 1,
    aciklama:
      "Egzoz duman renkleri: Siyah duman = zengin karışım / tıkalı hava filtresi (fazla yakıt yakma); Mavi duman = motor yağ yakıyor; Yoğun beyaz duman (sıcak motorda) = yanma odasına soğutma suyu karışıyor (silindir kapak contası).",
    zorluk: "zor",
  },
  {
    id: "meb-mt-04",
    dersId: "motor",
    konuId: "mt-yaglama-sogutma",
    metin:
      "Soğutma sistemindeki termostat 'kapalı konumda' takılı kalırsa motor üzerinde hangi arıza meydana gelir?",
    secenekler: [
      "Motor hiç ısınamaz ve kalorifer sürekli soğuk üfler",
      "Soğutma suyu radyatöre gidemediği için motor çok kısa sürede hararet yapar",
      "Akü aşırı şarj olarak kaynar",
      "Motor yağı radyatöre karışır",
    ],
    dogruIndex: 1,
    aciklama:
      "Termostat kapalı takılı kalırsa sıcak su radyatöre geçip soğuyamaz ve motor hararet yapar. (Açık takılı kalırsa veya sökülürse motor geç ısınır ve aşınma/yakıt tüketimi artar.)",
    zorluk: "zor",
  },
  {
    id: "meb-mt-05",
    dersId: "motor",
    konuId: "mt-yaglama-sogutma",
    metin:
      "Motor hararet yaptığında (hararet ibresi kırmızı alana girdiğinde) sürücünün yapması gereken doğru işlemler sırasıyla hangisidir?",
    secenekler: [
      "Motor hemen stop edilip radyatör kapağı açılarak soğuk su dökülür",
      "Araç güvenli yere çekilir, klima kapatılır, motor bir süre rölantide çalıştırılıp (gerekirse kalorifer sıcağa alınarak) soğuması beklenir; kapak asla sıcakken açılmaz",
      "Vites yükseltilerek yüksek hızda rüzgarla motor soğutulmaya çalışılır",
      "Motor bloğunun dış yüzeyine soğuk su dökülür",
    ],
    dogruIndex: 1,
    aciklama:
      "Hararette motor sıcakken radyatör kapağı açılmaz (basınçlı kaynar su fışkırır) ve sıcak motora soğuk su dökülmez (blok çatlar). Güvenli yerde klima kapatılır, soğuması beklenir.",
    zorluk: "orta",
  },
  {
    id: "meb-mt-06",
    dersId: "motor",
    konuId: "mt-motor-calisma",
    metin:
      "Dört zamanlı BENZİNLİ bir motorda emme zamanında silindire ne alınır ve sıkıştırılan karışım ne ile ateşlenir?",
    secenekler: [
      "Sadece hava alınır — enjektörden püskürtülen motorinle kendiliğinden tutuşur",
      "Yakıt-hava karışımı alınır — ateşleme (iş) zamanında buji kıvılcımı ile ateşlenir",
      "Sadece benzin alınır — kızdırma bujisi ile ısıtılarak yakılır",
      "Yağ-yakıt karışımı alınır — egzoz supabı açılınca yanar",
    ],
    dogruIndex: 1,
    aciklama:
      "Benzinli motorda emme zamanında yakıt-hava karışımı silindire alınır ve sıkıştırma sonunda buji kıvılcımıyla ateşlenir. (Dizel motorda ise yalnızca hava emilip sıkıştırılır, üzerine motorin püskürtülür.)",
    zorluk: "orta",
  },
  {
    id: "meb-mt-07",
    dersId: "motor",
    konuId: "mt-aktarma",
    metin:
      "Seyir halindeyken gaza basıldığında motor devri (takometre) hızla yükseldiği halde araç hızlanmıyorsa ve yanık balata kokusu geliyorsa arıza büyük olasılıkla hangi parçadadır?",
    secenekler: [
      "Direksiyon kutusu",
      "Kavrama (debriyaj) balatası aşınmış ve kaçırıyordur",
      "Radyatör termostatı arızalıdır",
      "Arka diferansiyel yağı eksilmiştir",
    ],
    dogruIndex: 1,
    aciklama:
      "Debriyaj balatası aşındığında motorun ürettiği dönme hareketini şanzımana tam aktaramaz (debriyaj kaçırır): motor devri artar ancak araç hızlanmaz ve özellikle yokuşta belirginleşir.",
    zorluk: "zor",
  },
  {
    id: "meb-mt-08",
    dersId: "motor",
    konuId: "mt-lastik-bakim",
    metin:
      "Aşağıdakilerden hangileri araçta YAKIT TÜKETİMİNİ ARTIRAN nedenlerdendir?\n\nI. Hava filtresinin kirli veya tıkalı olması\nII. Lastik hava basınçlarının tavsiye edilen değerden düşük olması\nIII. Aracın gereksiz yükle ve yüksek devirlerde kullanılması",
    secenekler: ["Yalnız I", "I ve II", "II ve III", "I, II ve III"],
    dogruIndex: 3,
    aciklama:
      "Tıkalı hava filtresi, düşük lastik basıncı (yuvarlanma direnci artışı), fazla yük, gereksiz tavan bagajı ve yüksek motor devri yakıt tüketimini doğrudan artırır.",
    zorluk: "orta",
  },
  {
    id: "meb-mt-09",
    dersId: "motor",
    konuId: "mt-fren",
    metin:
      "Hidrolik fren sisteminde fren pedalına basıldığında pedal süngerimsi (yumuşak) hissediliyor ve ancak birkaç kez pompalandığında sertleşiyorsa bunun temel nedeni nedir?",
    secenekler: [
      "Fren hidrolik sistemine hava girmiş olması",
      "El freninin tam indirilmemiş olması",
      "Lastik hava basınçlarının yüksek olması",
      "ABS sensörünün tozlanmış olması",
    ],
    dogruIndex: 0,
    aciklama:
      "Sıvılar sıkıştırılamaz ancak hava sıkıştırılabilir. Fren hidrolik hattına hava girdiğinde pedal yumuşar/dibine iner ve frenleme zayıflar; sistemin havası derhal alınmalıdır.",
    zorluk: "zor",
  },
  {
    id: "meb-mt-10",
    dersId: "motor",
    konuId: "mt-elektrik-aku",
    metin:
      "Dizel motorlu bir araçta soğuk havada kontağı açtığımızda gösterge panelinde 'yay (spiral)' şeklindeki kızdırma bujisi lambası yanıyorsa sürücü ne yapmalıdır?",
    secenekler: [
      "Lamba yanarken hemen marşa basıp gaz pedalına sonuna kadar basmalıdır",
      "Kızdırma (ısıtma) lambasının sönmesini bekleyip ardından marşa basmalıdır",
      "Lamba akü arızası gösterdiği için aracı hiç çalıştırmamalıdır",
      "Vitesi 2. vitese takıp aracı iterek çalıştırmalıdır",
    ],
    dogruIndex: 1,
    aciklama:
      "Spiral sembollü kızdırma bujisi lambası, dizel motorda yanma odalarının ısıtıldığını gösterir; lamba söndükten sonra marşa basılması motorun rahat ve zararsız çalışmasını sağlar.",
    zorluk: "orta",
  },
  {
    id: "meb-mt-11",
    dersId: "motor",
    konuId: "mt-lastik-bakim",
    metin:
      "Aracı düz yolda sürerken belirli bir hızda (örneğin 80-100 km/s) direksiyon simidinde belirgin titreme oluşuyorsa ilk olarak hangi bakım/ayar kontrol edilmelidir?",
    secenekler: [
      "Subap ayarı",
      "Tekerlek balans ayarı",
      "Far yükseklik ayarı",
      "Rölanti devri ayarı",
    ],
    dogruIndex: 1,
    aciklama:
      "Ön tekerleklerin balans ayarı bozulduğunda özellikle belirli hız aralıklarında direksiyon simidinde belirgin titreme meydana gelir ve ön düzen parçaları çabuk yıpranır.",
    zorluk: "orta",
  },
  {
    id: "meb-mt-12",
    dersId: "motor",
    konuId: "mt-aktarma",
    metin:
      "Araçta güç aktarma organlarının motordan tekerleklere doğru sıralaması aşağıdakilerden hangisidir?",
    secenekler: [
      "Vites kutusu → Debriyaj → Diferansiyel → Şaft → Akslar",
      "Debriyaj (Kavrama) → Vites kutusu (Şanzıman) → Şaft → Diferansiyel → Akslar",
      "Diferansiyel → Şaft → Vites kutusu → Debriyaj → Akslar",
      "Akslar → Diferansiyel → Debriyaj → Vites kutusu → Şaft",
    ],
    dogruIndex: 1,
    aciklama:
      "Motordan çıkan hareket sırasıyla Kavrama (Debriyaj) → Vites Kutusu → Şaft → Diferansiyel → Akslar yoluyla tekerleklere iletilir.",
    zorluk: "orta",
  },
  {
    id: "meb-mt-13",
    dersId: "motor",
    konuId: "mt-gosterge-guvenlik",
    metin:
      "Araçta aydınlatma ve ikaz sistemi kontrollerinde fren pedalına basıldığında stop (fren) lambalarının hiçbiri yanmıyorsa ilk bakılacak iki parça hangisidir?",
    secenekler: [
      "Alternatör kayışı ve bujiler",
      "Fren lambası sigortası ve fren müşiri (pedal anahtarı)",
      "Marş motoru ve akü elektroliti",
      "Radyatör fan müşiri ve termostat",
    ],
    dogruIndex: 1,
    aciklama:
      "Stop lambalarının tamamı aynı anda yanmıyorsa sorun tek bir ampulden çok devrenin sigortasından veya fren pedalındaki fren müşirinden (anahtarından) kaynaklanır.",
    zorluk: "zor",
  },
  {
    id: "meb-mt-14",
    dersId: "motor",
    konuId: "mt-yaglama-sogutma",
    metin:
      "Araç motorunun ömrünü uzatmak ve yağlama sistemini korumak için aşağıdakilerden hangisi doğrudur?",
    secenekler: [
      "Motor yağı değiştirilirken eski yağ filtresi temizlenip tekrar takılır",
      "Her motor yağı değişiminde yağ filtresi de mutlaka yenisiyle değiştirilir ve üreticinin önerdiği viskozitede yağ kullanılır",
      "Soğuk havada motor çalışır çalışmaz yüksek devirde gaz vererek yağın çabuk ısınması sağlanır",
      "Yağ seviyesi MAX çizgisinin çok üzerine kadar doldurularak yedek yağ bulundurulur",
    ],
    dogruIndex: 1,
    aciklama:
      "Her yağ değişiminde yağ filtresi de değişir; yağ seviyesi MIN-MAX arasında olmalıdır (fazla yağ keçelere ve katalitik konvertöre zarar verir). Soğuk motorda yüksek devir verilmez.",
    zorluk: "orta",
  },

  // ═══════════════════════════════════════════════════════════
  // TRAFİK ADABI (8 soru)
  // ═══════════════════════════════════════════════════════════
  {
    id: "meb-ad-01",
    dersId: "adab",
    konuId: "ad-temel-degerler",
    metin:
      "Engelli sürücüler için ayrılmış park yerine aracını park eden bir sürücü, trafik adabı kapsamındaki hak türlerinden özellikle hangisini ihlal etmiş olur?",
    secenekler: [
      "Yalnızca çevre hakkını",
      "Birey hakkını (diğer bireylerin yaşamını kolaylaştıran haklarını)",
      "Yalnızca devletin vergi hakkını",
      "Sadece kendi can güvenliği hakkını",
    ],
    dogruIndex: 1,
    aciklama:
      "Trafikte hak ihlalleri: engelli yerine park etme veya başkasının geçişini engelleme 'birey hakkı'; kamu malına zarar verme 'kamu hakkı'; aşırı hızla can tehlikesi yaratma 'yaşam hakkı'; çöp/egzoz 'çevre hakkı' ihlalidir.",
    zorluk: "orta",
  },
  {
    id: "meb-ad-02",
    dersId: "adab",
    konuId: "ad-ofke-stres",
    metin:
      "Trafikte yaşanan bir anlaşmazlıkta karşı tarafı suçlayan 'Sen dili' yerine kendi duygusunu ve durumu ifade eden 'Ben dili' kullanmanın temel faydası nedir?",
    secenekler: [
      "Karşı sürücüyü baskı altına alarak kendi haklılığını kabul ettirmek",
      "Karşı tarafı savunmaya ve öfkeye itmeden yapıcı iletişim kurup çatışmayı önlemek",
      "Trafik polisinin kusur oranını belirlemesini kolaylaştırmak",
      "Tartışmanın ses tonunu yükselterek çevrenin dikkatini çekmek",
    ],
    dogruIndex: 1,
    aciklama:
      "'Sen hep böyle yapıyorsun' gibi suçlayıcı sen dili öfke ve kavgayı tırmandırır; 'Aniden şerit değiştirdiğinizde çarpışacağımızdan korktum' gibi ben dili empati ve uzlaşma sağlar.",
    zorluk: "orta",
  },
  {
    id: "meb-ad-03",
    dersId: "adab",
    konuId: "ad-temel-degerler",
    metin:
      "Trafikte 'iç denetim' ile 'dış denetim' arasındaki farkı aşağıdakilerden hangisi en doğru açıklar?",
    secenekler: [
      "İç denetim aracın teknik muayenesi, dış denetim trafik polisinin kontrolüdür",
      "Dış denetim yalnızca polis, kamera veya ceza korkusuyla kurala uymak; iç denetim ise kimse görmese dahi vicdan ve sorumlulukla kurala uymaktır",
      "İç denetim yalnızca profesyonel sürücüler, dış denetim aday sürücüler için geçerlidir",
      "Dış denetim trafik adabının, iç denetim ise trafik cezalarının sonucudur",
    ],
    dogruIndex: 1,
    aciklama:
      "Trafik adabının nihai hedefi, sürücülerin yalnızca ceza ve kamera korkusuyla (dış denetim) değil, içselleştirdikleri ahlaki sorumlulukla (iç denetim) kurallara uymasıdır.",
    zorluk: "orta",
  },
  {
    id: "meb-ad-04",
    dersId: "adab",
    konuId: "ad-temel-degerler",
    metin:
      "Kendi geçiş hakkı bulunduğu halde, yaşlı veya hareket kabiliyeti kısıtlı bir yayanın karşıya güvenle geçmesi için durup bekleyen sürücü hangi trafik adabı değerini sergilemiştir?",
    secenekler: [
      "Rekabet ve öncelik savunması",
      "Feragat ve fedakârlık (diğerkâmlık)",
      "Dış denetim korkusu",
      "Trafik akışını yavaşlatma ihlali",
    ],
    dogruIndex: 1,
    aciklama:
      "Kendi hakkından başkalarının güvenliği ve kolaylığı lehine gönüllü olarak vazgeçmek 'feragat ve fedakârlık' (diğerkâmlık) değerinin göstergesidir.",
    zorluk: "orta",
  },
  {
    id: "meb-ad-05",
    dersId: "adab",
    konuId: "ad-ofke-stres",
    metin:
      "Trafikte öfke duygusunun kontrol edilememesi aşağıdakilerden hangilerine yol açar?\n\nI. Risk alma eğiliminin artmasına ve kural ihlallerine\nII. Dikkat dağınıklığına ve doğru karar verme yetisinin zayıflamasına\nIII. Diğer yol kullanıcılarıyla sözlü veya fiziksel çatışmalara",
    secenekler: ["Yalnız I", "I ve II", "II ve III", "I, II ve III"],
    dogruIndex: 3,
    aciklama:
      "Kontrolsüz öfke sürücünün muhakeme yeteneğini bozar, aşırı hız ve makas gibi riskli davranışlara, dikkat kaybına ve trafik kavgalarına neden olur.",
    zorluk: "kolay",
  },
  {
    id: "meb-ad-06",
    dersId: "adab",
    konuId: "ad-temel-degerler",
    metin:
      "Aşağıdaki sürücü davranışlarından hangisi trafikte 'tahammülsüzlük' ve 'saygısızlık' örneğidir?\n\nI. Kırmızı ışıktan yeşile geçer geçmez öndeki araca kornayla baskı yapmak\nII. Yağmurlu havada su birikintisinden hızla geçerek yayalara su sıçratmak\nIII. Tali yoldan ana yola katılmaya çalışan araca güvenli boşluk bırakarak yardımcı olmak",
    secenekler: ["Yalnız I", "I ve II", "II ve III", "I, II ve III"],
    dogruIndex: 1,
    aciklama:
      "I ve II tahammülsüzlük ve saygısızlık örnekleridir. III ise yardımlaşma, hoşgörü ve pozitif trafik adabı örneğidir.",
    zorluk: "kolay",
  },
  {
    id: "meb-ad-07",
    dersId: "adab",
    konuId: "ad-alkol-yorgunluk",
    metin:
      "Gece uzun yolculuğa çıkan bir sürücünün göz kapakları ağırlaşmaya ve son birkaç kilometreyi nasıl geçtiğini hatırlamamaya (otomatik pilot hissi) başlaması halinde yapması gereken EN DOĞRU davranış nedir?",
    secenekler: [
      "Müzik sesini açıp pencereyi aralayarak varış noktasına kadar hızlanmak",
      "En yakın güvenli dinlenme tesisine çekip kısa süre uyumak veya mümkünse dinlenmiş başka bir sürücüyle yer değiştirmek",
      "Yalnızca arka arkaya birkaç fincan kahve içip hemen yola devam etmek",
      "Sol şeride geçip takip mesafesini azaltarak dikkatini canlı tutmaya çalışmak",
    ],
    dogruIndex: 1,
    aciklama:
      "Son kilometreleri hatırlayamamak mikro uyku başlangıcıdır. Müzik, cam açmak veya sadece kahve uykunun yerini tutmaz; tek güvenli çözüm durup dinlenmek/uyumaktır.",
    zorluk: "orta",
  },
  {
    id: "meb-ad-08",
    dersId: "adab",
    konuId: "ad-kaza-davranis",
    metin:
      "Trafik kazası sonrası olay yerinde yaralıya yardım ederken sergilenen aşağıdaki davranışlardan hangisi hem trafik adabına hem sorumluluk bilincine uygundur?",
    secenekler: [
      "Yaralının görüntülerini kaydedip çevrimiçi platformlarda paylaşmak",
      "Yaralının mahremiyetine saygı göstermek, panik yaratmadan sakinleştirmek ve sağlık ekibine doğru bilgi aktarmak",
      "Kaza sorumluluğunu belirlemek için yaralıyla yüksek sesle tartışmak",
      "Ambulans gelmeden önce kendi aracıyla yaralıyı hızla hareket ettirmek",
    ],
    dogruIndex: 1,
    aciklama:
      "Kaza anında insan onuruna ve mahremiyete saygı göstermek, yaralıyı sakinleştirmek ve profesyonel ekiplere doğru bilgi vermek trafik adabının temel gereğidir.",
    zorluk: "kolay",
  },
];
