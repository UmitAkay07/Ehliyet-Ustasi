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
      "Çekilen araçta yolcu taşınmamalıdır",
      "Araçlar arasındaki açıklık en çok 5 metre olabilir",
      "Freni bozuk araç en çok 1 metre açıklıkla çekilmelidir",
      "Otoyolda saatte 70 km'ye kadar hızla çekilebilir",
    ],
    dogruIndex: 3,
    aciklama:
      "Freni sağlam araç çekilirken hız en fazla 20 km/s, freni bozuksa 15 km/s olabilir. Freni bozuk araçta bağlantı çeki demiriyle ve en çok 1 metre açıklıkla yapılır.",
    zorluk: "zor",
  },
  {
    id: "meb-tr-04",
    dersId: "trafik",
    konuId: "duraklama-park",
    metin:
      "Yerleşim yeri dışındaki karayollarında aşağıdaki mesafelerden hangisi DOĞRUDUR?",
    secenekler: [
      "Kavşaklara duraklama yasağı mesafesi 5 metredir",
      "Kavşaklara duraklama yasağı mesafesi 100 metredir",
      "Yangın musluklarına park yasağı mesafesi 15 metredir",
      "Otobüs durağı levhalarına park yasağı mesafesi 5 metredir",
    ],
    dogruIndex: 1,
    aciklama:
      "Kavşak, tünel, rampa, köprü ve bağlantı yollarına yerleşim yeri dışında 100 metre, içinde 5 metre mesafede duraklamak yasaktır. Park yasağı yangın musluğunda her iki yönden 5 metre, yolcu taşıtı durak levhasında 15 metredir.",
    zorluk: "zor",
  },
  {
    id: "meb-tr-05",
    dersId: "trafik",
    konuId: "belgeler-cezalar",
    metin:
      "Aday sürücülük süresi (ilk 2 yıl) içinde aşağıdakilerden hangileri sürücü belgesinin iptal edilmesine neden olur?\n\nI. 0.20 promilin üzerinde alkollü araç kullanılması\nII. Belgenin geçici olarak geri alınmasını gerektiren bir ihlal yapılması\nIII. Toplam 75 ceza puanının aşılması",
    secenekler: ["Yalnız I", "I ve II", "II ve III", "I, II ve III"],
    dogruIndex: 3,
    aciklama:
      "2026'da değişti: Aday sürücünün belgesi; 0.20 promil üstünde alkollü araç kullanırsa, belgenin geçici geri alınmasını gerektiren tek bir ihlal yaparsa, 75 ceza puanını aşarsa ya da emniyet kemeri veya yaya geçidi gibi kanunda sayılan kurallardan birini üç kez ihlal ederse iptal edilir. Yeniden belge almak için kurs ve sınavlar tekrarlanır.",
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
      "B sınıfı 10 yıl, C ve D sınıfları 5 yıl geçerlidir",
      "Bütün sınıflar 10 yıl geçerlidir",
      "Bütün sınıflar 5 yıl geçerlidir",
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
      "Yerleşim yeri dışında tehlikeli madde taşıyan araçlar öndeki aracı en az kaç metre mesafeden izlemelidir?",
    secenekler: [
      "20 metre",
      "50 metre",
      "75 metre",
      "100 metre",
    ],
    dogruIndex: 1,
    aciklama:
      "Tehlikeli madde taşıyan araçlar yerleşim yeri dışında en az 50 metre takip mesafesi bırakır. Azami hızları da daha düşüktür: yerleşim yerinde 30, iki yönlü yolda 50, bölünmüş yolda 60, otoyolda 70 km/s.",
    zorluk: "zor",
  },
  {
    id: "meb-tr-09",
    dersId: "trafik",
    konuId: "cevre-guvenlik",
    metin:
      "Otoyola (erişme kontrollü karayoluna) aşağıdaki araç veya yol kullanıcılarından hangilerinin girmesi YASAKTIR?\n\nI. Yayalar ve hayvanlar\nII. Bisiklet ve motorlu bisikletler (moped)\nIII. Lastik tekerlekli traktörler ve izin alınmamış iş makineleri",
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
      "Aydınlatılmış şehir içi caddelerde kullanılır",
      "Aydınlatması yetersiz yolda, karşıda araç yokken kullanılır",
      "Yoğun siste görüş mesafesini artırmak için kullanılır",
      "Öndeki aracı yakından izlerken yolu görmek için kullanılır",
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
      "İleride tırmanma şeridi başlayacağını",
      "Hızın kademeli olarak azaltılması gerektiğini",
      "Yolun ağır taşıtlara ayrıldığını",
      "Bu bölümde kısa süreli duraklanabileceğini",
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
      "Aracın taşıyabileceği en fazla yük ağırlığını",
      "Aracın azami uzunluk, genişlik ve yükseklik ölçülerini",
      "Aracın bir dingiline düşen en fazla ağırlığı",
      "Yüksüz aracın sürücüsüyle birlikte toplam ağırlığını",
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
      "Aşağıdaki hâllerin hangilerinde araç trafikten men edilir?\n\nI. Zorunlu mali sorumluluk (trafik) sigortasının bulunmaması\nII. Aracın tescil plakasının okunamayacak şekilde değiştirilmiş veya hiç takılmamış olması\nIII. Muayene süresinin geçmiş olması",
    secenekler: ["Yalnız I", "I ve II", "II ve III", "I, II ve III"],
    dogruIndex: 3,
    aciklama:
      "Zorunlu trafik sigortası olmayan, plakası takılı veya uygun olmayan ve muayenesi yapılmamış araçlar trafikten men edilir. Muayene için geçici izin verilebilir.",
    zorluk: "orta",
  },
  {
    id: "meb-tr-18",
    dersId: "trafik",
    konuId: "duraklama-park",
    metin:
      "Aşağıdaki yerlerin hangisinde DURAKLAMA yasaktır?\n\nI. Sol şeritte (raylı sistemin bulunduğu yollar hariç)\nII. Tüneller ve köprüler üzerinde\nIII. İşaret levhalarına yerleşim yeri içinde 15 metre mesafe içinde",
    secenekler: ["Yalnız I", "I ve II", "II ve III", "I, II ve III"],
    dogruIndex: 3,
    aciklama:
      "Sol şeritte (raylı sistemin bulunduğu yollar hariç), tünel ve köprülerde, yerleşim yeri içinde işaret levhalarına yaklaşım yönünde 15 metre (yerleşim yeri dışında 100 metre) mesafede duraklamak yasaktır.",
    zorluk: "orta",
  },
  {
    id: "meb-tr-19",
    dersId: "trafik",
    konuId: "yaya-gecit",
    metin:
      "Kontrolsüz bir demiryolu (hemzemin) geçidine yaklaşan sürücü ne yapmalıdır?",
    secenekler: [
      "Yavaşlamalı, tren görünmüyorsa durmadan geçmelidir",
      "Durmalı, iki yönü de kontrol edip geçmelidir",
      "Yalnızca gece veya siste durmalıdır",
      "Öndeki araç geçtiyse durmadan onu izlemelidir",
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
      "Kırmızıda yavaşlanıp geçilir, sarıda mutlaka durulur",
      "Kırmızı DUR, sarı YOL VER levhası gibidir",
      "İkisi de ışığın arızalı olduğunu gösterir",
      "Kırmızı yayalar, sarı araçlar içindir",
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
      "Hava ve yakıt filtresini zamanında değiştirmek",
      "Lastik basıncını üretici değerinde tutmak",
      "Soğuk motoru yüksek devirde ısıtmak",
      "Bagajdaki gereksiz ağırlıkları çıkarmak",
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
      "Aşağıdaki trafik levhalarından hangisi, tek yönlü bir yola ters istikametten girişin yasak olduğunu bildirir?",
    secenekler: [
      "Kırmızı daire içinde yatay beyaz çubuk",
      "Mavi daire içinde yukarı beyaz ok",
      "Kırmızı kenarlı, içi boş beyaz daire",
      "Kırmızı kenarlı üçgen içinde iki yönlü ok",
    ],
    dogruIndex: 0,
    aciklama:
      "Kırmızı daire içinde yatay beyaz çubuk \"Girişi Olmayan Yol\" levhasıdır; o yönden taşıt girişi yasaktır. İçi boş beyaz zeminli kırmızı daire ise yolun her iki yönden taşıt trafiğine kapalı olduğunu bildirir.",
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
      "Solunumu olmayan bir çocukla yalnız kalan ilk yardımcı için en uygun davranış hangisidir?",
    secenekler: [
      "Çocuğu kucağına alıp en yakın hastaneye götürür",
      "112'yi arayıp telefonu hoparlöre alır, yaşam desteğine başlar",
      "Şok pozisyonu verip 112 ekibinin gelmesini bekler",
      "Göğüs basısı yapmadan yalnızca suni solunum uygular",
    ],
    dogruIndex: 1,
    aciklama:
      "Güncel eğitimde yalnız ilk yardımcı her yaşta 112'yi hemen arar, telefonu hoparlöre alır ve ara vermeden yaşam desteğine başlar. Eski kaynaklarda çocukta önce 5 tur uygulama, sonra 112 yazar.",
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
      "Kol ve uyluk gibi tek kemikli bölgelere uygulanır",
      "İp veya tel yerine geniş, esnemeyen kumaş kullanılır",
      "Uygulama saati görülecek şekilde yazılır",
      "Üzeri battaniyeyle örtülerek sıcak tutulur",
    ],
    dogruIndex: 3,
    aciklama:
      "Turnikenin üzeri örtülmez; sağlık ekibi turnikeyi ve saatini hemen görebilmelidir. Uzuv kopmasında ön kol ve bacağa da uygulanabilir.",
    zorluk: "zor",
  },
  {
    id: "meb-iy-04",
    dersId: "ilkyardim",
    konuId: "iy-kirik-yanik",
    metin:
      "Karın bölgesinden delici yaralanma sonucu iç organları dışarı çıkmış bir yaralıya ilk yardımda aşağıdakilerden hangisi uygulanır?",
    secenekler: [
      "Temiz elle karın boşluğuna geri itilir",
      "İçeri itilmez, nemli temiz bezle örtülür",
      "Kuru pamukla sıkıca bastırılıp sarılır",
      "Yaralı yüzüstü yatırılıp üzerine soğuk uygulanır",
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
      "Çekilip çıkarılır, yaraya bası yapılır",
      "Çıkarılmaz, bulunduğu yerde sabitlenir",
      "Yarım santimetre geri çekilip bantlanır",
      "Dışarıda kalan kısmı kesilip üzeri örtülür",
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
      "Kulak ve burun pamukla sıkıca tıkanır",
      "Akıntı durdurulmaz, 112 aranır",
      "Başı geriye yaslanıp soğuk suyla yıkanır",
      "Şok pozisyonu verilip ayakları kaldırılır",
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
      "Yakıcı maddeler kusarken yemek borusunu ikinci kez yakar, petrol ürünleri akciğere kaçar, bilinci kapalı kişide kusmuk solunum yolunu tıkar. Güncel kural: hiçbir zehirlenmede kişi kusturulmaz, yiyecek ve içecek verilmez.",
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
      "Yetişkinde iki el (5-6 cm), çocukta tek el (gerekirse iki el, yaklaşık 5 cm), bebekte iki parmak (yaklaşık 4 cm) kullanılır. Tek ilk yardımcı her yaşta 30:2 uygular; çocuk ve bebekte iki ilk yardımcı varsa 15:2 uygulanır.",
    zorluk: "orta",
  },
  {
    id: "meb-iy-10",
    dersId: "ilkyardim",
    konuId: "iy-bilinc-tasima",
    metin:
      "Rentek manevrası ile araçtan yaralı çıkarılırken uyulması gereken adımlarla ilgili aşağıdakilerden hangisi DOĞRUDUR?",
    secenekler: [
      "Ayakların pedala sıkışmadığı kontrol edilir, kemer açılır",
      "Yaralı kollarından çekilir, kemer sonradan kesilir",
      "Tehlike olmasa da her kazada bütün yaralılara uygulanır",
      "Baş öne eğilerek nefes alması kolaylaştırılır",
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
      "Açık göğüs yaralanması olan, bilinci açık yaralıya hangi pozisyon verilir?",
    secenekler: [
      "Ayakları yukarıda sırtüstü pozisyon",
      "Yarı oturur pozisyon",
      "Yüzüstü düz pozisyon",
      "Başı aşağıda yan pozisyon",
    ],
    dogruIndex: 1,
    aciklama:
      "Yarı oturur pozisyon solunumu rahatlatır. Güncel eğitimde yara açık bırakılır ya da hava geçişini tıkamayan temiz bezle örtülür; saplanan cisim çıkarılmaz.",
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
      "Olduğu yerde suni solunuma başlanır",
      "Güvenlik sağlanıp kişi temiz havaya çıkarılır",
      "Kişiye ayran veya süt içirilip beklenir",
      "Olduğu yerde derlenme pozisyonuna alınır",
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
      "Islak giysileri çıkarılıp kuru giysi giydirilir",
      "Bilinci açıksa ılık ve şekerli içecek verilir",
      "Donmuş bölge karla ovulur",
      "Su toplayan yerler patlatılmadan örtülür",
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
      "Öksürmesi istenir, dokunulmadan beklenir",
      "5 sırt vuruşu, ardından 5 karın basısı yapılır",
      "Hemen yatırılıp 30:2 yaşam desteğine başlanır",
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
      "Kopmuş bir uzvun (örneğin parmak) yaralıyla birlikte hastaneye taşınmasında doğru yöntem hangisidir?",
    secenekler: [
      "Doğrudan buzun içine konup dondurulur",
      "Temiz beze sarılıp torbayla buzlu suya konur",
      "Alkol dolu bir kavanozun içinde taşınır",
      "Bol suyla yıkanıp ılık bezle sarılır",
    ],
    dogruIndex: 1,
    aciklama:
      "Uzuv temiz beze sarılıp su geçirmez, ağzı kapalı torbaya konur; bu torba içinde su ve buz bulunan ikinci torbaya yerleştirilir. Uzuv buza doğrudan değmez.",
    zorluk: "zor",
  },
  {
    id: "meb-iy-18",
    dersId: "ilkyardim",
    konuId: "iy-bilinc-tasima",
    metin:
      "Kan şekeri aniden düşen (hipoglisemi: soğuk terleme, titreme, hızlı nabız, halsizlik) ancak bilinci AÇIK olan bir kişiye ilk yardımda ne yapılır?",
    secenekler: [
      "Bir şey verilmez, sırtüstü yatırılıp beklenir",
      "Şekerli su veya kesme şeker verilir",
      "Tuzlu ayran içirilip duş aldırılır",
      "İnsülin yapılıp derlenme pozisyonuna alınır",
    ],
    dogruIndex: 1,
    aciklama:
      "Bilinci açıksa ağızdan şeker verilir; 15-20 dakikada düzelmezse 112 aranır. Bilinci kapalıysa ağızdan hiçbir şey verilmez, 112 aranır.",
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
      "Yanma odasına soğutma suyu karışması",
      "Motorun fazla yakıtla çalışması",
      "Segmanların aşınıp yağ yakması",
      "Susturucunun paslanıp delinmesi",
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
      "Motor geç ısınır, kalorifer soğuk üfler",
      "Motor kısa sürede hararet yapar",
      "Akü aşırı şarj olur",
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
      "Hararet ikaz lambası yanan bir araçta sürücü ne yapmalıdır?",
    secenekler: [
      "Radyatör kapağını açıp soğuk su eklemeli",
      "Motoru durdurup soğumasını beklemeli",
      "Vites büyütüp hızlanarak motoru soğutmalı",
      "Motorun üzerine soğuk su dökmeli",
    ],
    dogruIndex: 1,
    aciklama:
      "Araç güvenli yere çekilir, motor durdurulur ve soğuması beklenir. Radyatör kapağı sıcakken açılmaz (kaynar su fışkırır), sıcak motora soğuk su dökülmez (çatlayabilir).",
    zorluk: "orta",
  },
  {
    id: "meb-mt-06",
    dersId: "motor",
    konuId: "mt-motor-calisma",
    metin:
      "Dört zamanlı BENZİNLİ bir motorda emme zamanında silindire ne alınır ve sıkıştırılan karışım ne ile ateşlenir?",
    secenekler: [
      "Yalnızca hava alınır, sıkışınca kendiliğinden tutuşur",
      "Yakıt-hava karışımı alınır, buji ateşler",
      "Yalnızca benzin alınır, kızdırma bujisi yakar",
      "Yalnızca hava alınır, buji ateşler",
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
      "Direksiyon kutusunda",
      "Kavramada (debriyaj)",
      "Termostatta",
      "Diferansiyelde",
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
      "Lamba yanarken gaza basıp marş yapmalıdır",
      "Lambanın sönmesini bekleyip marş yapmalıdır",
      "Akü arızası olduğu için servis çağırmalıdır",
      "İkinci vitese takıp aracı ittirmelidir",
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
      "Supap ayarı",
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
      "Önden motorlu, arkadan itişli bir araçta güç aktarma organlarının motordan tekerleklere doğru sırası hangisidir?",
    secenekler: [
      "Vites kutusu → Kavrama → Diferansiyel → Şaft → Akslar",
      "Kavrama → Vites kutusu → Şaft → Diferansiyel → Akslar",
      "Diferansiyel → Şaft → Vites kutusu → Kavrama → Akslar",
      "Kavrama → Şaft → Vites kutusu → Akslar → Diferansiyel",
    ],
    dogruIndex: 1,
    aciklama:
      "Hareket; kavrama (debriyaj), vites kutusu, şaft, diferansiyel ve akslar yoluyla tekerleklere iletilir. Önden çekişli araçlarda şaft bulunmaz.",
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
      "Sigorta ve fren müşiri",
      "Marş motoru ve akü",
      "Fan müşiri ve termostat",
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
      "Yağ değişirken eski filtre temizlenip takılır",
      "Yağla birlikte yağ filtresi de değiştirilir",
      "Soğuk motor yüksek devirde ısıtılır",
      "Yağ, MAX çizgisinin üzerine kadar doldurulur",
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
      "Çevre hakkını",
      "Birey hakkını",
      "Yaşam hakkını",
      "Kamu hakkını",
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
      "Karşı tarafa kendi haklılığını kabul ettirmek",
      "Karşı tarafı savunmaya itmeden iletişim kurmak",
      "Polisin kusur oranını belirlemesini sağlamak",
      "Tartışmayı daha kısa sürede kazanmak",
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
      "İç denetim araç muayenesi, dış denetim polis kontrolüdür",
      "İç denetim vicdanla, dış denetim ceza korkusuyla uymaktır",
      "İç denetim ceza korkusuyla, dış denetim vicdanla uymaktır",
      "İç denetim aday sürücü, dış denetim usta sürücü içindir",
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
      "Feragat ve fedakârlık",
      "Dış denetim",
      "Tahammülsüzlük",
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
      "Aşağıdaki sürücü davranışlarından hangileri trafikte 'tahammülsüzlük' ve 'saygısızlık' örneğidir?\n\nI. Kırmızı ışıktan yeşile geçer geçmez öndeki araca kornayla baskı yapmak\nII. Yağmurlu havada su birikintisinden hızla geçerek yayalara su sıçratmak\nIII. Tali yoldan ana yola katılmaya çalışan araca güvenli boşluk bırakarak yardımcı olmak",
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
      "Camı açıp varış noktasına kadar hızlanmak",
      "Güvenli bir yerde durup uyumak",
      "Kahve içip hemen yola devam etmek",
      "Müziğin sesini açıp sol şeritten gitmek",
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
      "Yaralının görüntüsünü paylaşıp yardım istemek",
      "Yaralıyı sakinleştirip mahremiyetini korumak",
      "Kusuru belirlemek için yaralıyla tartışmak",
      "Yaralıyı kendi aracıyla hemen taşımak",
    ],
    dogruIndex: 1,
    aciklama:
      "Kaza anında insan onuruna ve mahremiyete saygı göstermek, yaralıyı sakinleştirmek ve profesyonel ekiplere doğru bilgi vermek trafik adabının temel gereğidir.",
    zorluk: "kolay",
  },
];
