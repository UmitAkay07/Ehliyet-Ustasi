/**
 * Tuzak notları: cevaplandıktan sonra gösterilen "neden bu şık yanlış?" ve "akılda kalsın" ipuçları.
 *
 * ÖNEMLİ: Uygulama yalnızca `onayli: true` olan notları gösterir. Yeni yazılan ya da üretilen
 * notlar `onayli: false` ile girer; resmî kaynaklarla doğrulandıktan sonra onaylanır:
 *   npm run notlar:liste        → onay bekleyen notları okunabilir listeler
 *   npm run notlar:onayla -- sen-01 sen-02   (ya da --hepsi)
 *
 * `yanlis` anahtarları sorunun ÖZGÜN şık sırasındaki indekstir (arayüz şıkları karıştırsa da).
 * Bu dosya hiçbir şey içe aktarmaz (Node'da doğrudan test edilebilsin diye).
 */

export interface TuzakNotu {
  /** Akılda kalıcı kısa ipucu */
  ipucu?: string;
  /** Yanlış şıkların (özgün indeks) neden yanlış olduğu */
  yanlis?: Record<number, string>;
  /** Yalnızca onaylı notlar uygulamada gösterilir */
  onayli: boolean;
}

export const TUZAK_NOTLARI: Record<string, TuzakNotu> = {
  "sen-01": {
    ipucu: "Dönüş yapan (3) en son geçer; düz gidenlerden sağdaki (2) önce geçer: 2 - 1 - 3.",
    yanlis: {
      0: "2 numaralı araç 1'in sağından geldiği için 1 önce geçemez.",
      1: "3 numaralı araç sola döndüğü için düz giden araçlara yol verir, ilk geçemez.",
      3: "3 numaralı araç dönüş yaptığı için düz giden 1'den önce geçemez.",
    },
    onayli: false,
  },
  "sen-02": {
    ipucu: "Kombine çizgide sürücü kendi tarafındaki çizgiye bakar: kesikse serbest, devamlıysa yasak.",
    yanlis: {
      0: "2 numaralı aracın tarafı devamlı çizgi olduğundan sollama yapması yasaktır.",
      2: "Kural tam tersidir: kesikli taraf (1) geçebilir, devamlı taraf (2) geçemez.",
      3: "Çift devamlı çizgi değil, kombine çizgidir; kesikli taraftaki sürücü uygun şartta geçebilir.",
    },
    onayli: false,
  },
  "sen-03": {
    ipucu: "Çarpılı levha hem duraklamayı hem parkı yasaklar; otobüs durağında 15 m park yasağı vardır.",
    yanlis: {
      0: "Dörtlü flaşör yakmak yasak alanda duraklama veya park izni vermez.",
      1: "Duraklamak ve park etmek yasaktır levhasında sürücü araçta kalsa bile duraklama yapılamaz.",
      3: "Duraklama ve park yasağı gece veya mesai dışı saatlerde de geçerlidir.",
    },
    onayli: false,
  },
  "sen-04": {
    ipucu: "Yaya geçidinde duran aracın yanından geçilmez; sen de durup yayaya yol ver.",
    yanlis: {
      0: "Yaya hangi şeritte olursa olsun durulur; geçitte duran aracın yanından yavaşça da geçilmez.",
      2: "Hız düşürerek de olsa geçitte duran aracın yanından geçilmez; tam durulmalıdır.",
      3: "Işıksız yaya geçitlerinde de ilk geçiş hakkı kesinlikle yayanındır.",
    },
    onayli: false,
  },
  "sen-05": {
    ipucu: "Şerit değişiminde üçü birden şart: ayna-kör nokta, sinyal ve güvenli boşluk.",
    yanlis: {
      0: "Yalnızca ayna kontrolü yetmez; sinyal vermek ve güvenli boşluğu beklemek de zorunludur.",
      1: "Hedef şeritteki 2 numaralı aracın geçişini beklemeden şeride girmek tehlikelidir.",
      2: "Ayna ve kör nokta kontrolü yapılmadan şerit değiştirmek kazaya yol açar.",
    },
    onayli: false,
  },
  "sen-06": {
    ipucu: "Traktör motorlu araçlara yol verir (en son); kalanlardan sağdaki (2) önce geçer: 2 - 3 - 1.",
    yanlis: {
      0: "Lastik tekerlekli traktör diğer motorlu araçlara yol verdiği için ilk geçemez.",
      2: "2 numaralı otomobil 3 numaralı motosikletin sağından geldiği için 2 önce geçer.",
      3: "Traktör (1) motosiklete (3) de yol vermek zorundadır, en son geçer.",
    },
    onayli: false,
  },
  "sen-07": {
    ipucu: "Karşıdan araç görünürse sollamayı zorlama; hız kesip sağ şeride dön.",
    yanlis: {
      0: "Karşıdan araç varken sollamayı zorlamak kafa kafaya çarpışma riski doğurur.",
      1: "Selektör karşıdaki sürücüye yol verme sorumluluğu yüklemez; sollama bırakılmalıdır.",
      3: "Karşı şeritte durmak tehlikeyi büyütür; güvenle kendi şeridine dönülür.",
    },
    onayli: false,
  },
  "sen-08": {
    ipucu: "Geçitten geçen veya geçmek üzere olan yayaya durarak ilk geçiş hakkı verilir.",
    yanlis: {
      0: "Yaya geçide adım atmak üzereyken hız koruyup geçmek kural ihlalidir.",
      2: "Korna çalarak yayayı durdurmaya çalışmak yanlıştır; öncelik yayanındır.",
      3: "Yayanın yolun ortasına gelmesini beklemeden, geçide girerken yol verilmelidir.",
    },
    onayli: false,
  },
  "sen-09": {
    ipucu: "Tali yoldaki (3) en son; ana yolda düz giden (1), sola dönenden (2) önce: 1 - 2 - 3.",
    yanlis: {
      1: "Ana yolda düz giden 1 numaralı araç, sola dönen 2'ye göre önceliklidir.",
      2: "3 numaralı araç tali yolda olduğu için ana yoldakilerden önce geçemez.",
      3: "Tali yoldaki 3, ana yoldaki 2'den de sonra geçmek zorundadır.",
    },
    onayli: false,
  },
  "sen-10": {
    ipucu: "Geçme yasağı olan yerde sollama yapmak kazada doğrudan asli kusurdur.",
    yanlis: {
      0: "Karşıdan gelen kendi şeridindedir; asli kusur, yasak yerde geçme yapan 1 numaralı sürücünündür.",
      1: "Kamyonun sağa yanaşmaması, yasak yerde sollama yapan sürücünün asli kusurunu kaldırmaz.",
      3: "Sinyal vermek ya da çabuk geçmek, yasak yerde sollamayı kurala uygun hâle getirmez.",
    },
    onayli: false,
  },
  "sen-11": {
    ipucu: "Kavşaklara yerleşim içinde 5 m, yerleşim dışında 100 m içinde duraklama/park yasaktır.",
    yanlis: {
      1: "15 metre, durak levhalarının yakınındaki park yasağıdır; yerleşim içi kavşaklarda sınır 5 metredir.",
      2: "Yerleşim içi kavşak bağlantılarında yasak mesafe 25 m değil, 5 metredir.",
      3: "Yerleşim içi kavşaklarda yasak mesafe 5 m, yerleşim dışında ise 100 metredir.",
    },
    onayli: false,
  },
  "sen-12": {
    ipucu: "Yeşilden sonra yanan sarı ışık kapanış uyarısıdır; güvenle durulabiliyorsa durulur.",
    yanlis: {
      0: "Güvenle durabilecekken hızlanmak yanlıştır; kavşağa kırmızı ışıkta girmene yol açabilir.",
      2: "Yaya geçidi üzerinde durulmaz; dur çizgisi gerisinde durulmalıdır.",
      3: "Yaya olmasa bile sarı ışıkta güvenle durulabiliyorsa durmak zorunludur.",
    },
    onayli: false,
  },
  "sen-13": {
    ipucu: "Aynalar kör noktayı göstermez; şerit değiştirmeden omuz üstü kısa kontrol şart.",
    yanlis: {
      0: "İç dikiz aynası yan arka kör noktadaki motosikleti göstermez.",
      2: "Sinyal geçiş hakkı vermez; önce kör nokta ve boşluk kontrol edilmelidir.",
      3: "Aynayı içe çevirmek kör noktayı yok etmez, yalnızca yerini değiştirir; omuz üstünden bakmak gerekir.",
    },
    onayli: false,
  },
  "sen-14": {
    ipucu: "Dönel kavşakta ada içindeki araç, kavşağa yeni giren araçtan önce geçer.",
    yanlis: {
      0: "Dönel kavşakta sağdan gelen değil, kavşak (ada) içindeki araç önceliklidir.",
      2: "Geçiş hakkı hıza göre değil, dönel kavşak içi önceliğine göre belirlenir.",
      3: "Girişe önce ulaşmak hak kazandırmaz; kavşak içindeki araç (1) önceliklidir.",
    },
    onayli: false,
  },
  "sen-15": {
    ipucu: "Çift devamlı çizgi bölünmüş yol gibidir; hiçbir koşulda karşıya geçilmez.",
    yanlis: {
      0: "II. öncül de doğrudur; her iki yön için de çizgiyi geçmek yasaktır.",
      2: "III. öncül yanlıştır; gece veya boş yolda da çift devamlı çizgi aşılamaz.",
      3: "III. öncül yanlıştır; çift devamlı çizgide sollama yasağı 24 saat geçerlidir.",
    },
    onayli: false,
  },
  "sen-16": {
    ipucu: "Engelli park yerine izinsiz parkta normal park cezasının iki katı uygulanır, araç çekilebilir.",
    yanlis: {
      0: "Kısa süreli park için bir istisna yoktur; ceza yine iki kat uygulanır.",
      2: "Sürücü araçta kalsa bile engelli park alanını işgal etmek ihlaldir.",
      3: "Ceza normal park cezasıyla aynı değildir, iki kat uygulanır; araç da kaldırılabilir.",
    },
    onayli: false,
  },
  "sen-17": {
    ipucu: "Okul servisinin DUR ışığı yandığında tüm sürücüler durup çocukları bekler.",
    yanlis: {
      0: "Öğrenciler karşıdan karşıya geçebileceği için karşı şerittekiler de durmalıdır.",
      1: "Görevli olmasa da servisin DUR ışığı durma zorunluluğu getirir.",
      3: "Korna çalarak ilerlemek yasaktır; DUR ışığı sönene kadar beklenir.",
    },
    onayli: false,
  },
  "sen-18": {
    ipucu: "Hızlanma şeridinden otoyola katılan araç, otoyoldaki araçlara yol verir.",
    yanlis: {
      0: "Otoyola katılımda geçiş hakkı katılanın değil, otoyolda seyreden araçlarındır.",
      1: "Hızlanma şeridi durmak için değil, otoyol hızına uyum sağlayıp katılmak içindir.",
      3: "Doğrudan sol şeride atlamak tehlikelidir; önce uygun boşlukta sağ şeride katılınır.",
    },
    onayli: false,
  },
  "sen-19": {
    ipucu: "DUR levhasındaki (2) en son; ana yolda düz giden (1), sola dönenden (3) önce: 1 - 3 - 2.",
    yanlis: {
      0: "2 numaralı araç DUR levhasında olduğu için ana yoldaki 3'ten önce geçemez.",
      1: "Ana yolda düz giden 1 numaralı araç, sola dönen 3'e göre önceliklidir.",
      3: "DUR levhasındaki 2 numaralı araç en son geçmek zorundadır.",
    },
    onayli: false,
  },
  "sen-20": {
    ipucu: "Sollanan araç iç dikiz aynasında tamamen görülünce sağ sinyal verip şeride dön.",
    yanlis: {
      0: "Ön tampon hizasında şeride dönmek sollanan aracın önünü keser ve çarpışmaya yol açar.",
      2: "Sol şeritte gereksiz yere uzun süre kalmak trafiği aksatır.",
      3: "Dönüş zamanı diğer sürücünün selektörüne değil, aracın iç dikiz aynasında tamamen görülmesine göre belirlenir.",
    },
    onayli: false,
  },
};

/** Uygulamada gösterilecek not (yalnızca onaylı olanlar) */
export function gorunenNot(soruId: string): TuzakNotu | undefined {
  const not = TUZAK_NOTLARI[soruId];
  return not && not.onayli ? not : undefined;
}
