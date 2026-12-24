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
      "Her iki yöndeki araçlar da yol boşsa öndeki aracı geçebilir",
      "Yalnızca 1 numaralı araç öndeki aracı geçebilir",
      "Yalnızca 2 numaralı araç öndeki aracı geçebilir",
      "Çift çizgi olduğu için iki yönde de geçmek yasaktır",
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
      "Dörtlüler yakılırsa 5 dakikaya kadar beklenebilir",
      "Sürücü araçtan inmezse yolcu indirmek için duraklanabilir",
      "Hem duraklamak hem de park etmek yasaktır",
      "Gece saatlerinde kısa süreli park edilebilir",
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
      "Yaya kendi şeridine gelmediği için yavaşça geçebilir",
      "Duran aracı geçmemeli, o da durup yayaya yol vermelidir",
      "Hızını 30 km/s'nin altına düşürürse geçebilir",
      "Geçitte ışık bulunmadığı için geçiş hakkı kendisindedir",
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
      "Vites küçültüp gaza basarak geçişi hızla tamamlamalıdır",
      "Selektör yaparak karşıdaki aracın kenara çekilmesini istemelidir",
      "Geçişten vazgeçip yavaşlayarak sağ şeride dönmelidir",
      "Karşı şeritte durup diğer aracın yanından geçmesini beklemelidir",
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
      "Yaya yola inmediği için aynı hızla geçebilir",
      "Yavaşlayıp durmalı ve yayaya yol vermelidir",
      "Kısa korna çalıp yayanın beklemesini sağlamalıdır",
      "Yaya yolun ortasına ulaşırsa durmalıdır",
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
      "Karşıdan gelen araç yavaşlamadığı için olası kazada o asli kusurlu olur",
      "Kamyon sağa yanaşmadığı için kusur iki sürücü arasında eşit paylaşılır",
      "Yasak yerde geçme yaptığı için olası kazada asli kusurlu sayılır",
      "Sinyal verip kısa sürede geçerse olası kazada asli kusurlu sayılmaz",
    ],
    dogruIndex: 2,
    aciklama:
      "Geçme yasağı olan yerde öndeki aracı geçmek, trafik kazalarında asli kusur sayılan hâllerdendir. Levha ve devamlı çizgi bu yasağı bildirir.",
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
      "Kırmızı henüz yanmadığı için hızlanıp kavşağı geçmelidir",
      "Dur çizgisinin gerisinde durmalıdır",
      "Dörtlülerini yakıp yaya geçidinin üstünde durmalıdır",
      "Yalnızca geçitte yaya varsa durmalı, yoksa devam etmelidir",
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
      "Yalnızca iç dikiz aynasına bakıp şerit değiştirmek",
      "Aynalara ek olarak omuz üstünden kör noktaya bakmak",
      "Sinyal verdikten hemen sonra şeride geçmek",
      "Yan aynayı motosikleti gösterecek kadar içe çevirmek",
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
      "Kavşağa sağdan yaklaştığı için 2 numaralı aracındır",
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
      "15 dakikadan kısa sürerse uyarı yapılır, ceza yazılmaz",
      "Park cezası iki kat artırılır ve araç kaldırılabilir",
      "Sürücü araçta bekliyorsa ceza uygulanmaz",
      "Normal park cezası yazılır, araç kaldırılmaz",
    ],
    dogruIndex: 1,
    aciklama:
      "Engellilerin araçları için ayrılmış yere park edilirse para cezası iki kat artırılır ve araç trafik zabıtasınca kaldırılabilir.",
    zorluk: "orta",
  },
  {
    id: "sen-17",
    dersId: "trafik",
    konuId: "yaya-gecit",
    metin:
      "Animasyonda 'DUR' ışığı yanan 1 numaralı okul servisi öğrenci indirirken 2 numaralı araç geçide yaklaşmaktadır. 2 numaralı sürücü nasıl davranmalıdır?",
    secenekler: [
      "Karşı şeritte olduğu için yavaşlayıp kendi şeridinden geçebilir",
      "Yalnızca okul geçidi görevlisi işaret verirse durması gerekir",
      "Durmalı ve servisin 'DUR' ışığı sönene kadar beklemelidir",
      "Yolda öğrenci görünmüyorsa korna çalıp dikkatle geçebilir",
    ],
    dogruIndex: 2,
    aciklama:
      "Okul taşıtı \"DUR\" işaretini yaktığında, karşı yönden gelenler dahil bütün araçların durması zorunludur.",
    zorluk: "kolay",
  },
  {
    id: "sen-18",
    dersId: "trafik",
    konuId: "hiz-kurallari",
    metin:
      "Animasyonda 3 numaralı araç hızlanma şeridinden otoyola katılmaktadır. Otoyola katılım sırasında 3 numaralı sürücü için hangisi doğrudur?",
    secenekler: [
      "Sağdan katıldığı için otoyoldaki araçlar ona yol vermelidir",
      "Hızlanma şeridinin sonunda durup yolun boşalmasını beklemelidir",
      "Hızını trafiğe uydurup otoyoldaki araçlara yol vererek katılmalıdır",
      "Doğrudan sol şeride geçip sağ şeridi arkadan gelenlere bırakmalıdır",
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
      "2 numaralı aracın ön tamponu geçilir geçilmez",
      "2 numaralı araç iç dikiz aynasında tamamen görülünce",
      "Sol şeritte en az 500 metre daha gidildikten sonra",
      "2 numaralı araç selektörle işaret verdiğinde",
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
      "Geçiş üstünlüğü olan araçlar karşılaşınca cankurtaran itfaiyeden önce geçer; ikisi de görev hâlinde olduğundan otomobil her ikisine yol verir. Doğru sıra: 1 - 2 - 3.",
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
      "Yolun trafiğe kapanmak üzere olduğunu",
      "Işığın arızalı olduğunu, dikkatle geçilebileceğini",
      "Yolun açılmak üzere olduğunu, hazırlanılması gerektiğini",
      "Yalnızca sağa dönüşlerin serbest bırakıldığını",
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
      "İki araç da durmalı, sağdan gelen önce geçmelidir",
      "1 durup yol vermeli, 2 yavaşlayıp dikkatle geçmelidir",
      "2 durup yol vermeli, 1 yavaşlayıp dikkatle geçmelidir",
      "Kavşak kontrolsüz sayılır, iki sürücü de yalnızca sağdan gelene yol verir",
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
      "Yeşil ok yandığı için karşıdan araç yoksa düz geçebilir",
      "Kavşak boşsa yavaşlayarak düz geçebilir",
      "Dur çizgisinde beklemelidir",
      "Sola dönmek zorundadır, sinyal verip dönmelidir",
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
      "Yalnız 1 ve 2 numaralı araçlar",
      "Yalnız 3 ve 4 numaralı araçlar",
      "Bütün araçlar yavaşlayarak geçebilir",
      "Yalnızca sağa dönecek araçlar",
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
      "Yalnızca sağdan gelenlerin duracağını",
      "Yolun bütün yönlere kapanmak üzere olduğunu",
      "Trafiğin hızlanması gerektiğini",
      "Yalnızca sola dönüşlerin serbest olduğunu",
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
      "Tren görünmüyorsa bariyer inmeden geçebilir",
      "Bariyerin açık kalan yanından geçebilir",
      "Bariyer açılıp ışık sönene kadar beklemelidir",
      "Sesli uyarı yoksa durup kontrol ederek geçebilir",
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
      "Uzun farları açık tutmalı, yan yana gelince kapatmalıdır",
      "Yakını gösteren (kısa) farlara geçmelidir",
      "Farları kapatıp park lambalarıyla geçmelidir",
      "Uzun farlara ek olarak sis farlarını yakmalıdır",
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
      "Yalnızca karşıdan gelen sürücüyü etkiler, öndekini etkilemez",
      "Öndeki sürücünün gözünü aynalardan kamaştırır",
      "Şehir içinde yasaktır, şehirler arası yolda sakıncası yoktur",
      "Öndeki araç hızlanmadıkça sakıncası yoktur",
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
      "Azami hızla gidiyorsa sol şeridi sürekli kullanabilir",
      "Sol şerit sürekli işgal edilemez, sağa geçmelidir",
      "Arkadaki araç onu sağdan geçmek zorundadır",
      "Sol şeridi sürekli kullanma yasağı yalnız ağır taşıtlar içindir",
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
      "Animasyondaki kavşakta 1 numaralı otomobil sağa dönmek isterken, sağ yanından 2 numaralı motosiklet düz devam etmektedir. İlk geçiş hakkı hangisinindir?",
    secenekler: [
      "Daha büyük araç olduğu için 1 numaralı aracındır",
      "Sinyalini önce yaktığı için 1 numaralı aracındır",
      "Düz gittiği için 2 numaralı motosikletindir",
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
      "Karayolunda giden 1 numaralı araca",
      "Kontrolsüz kavşak sayıldığı için önce gelene",
      "Sinyalini önce yakan araca",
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
      "Eğimsiz dar yolda aksine işaret yoksa otomobil, minibüs, kamyonet, otobüs, kamyon, arazi taşıtı, lastik tekerlekli traktör, iş makinesi sırasında önce yazılana sonra yazılan yol verir. Kamyon (2), otomobile (1) yol verir.",
    zorluk: "zor",
  },
  {
    id: "sen-36",
    dersId: "trafik",
    konuId: "gecis-ustunlugu",
    metin:
      "Animasyondaki eğimli ve iki aracın yan yana geçemeyeceği dar yolda 1 numaralı araç yokuş çıkmakta, 2 numaralı araç ise yokuş inmektedir. Aksine bir işaret yoksa geçiş hakkı kime aittir?",
    secenekler: [
      "Fren mesafesi uzun olduğu için inen 2 numaralı araca",
      "Yokuş çıkan 1 numaralı araca",
      "Daha geniş olan araca",
      "Hiçbirine, ikisi de geri gitmelidir",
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
      "Yeşil yandığı için kavşağa girip 3 numaralı aracın arkasında beklemelidir",
      "Kornayla 3 numaralı aracı ilerlemesi için uyarmalıdır",
      "Kavşak boşalana kadar dur çizgisinde beklemelidir",
      "Sol şeride çıkıp kavşağı oradan geçmelidir",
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
      "Animasyondaki iki şeritli yoğun yolda arkadan siren ve tepe lambaları açık bir ambulans yaklaşmaktadır. Araçlar ambulansa yol açmak için nasıl yanaşmalıdır?",
    secenekler: [
      "Her iki şeritteki araçlar da en sağa geçerek sol şeridi boşaltmalıdır",
      "Sol şerittekiler sola, sağ şerittekiler sağa yanaşmalıdır",
      "Bütün araçlar bulundukları yerde ani fren yapıp durmalıdır",
      "Yalnızca ambulansın önündeki araç şerit değiştirmelidir",
    ],
    dogruIndex: 1,
    aciklama:
      "Sol şerittekiler sola, sağ şerittekiler sağa yanaşınca ortada ambulansın durmadan geçebileceği bir koridor (yaşam koridoru / fermuar yöntemi) açılır.",
    zorluk: "orta",
  },
  {
    id: "sen-39",
    dersId: "trafik",
    konuId: "sollama",
    metin:
      "Animasyonda 1 numaralı araç en sağ şeritten 2 numaralı aracın önüne kırarak sola dönmektedir. Sola dönüş yapacak bir sürücünün kurallara uygun davranışı aşağıdakilerden hangisidir?",
    secenekler: [
      "Sağ şeritte kalıp son anda sol sinyal vererek dönmek",
      "Önceden sol şeride geçip yavaşlayarak geniş kavisle dönmek",
      "Kavşağın ortasında dörtlüleri yakıp dar kavisle dönmek",
      "Hızlanıp sol şeritteki aracın önüne geçerek dönmek",
    ],
    dogruIndex: 1,
    aciklama:
      "Sola dönecek sürücü sinyal verip en sola önceden geçer; kavşağa yerleşim yerinde 30, dışında 150 metre kala şerit değiştirmek yasaktır. Hızını azaltır, geniş kavisle döner.",
    zorluk: "orta",
  },
  {
    id: "sen-40",
    dersId: "ilkyardim",
    konuId: "iy-olay-yeri",
    metin:
      "Animasyonda arıza/kaza yapan 1 numaralı araç yol kenarında durmuştur. İkincil kazaları önlemek ve olay yeri güvenliğini sağlamak için aşağıdakilerden hangileri yapılmalıdır?\n\nI. Aracın dörtlü ikaz lambalarını yakmak ve kontağı kapatmak\nII. Reflektörü diğer sürücülerin en az 150 metreden görebileceği şekilde yerleştirmek\nIII. Yaralı varsa olay yerinde yangın/patlama riski olmadan derhal araçtan çıkarmak",
    secenekler: [
      "Yalnız I",
      "I ve II",
      "II ve III",
      "I, II ve III",
    ],
    dogruIndex: 1,
    aciklama:
      "Olay yeri güvenliği için dörtlüler yakılır, kontak kapatılır ve reflektör diğer sürücülerin en az 150 m'den görebileceği şekilde konulur. III yanlıştır: yangın veya patlama gibi hayati tehlike yoksa yaralı, omurga hasarı riski nedeniyle araçtan çıkarılmaz.",
    zorluk: "zor",
  },
];
