import type { Soru } from "@/types";

/**
 * 40 Adet MEB E-Sınavı Standardında Animasyonlu Senaryo Sorusu.
 * Her sorunun `src/data/senaryolar.ts` içinde birebir eşleşen kuşbakışı 2D animasyonu vardır.
 */
export const SENARYO_SORULARI: Soru[] = [
  {
    id: "sen-01",
    dersId: "trafik",
    konuId: "gecis-ustunlugu",
    metin:
      "Animasyondaki kontrolsüz (ışık ve levhasız) kavşakta 1 ve 2 numaralı araçlar düz gitmekte, 3 numaralı araç ise sola dönmektedir. Geçiş hakkı sıralaması nasıl olmalıdır?",
    secenekler: [
      "1 - 2 - 3",
      "3 - 2 - 1",
      "2 - 1 - 3",
      "2 - 3 - 1",
    ],
    dogruIndex: 2,
    aciklama:
      "Kontrolsüz kavşakta dönüş yapan araç (3) düz giden araçlara yol verdiği için en son geçer. Düz giden 1 ve 2 arasında sağdan gelen önceliklidir; 2 numaralı araç 1'in sağından geldiği için ilk geçer. Doğru sıra: 2 - 1 - 3.",
    zorluk: "zor",
  },
  {
    id: "sen-02",
    dersId: "trafik",
    konuId: "yer-isaretlemeleri",
    metin:
      "Animasyondaki iki yönlü yolda 1 numaralı aracın tarafında kesikli, 2 numaralı aracın tarafında devamlı sarı çizgi bulunmaktadır. Bu yol kesimi için aşağıdakilerden hangisi doğrudur?",
    secenekler: [
      "Her iki yöndeki araçlar da uygun boşlukta öndeki aracı geçebilir",
      "Yalnızca 1 numaralı araç kurallara uyarak öndeki aracı geçebilir, 2 numaralı araç şerit değiştiremez",
      "Yalnızca 2 numaralı araç sollama yapabilir, 1 numaralı araç kendi şeridinde kalmalıdır",
      "Çift çizgi bulunduğu için her iki yönde de öndeki aracı geçmek kesinlikle yasaktır",
    ],
    dogruIndex: 1,
    aciklama:
      "Yan yana kesikli ve devamlı çizgi (kombine çizgi) bulunduğunda her sürücü kendi tarafındaki çizgiye uyar. 1 numaralı aracın tarafı kesikli olduğundan güvenli ise sollama yapabilir; 2 numaralı aracın tarafı devamlı olduğundan çizgiyi geçemez.",
    zorluk: "orta",
  },
  {
    id: "sen-03",
    dersId: "trafik",
    konuId: "duraklama-park",
    metin:
      "Animasyondaki 1 numaralı araç, 'Duraklamak ve Park Etmek Yasaktır' levhası bulunan otobüs durağı alanına yanaşmaktadır. Bu alanla ilgili doğru kural aşağıdakilerden hangisidir?",
    secenekler: [
      "Dörtlü ikaz lambaları yakılmak şartıyla 5 dakikaya kadar beklenebilir",
      "Sürücü araçtan ayrılmadığı sürece yolcu indirme-bindirme için duraklanabilir",
      "Hem duraklama hem de park etme yasaktır; otobüs durağına her iki yönden 15 m içinde park edilemez",
      "Yalnızca mesai saatleri dışında ve gece saatlerinde kısa süreli park edilebilir",
    ],
    dogruIndex: 2,
    aciklama:
      "Kırmızı çarpılı mavi levha hem duraklamayı hem park etmeyi yasaklar. Ayrıca yolcu taşıtlarının duraklarını belirten levhalara her iki yönden 15 metre mesafe içinde park etmek yasaktır; dörtlü yakmak bu yasağı kaldırmaz.",
    zorluk: "orta",
  },
  {
    id: "sen-04",
    dersId: "trafik",
    konuId: "yaya-gecit",
    metin:
      "Animasyonda 1 numaralı araç yaya geçidi önünde durmuşken, arkasından gelen 2 numaralı araç sol şeride çıkarak geçide doğru ilerlemektedir. 2 numaralı sürücünün bu davranışı hakkında hangisi doğrudur?",
    secenekler: [
      "Yaya henüz kendi şeridine gelmediği için korna çalarak geçebilir",
      "Yaya geçidi önünde duran aracın yanından geçmek yasaktır; o da durup yayaya yol vermelidir",
      "Hızını 30 km/s'nin altına düşürürse sol şeritten kontrollü şekilde geçebilir",
      "Yalnızca ışıklı trafik cihazı varsa durması gerekir, kontrolsüz geçitte geçiş hakkı aracındır",
    ],
    dogruIndex: 1,
    aciklama:
      "Yaya veya okul geçitlerine yaklaşırken öndeki araç durmuşsa, onun yanından/solundan geçmek kesinlikle yasaktır. Öndeki araç geçitteki yayayı gizleyebilir; arkadan gelen sürücü de durarak yayaya ilk geçiş hakkını vermelidir.",
    zorluk: "orta",
  },
  {
    id: "sen-05",
    dersId: "trafik",
    konuId: "aydinlatma-sinyal",
    metin:
      "Animasyonda sağ şeritten sol şeride geçmek isteyen 1 numaralı sürücünün aşağıdakilerden hangilerini yapması zorunludur?\n\nI. Ayna ve kör nokta (omuz üstü) kontrolü yapmak\nII. Şerit değiştirmeye başlamadan önce sol sinyal vermek\nIII. Sol şeritteki 2 numaralı aracın geçişini bekleyip güvenli boşlukta geçmek",
    secenekler: [
      "Yalnız I",
      "I ve II",
      "II ve III",
      "I, II ve III",
    ],
    dogruIndex: 3,
    aciklama:
      "Şerit değiştirirken önce aynalar ve kör nokta kontrol edilir, niyet zamanında sinyalle bildirilir ve hedef şeritteki trafiğin akışını tehlikeye atmadan güvenli boşlukta şerit değiştirilir.",
    zorluk: "kolay",
  },
  {
    id: "sen-06",
    dersId: "trafik",
    konuId: "gecis-ustunlugu",
    metin:
      "Animasyondaki kontrolsüz kavşakta 1 numaralı traktör, 2 numaralı otomobil ve 3 numaralı motosikletin tamamı düz gitmektedir. İlk geçiş hakkı sıralaması nasıl olmalıdır?",
    secenekler: [
      "1 - 2 - 3",
      "2 - 3 - 1",
      "3 - 2 - 1",
      "2 - 1 - 3",
    ],
    dogruIndex: 1,
    aciklama:
      "Kontrolsüz kavşaklarda lastik tekerlekli traktör ve iş makineleri diğer motorlu araçlara yol verir; bu nedenle 1 numaralı traktör en son geçer. Kalan 2 (otomobil) ve 3 (motosiklet) arasında 2 numaralı araç, 3'ün sağından geldiği için önce geçer. Doğru sıra: 2 - 3 - 1.",
    zorluk: "zor",
  },
  {
    id: "sen-07",
    dersId: "trafik",
    konuId: "sollama",
    metin:
      "Animasyonda 1 numaralı sürücü kamyonu geçmek için sol şeride yöneldiğinde karşı yönden 3 numaralı aracın yaklaştığını fark ediyor. Bu durumda 1 numaralı sürücü ne yapmalıdır?",
    secenekler: [
      "Vites küçültüp tam gaz vererek kamyonu bir an önce geçmeye çalışmalıdır",
      "Karşıdan gelen araca selektör yaparak kendi şeridinin kenarına çekilmesini istemelidir",
      "Geçişten derhal vazgeçip hızını azaltarak güvenli biçimde tekrar sağ şeride dönmelidir",
      "Karşı şeritte durup karşıdan gelen aracın solundan geçmesini beklemelidir",
    ],
    dogruIndex: 2,
    aciklama:
      "Öndeki aracı geçerken karşı yönden araç geldiği veya görüşün yetersiz olduğu fark edilirse sollama kesinlikle zorlanmaz; hız kesilerek güvenle tekrar sağ şeride dönülür.",
    zorluk: "kolay",
  },
  {
    id: "sen-08",
    dersId: "trafik",
    konuId: "yaya-gecit",
    metin:
      "Animasyondaki ışıksız yaya geçidinde yaya henüz kaldırım kenarından geçide adım atmak üzeredir. Yaklaşan 1 numaralı sürücünün yasal yükümlülüğü nedir?",
    secenekler: [
      "Yaya henüz yolun ortasına gelmediği için mevcut hızını koruyarak geçebilir",
      "Hızını azaltarak geçit önünde durmalı ve yayaya ilk geçiş hakkını vermelidir",
      "Kısa korna ile yayayı uyarıp aracın geçmesini beklemesini sağlamalıdır",
      "Yalnızca yaya geçit çizgisinin ortasına ulaştığında durması zorunludur",
    ],
    dogruIndex: 1,
    aciklama:
      "Görevli veya ışıklı işaret bulunmayan yaya geçitlerinde sürücüler yavaşlamak, geçitten geçen veya geçmek üzere olan yayalara durarak ilk geçiş hakkını vermek zorundadır.",
    zorluk: "kolay",
  },
  {
    id: "sen-09",
    dersId: "trafik",
    konuId: "gecis-ustunlugu",
    metin:
      "Animasyondaki T kavşakta 1 ve 2 numaralı araçlar ana yolda (2 sola dönüyor), 3 numaralı araç ise 'Yol Ver' levhasının bulunduğu tali yoldadır. Geçiş hakkı sıralaması nasıl olmalıdır?",
    secenekler: [
      "1 - 2 - 3",
      "2 - 1 - 3",
      "3 - 1 - 2",
      "1 - 3 - 2",
    ],
    dogruIndex: 0,
    aciklama:
      "Tali yoldan ana yola çıkan 3 numaralı araç, ana yoldaki tüm araçlara yol verdiği için en son geçer. Ana yoldaki araçlardan düz giden 1, sola dönen 2'ye göre önceliklidir. Doğru sıra: 1 - 2 - 3.",
    zorluk: "orta",
  },
  {
    id: "sen-10",
    dersId: "trafik",
    konuId: "sollama",
    metin:
      "Animasyonda 'Öndeki Taşıtı Geçmek Yasaktır' levhası ve çift devamlı çizgiye rağmen karşı şeride geçerek kamyonu sollamaya çalışan 1 numaralı sürücü hakkında aşağıdakilerden hangisi doğrudur?",
    secenekler: [
      "Karşıdan gelen araç yavaşlamadığı için olası kazada tali kusurlu sayılır",
      "Kamyon sağa yanaşmadığı için kusur iki sürücü arasında eşit paylaşılır",
      "Geçme yasağı olan yerde sollama yaptığı için olası kazada asli kusurlu sayılır",
      "Sadece sinyal vermemişse kusurlu olur, sinyal vermişse kusuru hafifler",
    ],
    dogruIndex: 2,
    aciklama:
      "Geçme yasağı bulunan yerlerde (levha, devamlı çizgi, viraj, tepe üstü, kavşak vb.) öndeki aracı geçmek trafik kazalarında doğrudan asli (tam) kusur sayılan hallerdendir.",
    zorluk: "orta",
  },
  {
    id: "sen-11",
    dersId: "trafik",
    konuId: "duraklama-park",
    metin:
      "Animasyonda kavşak yakınındaki turuncu taralı alan park yasağı bölgesini göstermektedir. Yerleşim yeri içindeki kavşak bağlantı yollarına kaç metre mesafe içinde duraklama ve park etmek yasaktır?",
    secenekler: [
      "5 metre",
      "15 metre",
      "25 metre",
      "50 metre",
    ],
    dogruIndex: 0,
    aciklama:
      "Yerleşim yeri içindeki kavşaklara ve bağlantı yollarına 5 metre, yerleşim yeri dışındaki kavşak ve bağlantı yollarına ise 100 metre mesafe içinde duraklamak ve park etmek yasaktır.",
    zorluk: "orta",
  },
  {
    id: "sen-12",
    dersId: "trafik",
    konuId: "isikli-isaretler",
    metin:
      "Animasyondaki trafik ışığı yeşilden tek başına yanan sarı ışığa geçmektedir. Dur çizgisine güvenle durabilecek mesafede bulunan 1 numaralı sürücü ne yapmalıdır?",
    secenekler: [
      "Kırmızı ışık henüz yanmadığı için hızlanıp yaya geçidinden önce geçmelidir",
      "Yolun trafiğe kapanmak üzere olduğunu bilerek dur çizgisi gerisinde durmalıdır",
      "Dörtlü flaşörlerini yakarak yaya geçidi üzerinde durup beklemelidir",
      "Yalnızca yaya geçitte yürüyorsa durmalı, yaya yoksa devam etmelidir",
    ],
    dogruIndex: 1,
    aciklama:
      "Yeşilden sonra tek başına yanan sarı ışık, yolun trafiğe kapanmak üzere olduğunu bildirir. Emniyetle durabilecek mesafede bulunan sürücü dur çizgisi gerisinde durmak zorundadır.",
    zorluk: "kolay",
  },
  {
    id: "sen-13",
    dersId: "trafik",
    konuId: "aydinlatma-sinyal",
    metin:
      "Animasyonda 1 numaralı sürücü sol şeride geçerken, 2 numaralı motosiklet aracın sol arka kör noktasında kalmaktadır. Bu tür kazaları önlemek için aşağıdakilerden hangisi en etkili yöntemdir?",
    secenekler: [
      "Yalnızca iç dikiz aynasına bakarak şerit değişimini hızlıca tamamlamak",
      "Şerit değiştirmeden önce yan aynalara ek olarak başı hafifçe çevirip omuz üstü kör nokta kontrolü yapmak",
      "Sinyal verdikten hemen sonra şeride girmek, arkadaki aracın fren yapmasını beklemek",
      "Sol şeride geçerken hızı ani şekilde düşürerek motosikletin geçmesini beklemek",
    ],
    dogruIndex: 1,
    aciklama:
      "Yan ve iç aynalar aracın arka-yan çaprazındaki kör noktaları tam olarak göstermez; özellikle motosikletler bu alanda kaybolabilir. Şerit değiştirmeden önce kısa omuz üstü bakışla kör nokta kontrol edilmelidir.",
    zorluk: "orta",
  },
  {
    id: "sen-14",
    dersId: "trafik",
    konuId: "gecis-ustunlugu",
    metin:
      "Animasyondaki dönel kavşakta 1 numaralı araç ada etrafında dönmekte, 2 numaralı araç ise kavşağa girmek üzeredir. Aksine bir işaret yoksa ilk geçiş hakkı hangisinindir?",
    secenekler: [
      "Sağdan yaklaştığı için 2 numaralı aracındır",
      "Dönel kavşak içinde bulunduğu için 1 numaralı aracındır",
      "Hızı daha yüksek olan aracındır",
      "Kavşak girişine ilk ulaşan aracındır",
    ],
    dogruIndex: 1,
    aciklama:
      "Dönel kavşaklarda aksine bir işaret bulunmadıkça, dönel kavşak içindeki (ada etrafında dönen) araçlar kavşağa yeni giren araçlara göre ilk geçiş hakkına sahiptir.",
    zorluk: "kolay",
  },
  {
    id: "sen-15",
    dersId: "trafik",
    konuId: "yer-isaretlemeleri",
    metin:
      "Animasyonda 1 numaralı araç çift devamlı sarı çizgiyi aşarak sollama yapmaya çalışmaktadır. Çift devamlı çizgi hakkında aşağıdakilerden hangileri doğrudur?\n\nI. Taşıt yolunu bölünmüş yol durumuna getirir\nII. Her iki yöndeki araçlar için çizginin soluna geçmek yasaktır\nIII. Görüş açıksa gece saatlerinde sollamaya izin verilir",
    secenekler: [
      "Yalnız I",
      "I ve II",
      "II ve III",
      "I, II ve III",
    ],
    dogruIndex: 1,
    aciklama:
      "Çift devamlı çizgi taşıt yolunu bölünmüş yol durumuna getirir ve her iki yön için de hiçbir koşulda (gece veya boş yol dahil) çizginin diğer tarafına geçilemez, sollama ve U dönüşü yapılamaz.",
    zorluk: "orta",
  },
  {
    id: "sen-16",
    dersId: "trafik",
    konuId: "duraklama-park",
    metin:
      "Animasyonda engelli park kartı bulunmayan 1 numaralı sürücü engelli park alanına yanaşmaktadır. Engelli park yerlerine izinsiz park edilmesi durumunda hangi yaptırım uygulanır?",
    secenekler: [
      "Yalnızca 15 dakikadan fazla kalınırsa standart park cezası uygulanır",
      "Normal yasak park cezasının iki katı idari para cezası uygulanır ve araç çekilebilir",
      "Sürücü araç içinde bekliyorsa idari yaptırım uygulanmaz",
      "Yalnızca yazılı uyarı yapılır, araç çekilmez",
    ],
    dogruIndex: 1,
    aciklama:
      "Engellilerin araçları için ayrılmış park yerlerine yetkisiz park edilmesi durumunda normal park yasağı cezasının iki katı idari para cezası uygulanır ve araç trafikten çekilebilir.",
    zorluk: "orta",
  },
  {
    id: "sen-17",
    dersId: "trafik",
    konuId: "yaya-gecit",
    metin:
      "Animasyonda 'DUR' ışığı yanan 1 numaralı okul servisi öğrenci indirirken 2 numaralı araç geçide yaklaşmaktadır. 2 numaralı sürücü nasıl davranmalıdır?",
    secenekler: [
      "Karşı şeritte olduğu için hızını azaltmadan kendi şeridinden geçebilir",
      "Yalnızca okul geçit görevlisi işaret verirse durması gerekir",
      "Aracını durdurarak öğrencilerin güvenle geçişini tamamlamasını ve servisin 'DUR' ışığının sönmesini beklemelidir",
      "Korna çalarak öğrencileri uyarıp yavaşça yoluna devam etmelidir",
    ],
    dogruIndex: 2,
    aciklama:
      "Okul taşıtlarının arkasındaki 'DUR' işaret lambası yandığında diğer araç sürücüleri durmak ve öğrencilerin güvenle inip binmesini / geçmesini beklemek zorundadır.",
    zorluk: "kolay",
  },
  {
    id: "sen-18",
    dersId: "trafik",
    konuId: "hiz-kurallari",
    metin:
      "Animasyonda 3 numaralı araç hızlanma şeridinden otoyola katılmaktadır. Otoyola katılım sırasında 3 numaralı sürücü için hangisi doğrudur?",
    secenekler: [
      "Sağdan katıldığı için otoyoldaki 1 numaralı araç ona yol vermek zorundadır",
      "Hızlanma şeridinin sonunda tamamen durup tüm şeritlerin boşalmasını beklemelidir",
      "Hızlanma şeridinde hızını otoyol trafiğine uyarlamalı, sinyal vererek otoyoldaki araçlara yol verdikten sonra güvenli boşlukta katılmalıdır",
      "Doğrudan sol şeride geçerek 1 numaralı aracın önünü kesmeden hızlanmalıdır",
    ],
    dogruIndex: 2,
    aciklama:
      "Otoyola katılan araçlar geçiş hakkını otoyolda seyreden araçlara vermek zorundadır. Hızlanma şeridinde trafik hızına uyum sağlanır, sol sinyal verilerek güvenli boşlukta sağ şeride katılınır.",
    zorluk: "orta",
  },
  {
    id: "sen-19",
    dersId: "trafik",
    konuId: "gecis-ustunlugu",
    metin:
      "Animasyondaki kavşakta 1 ve 3 numaralı araçlar ana yolda (3 sola dönüyor), 2 numaralı araç ise 'DUR' levhası bulunan tali yoldadır. Geçiş hakkı sıralaması nasıl olmalıdır?",
    secenekler: [
      "1 - 2 - 3",
      "3 - 1 - 2",
      "1 - 3 - 2",
      "2 - 1 - 3",
    ],
    dogruIndex: 2,
    aciklama:
      "'DUR' levhası bulunan tali yoldaki 2 numaralı araç dur çizgisinde tamamen durup ana yoldaki araçlara yol verir (en son geçer). Ana yolda düz giden 1, sola dönen 3'ten önce geçer. Doğru sıra: 1 - 3 - 2.",
    zorluk: "orta",
  },
  {
    id: "sen-20",
    dersId: "trafik",
    konuId: "sollama",
    metin:
      "Animasyonda 1 numaralı araç, 2 numaralı aracı solladıktan sonra tekrar sağ şeride geçecektir. Sağ şeride dönüş için en doğru zaman hangisidir?",
    secenekler: [
      "2 numaralı aracın ön tamponu hizasına ulaşılır ulaşılmaz",
      "2 numaralı araç iç dikiz aynasından tamamen görüldüğünde sağ sinyal verilerek",
      "Sol şeritte en az 500 metre daha gidildikten sonra",
      "2 numaralı araç selektör ile izin işareti verdiğinde",
    ],
    dogruIndex: 1,
    aciklama:
      "Sollanan araç sürücüsünü tehlikeye sokmamak ve önünü kesmemek için, geçilen araç iç dikiz aynasından tamamen görüldükten sonra sağ sinyal verilerek sağ şeride dönülür.",
    zorluk: "kolay",
  },

  // ═══════════════════════════════════════════════════════════
  // 21–40: Yeni MEB E-Sınavı Animasyonlu Soruları
  // ═══════════════════════════════════════════════════════════

  {
    id: "sen-21",
    dersId: "trafik",
    konuId: "gecis-ustunlugu",
    metin:
      "Animasyondaki kavşakta görev halindeki (çakarları açık) 1 numaralı ambulans, 2 numaralı itfaiye aracı ve 3 numaralı otomobil aynı anda karşılaşmıştır. Geçiş hakkı sıralaması nasıl olmalıdır?",
    secenekler: [
      "2 - 1 - 3",
      "1 - 2 - 3",
      "3 - 1 - 2",
      "1 - 3 - 2",
    ],
    dogruIndex: 1,
    aciklama:
      "Geçiş üstünlüğüne sahip araçların aynı kavşakta karşılaşmasında öncelik sırası (CİPS): 1-Cankurtaran (Ambulans), 2-İtfaiye, 3-Polis/Zabıta, 4-Sivil Savunma aracıdır. Bu nedenle doğru sıra 1 - 2 - 3'tür.",
    zorluk: "orta",
  },
  {
    id: "sen-22",
    dersId: "trafik",
    konuId: "gecis-ustunlugu",
    metin:
      "Animasyondaki kontrolsüz kavşakta 1 numaralı araç sola dönmek istemekte, 2 numaralı araç ise karşı yönden düz gelmektedir. İlk geçiş hakkı hangisinindir?",
    secenekler: [
      "Sinyalini daha önce yaktığı için 1 numaralı aracındır",
      "Doğru geçmekte olduğu için 2 numaralı aracındır",
      "Kavşak çizgisine önce ulaşan aracındır",
      "Sağ şeritte bulunduğu için 1 numaralı aracındır",
    ],
    dogruIndex: 1,
    aciklama:
      "Kavşaklarda dönüş yapan sürücüler, kurallara uygun şekilde karşıdan doğru geçmekte olan araçlara ilk geçiş hakkını vermek zorundadır. 1 numaralı araç 2'nin geçmesini beklemelidir.",
    zorluk: "kolay",
  },
  {
    id: "sen-23",
    dersId: "trafik",
    konuId: "isikli-isaretler",
    metin:
      "Animasyonda dur çizgisinde bekleyen 1 numaralı araca kırmızı ışıkla birlikte sarı ışık yanmaya başlamıştır. Bu işaret sürücüye neyi bildirir?",
    secenekler: [
      "Yolun trafiğe kapanmak üzere olduğunu ve durulması gerektiğini",
      "Işığın arızalandığını, kontrollü şekilde hemen geçilebileceğini",
      "Yolun trafiğe açılmak üzere olduğunu, harekete hazırlanılması gerektiğini",
      "Sadece sağa dönüşlerin serbest bırakıldığını",
    ],
    dogruIndex: 2,
    aciklama:
      "Kırmızı ışıkla birlikte yanan sarı ışık, yeşil ışığın yanmak üzere olduğunu ve sürücünün kalkışa hazırlanması gerektiğini bildirir; yeşil yanmadan kavşağa girilmez.",
    zorluk: "kolay",
  },
  {
    id: "sen-24",
    dersId: "trafik",
    konuId: "isikli-isaretler",
    metin:
      "Animasyondaki kavşakta 1 numaralı araç yönünde fasılalı (yanıp sönen) kırmızı ışık, 2 numaralı araç yönünde ise fasılalı sarı ışık yanmaktadır. Sürücüler nasıl davranmalıdır?",
    secenekler: [
      "Her iki araç da tamamen durmalı, sağdan gelen 2 önce geçmelidir",
      "1 numaralı araç mutlaka durup yol vermeli, 2 numaralı araç yavaşlayıp dikkatle geçmelidir",
      "2 numaralı araç mutlaka durmalı, 1 numaralı araç yavaşlayarak geçmelidir",
      "Işıklar arızalı olduğundan her iki sürücü de korna çalarak devam etmelidir",
    ],
    dogruIndex: 1,
    aciklama:
      "Fasılalı kırmızı ışık 'DUR' levhası anlamındadır (mutlaka durulur, geçiş hakkı verilir). Fasılalı sarı ışık ise 'YOL VER' / uyarı anlamındadır (yavaşlayıp dikkatle geçilir).",
    zorluk: "orta",
  },
  {
    id: "sen-25",
    dersId: "trafik",
    konuId: "isikli-isaretler",
    metin:
      "Animasyonda düz gitmek isteyen 1 numaralı aracın önündeki trafik lambasında kırmızı ışıkla birlikte yalnızca 'sola yeşil ok' yanmaktadır. 1 numaralı sürücü ne yapmalıdır?",
    secenekler: [
      "Yeşil ok yandığı için karşıdan araç yoksa düz devam edebilir",
      "Kavşak boş olduğu için yavaşlayarak düz geçebilir",
      "Düz yön için kırmızı yandığından dur çizgisinde beklemelidir",
      "Sola dönmek zorunda olduğu için hemen sola sinyal verip dönmelidir",
    ],
    dogruIndex: 2,
    aciklama:
      "Oklu ışıklar yalnızca okun gösterdiği yön için geçiş izni verir. Düz gidecek olan 1 numaralı sürücü kendi yönündeki yeşil ışık yanana kadar beklemek zorundadır.",
    zorluk: "orta",
  },
  {
    id: "sen-26",
    dersId: "trafik",
    konuId: "trafik-isaretleri",
    metin:
      "Animasyondaki kavşakta trafik görevlisi her iki kolunu omuz hizasında yere paralel uzatmıştır. Bu duruşa göre hangi numaralı araçlar geçiş yapabilir?",
    secenekler: [
      "Yalnız 1 ve 2 numaralı araçlar (görevlinin kollarının gösterdiği yön)",
      "Yalnız 3 ve 4 numaralı araçlar (görevlinin ön ve arka cephesi)",
      "Tüm araçlar yavaşlayarak kontrollü geçebilir",
      "Yalnızca sağa dönecek olan araçlar geçebilir",
    ],
    dogruIndex: 0,
    aciklama:
      "Trafik görevlisinin kollarını iki yana açması halinde, kollarının gösterdiği istikametteki (omuz hizasındaki 1 ve 2) yollar trafiğe AÇIK, görevlinin ön ve arka cephesine bakan (3 ve 4) yollar trafiğe KAPALIDIR.",
    zorluk: "zor",
  },
  {
    id: "sen-27",
    dersId: "trafik",
    konuId: "trafik-isaretleri",
    metin:
      "Animasyondaki kavşakta trafik görevlisi tek kolunu dikey olarak yukarı kaldırmıştır. Bu işaret kavşaktaki sürücülere neyi bildirir?",
    secenekler: [
      "Yalnızca sağdan gelen araçların durması gerektiğini",
      "Trafiğin bütün yönler için durması (açık yönün kapanmak üzere olması) gerektiğini",
      "Trafiğin hızlanması gerektiğini",
      "Sadece sola dönüşlerin serbest olduğunu",
    ],
    dogruIndex: 1,
    aciklama:
      "Trafik görevlisinin tek kolunu dikey olarak yukarı kaldırması, sarı ışık benzeri şekilde yolun bütün yönler için trafiğe kapanmak üzere olduğunu ve tüm yönlerin durması gerektiğini bildirir.",
    zorluk: "orta",
  },
  {
    id: "sen-28",
    dersId: "trafik",
    konuId: "yaya-gecit",
    metin:
      "Animasyondaki kontrollü hemzemin geçitte kırmızı ışık yanıp sönmekte ve bariyer kapanmaktadır. 1 numaralı sürücü için aşağıdakilerden hangisi doğrudur?",
    secenekler: [
      "Tren henüz görünmüyorsa bariyer tamamen inmeden hızla geçebilir",
      "Bariyerin yarım kaldığı kısımdan karşı şeride geçerek demiryolunu aşabilir",
      "Dur çizgisi gerisinde durmalı, tren geçip bariyer tamamen açılana ve ışık sönene kadar beklemelidir",
      "Sadece sesli uyarı (çan) duyulursa durması gerekir",
    ],
    dogruIndex: 2,
    aciklama:
      "Hemzemin geçitlerde ışıklı veya sesli uyarı başladığında ya da bariyer inerken geçide girmek kesinlikle yasaktır. Tren geçip bariyer tam açılana ve ışık sönene kadar beklenir.",
    zorluk: "kolay",
  },
  {
    id: "sen-29",
    dersId: "trafik",
    konuId: "aydinlatma-sinyal",
    metin:
      "Animasyonda gece yerleşim yeri dışında seyreden 1 numaralı araç, karşı yönden gelen 2 numaralı araçla karşılaşmaktadır. 1 numaralı sürücü farlarını nasıl kullanmalıdır?",
    secenekler: [
      "Yolu daha iyi görmek için uzun farlarını açık tutmalı, sadece yan yana gelince kapatmalıdır",
      "Karşıdan gelen sürücünün gözünü kamaştırmamak için yakını gösteren (kısa) farlara geçmelidir",
      "Farlarını tamamen kapatıp yalnızca park lambalarıyla geçmelidir",
      "Sis farlarını yakarak uzun farları desteklemelidir",
    ],
    dogruIndex: 1,
    aciklama:
      "Gece karşıdan gelen araçlarla karşılaşmalarda, diğer sürücünün gözünün kamaşmasını önlemek amacıyla uzağı gösteren farlar kapatılarak yakını gösteren (kısa) farlara geçilmesi zorunludur.",
    zorluk: "kolay",
  },
  {
    id: "sen-30",
    dersId: "trafik",
    konuId: "aydinlatma-sinyal",
    metin:
      "Animasyonda gece seyir halindeki 1 numaralı araç, öndeki 2 numaralı aracı yakından takip ederken uzağı gösteren (uzun) farlarını açık bırakmıştır. Bu durumun temel sakıncası nedir?",
    secenekler: [
      "Aracın aküsü kısa sürede tamamen boşalır",
      "Öndeki sürücünün iç ve yan dikiz aynalarından gözü kamaşarak görüş güvenliği bozulur",
      "Yalnızca şehir içinde yasaktır, şehirler arası yollarda sakıncası yoktur",
      "Öndeki aracın hızını algılamayı kolaylaştırdığı için güvenlidir",
    ],
    dogruIndex: 1,
    aciklama:
      "Öndeki bir aracı yakından takip ederken uzun far yakmak, ışığın dikiz aynalarından yansıyarak öndeki sürücünün gözünü kamaştırmasına ve kaza riskine yol açar; kısa far kullanılmalıdır.",
    zorluk: "orta",
  },
  {
    id: "sen-31",
    dersId: "trafik",
    konuId: "hiz-kurallari",
    metin:
      "Animasyonda 1 numaralı araç ani fren yaptığında çok yakın takip eden 2 numaralı araç çarpışma tehlikesi yaşamaktadır. 80 km/s hızla kuru asfaltta giden bir aracın güvenli takip mesafesi en az kaç metre olmalıdır?",
    secenekler: [
      "20 metre",
      "30 metre",
      "40 metre",
      "60 metre",
    ],
    dogruIndex: 2,
    aciklama:
      "Güvenli takip mesafesi, aracın km/s cinsinden saatteki hızının en az yarısı kadar metredir (80 / 2 = 40 metre). Yetersiz takip mesafesi nedeniyle arkadan çarpmak asli kusurdur.",
    zorluk: "orta",
  },
  {
    id: "sen-32",
    dersId: "trafik",
    konuId: "sollama",
    metin:
      "Animasyondaki iki şeritli yolda sağ şerit tamamen boş olmasına rağmen 1 numaralı araç sürekli sol şeritte ilerleyerek arkadan gelen 2 numaralı aracı engellemektedir. Bu durumla ilgili doğru kural nedir?",
    secenekler: [
      "Azami hız sınırında gidiliyorsa sol şeridin sürekli kullanılması serbesttir",
      "Çok şeritli yollarda en sol şerit sürekli işgal edilemez; yalnızca geçme ve sola dönüş için kullanılır",
      "Arkadaki 2 numaralı araç sağ şeride geçip sağdan sollama yapmak zorundadır",
      "Yalnızca kamyon ve otobüslerin sol şeridi sürekli kullanması yasaktır",
    ],
    dogruIndex: 1,
    aciklama:
      "Çok şeritli karayollarında en sol şerit sürekli olarak işgal edilemez; yalnızca öndeki aracı geçmek veya sola dönüş yapmak amacıyla kullanılır, ardından sağ şeride dönülür.",
    zorluk: "orta",
  },
  {
    id: "sen-33",
    dersId: "trafik",
    konuId: "gecis-ustunlugu",
    metin:
      "Animasyondaki kavşakta 1 numaralı otomobil sağa dönmek isterken, sağ şeridinden 2 numaralı motosiklet düz devam etmektedir. İlk geçiş hakkı hangisinindir?",
    secenekler: [
      "Daha büyük araç olduğu için 1 numaralı otomobilindir",
      "Sağ sinyalini yaktığı için 1 numaralı otomobilindir",
      "Kurallara uygun olarak doğru geçmekte olan 2 numaralı motosikletindir",
      "Kavşağa daha yakın olan aracındır",
    ],
    dogruIndex: 2,
    aciklama:
      "Sağa veya sola dönüş yapan sürücüler, kurallara uygun şekilde doğru geçmekte olan araçlara (motosiklet, bisiklet dahil) ve yayalara ilk geçiş hakkını vermek zorundadır.",
    zorluk: "zor",
  },
  {
    id: "sen-34",
    dersId: "trafik",
    konuId: "gecis-ustunlugu",
    metin:
      "Animasyonda 2 numaralı araç bir otoparktan (geçiş yolundan) karayoluna çıkmak üzeredir; 1 numaralı araç ise karayolunda seyretmektedir. İlk geçiş hakkı kime aittir?",
    secenekler: [
      "Sağdan yaklaştığı için 2 numaralı araca",
      "Karayolunda seyretmekte olan 1 numaralı araca",
      "Kontrolsüz kavşak olduğundan hızı yüksek olana",
      "Dörtlü flaşörünü yakan araca",
    ],
    dogruIndex: 1,
    aciklama:
      "Bir iz veya mülkten (otopark, benzin istasyonu, garaj, bahçe vb. geçiş yolu) karayoluna çıkan sürücüler, karayolundan geçen tüm araçlara ilk geçiş hakkını vermek zorundadır.",
    zorluk: "orta",
  },
  {
    id: "sen-35",
    dersId: "trafik",
    konuId: "gecis-ustunlugu",
    metin:
      "Animasyondaki eğimsiz, iki aracın yan yana geçemeyeceği dar köprüde 1 numaralı otomobil ile 2 numaralı kamyon karşılaşmıştır. Aksine bir işaret yoksa hangi araç diğerine yol vermelidir?",
    secenekler: [
      "1 numaralı otomobil, daha büyük olan 2 numaralı kamyona yol vermelidir",
      "2 numaralı kamyon, 1 numaralı otomobile yol vermelidir",
      "Köprüye daha hızlı yaklaşan araç önceliklidir",
      "İkisi de geri manevra yaparak başka yol kullanmalıdır",
    ],
    dogruIndex: 1,
    aciklama:
      "Eğimsiz iki yönlü dar yollarda aksine işaret yoksa geçiş kolaylığı sırası: Otomobil → Minibüs → Kamyonet → Otobüs → Kamyon → LTT → İş Makinesi → Motorsuz Araç şeklindedir. Kamyon (2), otomobile (1) yol vermelidir.",
    zorluk: "zor",
  },
  {
    id: "sen-36",
    dersId: "trafik",
    konuId: "gecis-ustunlugu",
    metin:
      "Animasyondaki eğimli ve iki aracın yan yana geçemeyeceği dar yolda 1 numaralı araç yokuş çıkmakta, 2 numaralı araç ise yokuş inmektedir. Aksine bir işaret yoksa geçiş hakkı kime aittir?",
    secenekler: [
      "Fren mesafesi daha uzun olduğu için yokuş inen 2 numaralı araca",
      "Yokuş çıkmakta olan 1 numaralı araca (inen sürücü çıkan sürücüye yol verir)",
      "Motor hacmi daha büyük olan araca",
      "Sadece gündüz çıkana, gece inene öncelik verilir",
    ],
    dogruIndex: 1,
    aciklama:
      "Eğimli ve dar yollarda karşılaşma halinde aksine bir işaret yoksa, yokuş inen sürücü (2) yokuş çıkan sürücüye (1) geçiş kolaylığı sağlamak ve gerekirse sığınma cebine çekilip yol vermek zorundadır.",
    zorluk: "zor",
  },
  {
    id: "sen-37",
    dersId: "trafik",
    konuId: "isikli-isaretler",
    metin:
      "Animasyonda 1 numaralı aracın yönünde yeşil ışık yanmakta ancak ilerideki trafik nedeniyle 2 ve 3 numaralı araçlar kavşak içini doldurmuştur. 1 numaralı sürücü ne yapmalıdır?",
    secenekler: [
      "Yeşil ışık yandığı için 3 numaralı aracın hemen arkasına kadar kavşağa girmelidir",
      "Korna çalarak 3 numaralı aracı ilerlemeye zorlamalıdır",
      "Yeşil ışık yansa bile kavşak içi dolu olduğundan dur çizgisinde beklemelidir",
      "Sol şeride çıkarak kavşak içinde yer açılmasını beklemelidir",
    ],
    dogruIndex: 2,
    aciklama:
      "Yeşil ışık yanıyor olsa bile kavşağı terk etmek mümkün değilse (kavşak içi doluysa) kavşağa girilmez; aksi halde ışık değiştiğinde diğer yönlerin geçişi tamamen kilitlenir.",
    zorluk: "orta",
  },
  {
    id: "sen-38",
    dersId: "trafik",
    konuId: "gecis-ustunlugu",
    metin:
      "Animasyondaki iki şeritli yoğun yolda arkadan siren ve tepe lambaları açık bir ambulans yaklaşmaktadır. 1 ve 2 numaralı araçların yaptığı 'fermuar yöntemi (yaşam koridoru)' nasıl uygulanır?",
    secenekler: [
      "Her iki şeritteki araçlar da en sağ şeride geçerek sol şeridi boşaltır",
      "Sol şeritteki araçlar sola, sağ şeritteki araçlar sağa yanaşarak ortada geçiş koridoru açar",
      "Tüm araçlar bulundukları şeritte ani fren yaparak oldukları yerde durur",
      "Sadece ambulansın tam önündeki araç şerit değiştirir, diğerleri konumunu korur",
    ],
    dogruIndex: 1,
    aciklama:
      "Fermuar yöntemi (yaşam koridoru) ile iki şeritli yollarda sol şerittekiler sola, sağ şerittekiler sağa yanaşarak ortada acil durum araçlarının hızla geçebileceği kesintisiz bir koridor oluşturur.",
    zorluk: "orta",
  },
  {
    id: "sen-39",
    dersId: "trafik",
    konuId: "sollama",
    metin:
      "Animasyonda 1 numaralı araç en sağ şeritten 2 numaralı aracın önüne kırarak sola dönmektedir. Sola dönüş yapacak bir sürücünün kurallara uygun davranışı aşağıdakilerden hangisidir?",
    secenekler: [
      "Sağ şeritte kalıp son anda sol sinyal vererek dar kavisle dönmek",
      "Yerleşim içinde en az 30 m (dışında 150 m) önceden sol şeride geçmek, hızını azaltıp geniş kavisle dönmek",
      "Kavşak merkezine gelip dörtlü flaşör yakarak sola dönmek",
      "Hızını artırarak sol şeritteki aracın önüne geçip dar kavisle dönmek",
    ],
    dogruIndex: 1,
    aciklama:
      "Sola dönüşlerde sürücü, dönüşten önce (yerleşim içinde en az 30 m, dışında 150 m) dönüş yönündeki en sol şeride geçmeli, hızını azaltmalı ve dönüşü geniş kavisle tamamlamalıdır.",
    zorluk: "orta",
  },
  {
    id: "sen-40",
    dersId: "ilkyardim",
    konuId: "iy-olay-yeri",
    metin:
      "Animasyonda arıza/kaza yapan 1 numaralı araç yol kenarında durmuştur. İkincil kazaları önlemek ve olay yeri güvenliğini sağlamak için aşağıdakilerden hangileri yapılmalıdır?\n\nI. Aracın dörtlü ikaz lambalarını yakmak ve kontağı kapatmak\nII. Reflektörü yerleşim içinde en az 30 m, yerleşim dışında en az 150 m geriye yerleştirmek\nIII. Yaralı varsa olay yerinde yangın/patlama riski olmadan derhal araçtan çıkarmak",
    secenekler: [
      "Yalnız I",
      "I ve II",
      "II ve III",
      "I, II ve III",
    ],
    dogruIndex: 1,
    aciklama:
      "Olay yeri güvenliği için dörtlüler yakılır, kontak kapatılır ve reflektör yerleşim içinde en az 30 m, dışında en az 150 m geriye konulur. Ancak III yanlıştır: yangın, patlama gibi hayati tehlike yoksa yaralı omurga hasarı riski nedeniyle araçtan çıkarılmaz.",
    zorluk: "zor",
  },
];
