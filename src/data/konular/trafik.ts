import type { Konu } from "@/types";

export const TRAFIK_KONULARI: Konu[] = [
  {
    id: "trafik-kavramlar",
    dersId: "trafik",
    baslik: "Trafik ve Karayolu Temel Kavramları",
    ozet:
      "KTK tanımları: karayolu, platform, banket, şerit, otoyol, sürücü-şoför ayrımı, gabari ve taşıma sınırı.",
    ikon: "map",
    okumaSuresiDk: 9,
    kapakGorsel: "yol-kesit",
    bolumler: [
      {
        baslik: "Trafik, Karayolu ve Platform Yapısı",
        metin:
          "2918 sayılı Karayolları Trafik Kanunu'na (KTK) göre trafik; yayaların, hayvanların ve araçların karayolları üzerindeki hâl ve hareketleridir. Karayolu ise trafik için kamunun yararlanmasına açık olan arazi şeridi, köprüler ve alanların bütünüdür (yaya kaldırımları ve banketler de karayoluna dâhildir).\n\nPlatform, karayolunun taşıt yolu (kaplama) ile yaya yolu (kaldırım) veya banketlerden oluşan bölümüdür. Banket, yaya yolu ayrılmamış karayolunda taşıt yolu kenarı ile şev başı veya hendek iç üst kenarı arasında kalan, olağan olarak yayaların ve hayvanların kullanacağı, zorunlu hâllerde araçların da faydalanabileceği kısımdır. Şerit ise taşıtların bir dizi hâlinde güvenle seyredebilmeleri için taşıt yolunun çizgilerle ayrılmış her bir bölümüdür.",
        gorsel: "yol-kesit",
        egitmenNotu:
          "Platform kelimesini duyunca aklına hemen şu denklem gelsin: Platform = Taşıt Yolu + Banket (veya Kaldırım). Sınavda bu tanım doğrudan sorulur!",
      },
      {
        baslik: "Yol Türleri: Bölünmüş Yol, Otoyol, Ana Yol ve Tali Yol",
        metin:
          "Bölünmüş karayolu, bir yöndeki trafiğe ait taşıt yolunun bir ayırıcı (refüj, bariyer veya çift devamlı çizgi) ile diğer taşıt yolundan ayrılmasıyla oluşan yoldur. Bölünmüş yolda karşı şeride geçmek kesinlikle yasaktır.\n\nErişme kontrollü karayolu (otoyol), özellikle transit trafiğe tahsis edilmiş, belirli yerler ve şartlar dışında giriş-çıkışın yasaklandığı yoldur. Otoyollara yayalar, hayvanlar, motorsuz taşıtlar (bisiklet, at arabası), lastik tekerlekli traktörler (LTT) ve iş makineleri giremez (iş makinesi yalnızca yolu işleten kuruluşun izniyle girebilir).\n\nAna yol, ana trafiğe açık olan ve bunu kesen karayolundaki trafiğin bu yolu geçerken veya bu yola girerken ilk geçiş hakkını vermesi gereken yoldur. Tali yol ise genel olarak üzerindeki trafik yoğunluğu bakımından bağlandığı yoldan daha az önemde olan yoldur. Geçiş yolu ise araçların bir mülke (ev, garaj, akaryakıt istasyonu) girip çıkması için yapılmış olan yolun karayoluna bağlanan kısmıdır.",
        sinavTuzagi:
          "Otoyollarda duraklamak, park etmek, geri gitmek ve U dönüşü yapmak kesinlikle yasaktır. Zorunlu arıza hâlinde araç yalnızca sağ emniyet şeridine çekilir.",
      },
      {
        baslik: "Kavşak, Hemzemin Geçit ve Durma-Duraklama-Park Farkı",
        metin:
          "Kavşak, iki veya daha fazla karayolunun kesişmesi veya birleşmesiyle oluşan ortak alandır. Hemzemin geçit, karayolu ile demir yolunun aynı seviyede kesiştiği bariyerli veya bariyersiz geçittir.\n\nTrafikte aracın durdurulması üç ayrı kavramla tanımlanır:\n• Durma: Trafik zorunlulukları (kırmızı ışık, trafik polisi işareti, önümüzdeki aracın durması) sebebiyle aracın durdurulmasıdır.\n• Duraklama: Trafik zorunluluğu dışında; yolcu indirip bindirme, eşya yükleyip boşaltma veya bekleme amacıyla aracın en fazla 5 dakika süreyle durdurulmasıdır.\n• Park Etme: Araçların durma ve duraklama hâlleri dışında (5 dakikayı aşan veya sürücünün araçtan ayrıldığı) genel olarak bırakılmasıdır.",
      },
      {
        baslik: "Sürücü-Şoför, Taşıt-Araç ve Moped-Motosiklet Ayrımı",
        metin:
          "Sürücü, karayolunda motorlu veya motorsuz bir aracı veya taşıtı sevk ve idare eden kişidir. Şoför ise karayolunda ticari olarak tescil edilmiş bir motorlu taşıtı süren kişidir (her şoför sürücüdür ama her hususi araç sürücüsü şoför değildir).\n\nAraç, karayolunda kullanılabilen motorlu, motorsuz ve özel amaçlı taşıtlar ile iş makineleri ve traktörlerin genel adıdır. Taşıt ise karayolunda insan, hayvan ve yük taşımaya yarayan araçlardır.\n\nMoped (motorlu bisiklet), azami hızı saatte 45 km'yi ve silindir hacmi 50 cc'yi (elektriklide 4 kW) geçmeyen iki veya üç tekerlekli araçtır. Bu değerleri aşan iki/üç tekerlekli motorlu araçlar ise motosiklet sınıfına girer.",
        tablo: {
          baslik: "Sınavda En Çok Karıştırılan KTK Kavramları",
          kolonlar: ["Kavram", "Doğru KTK Tanımı"],
          satirlar: [
            ["Sürücü / Şoför", "Sürücü her aracı süren; şoför ticari aracı sürendir."],
            ["Gabari", "Araçların yüklü veya yüksüz uzunluk, genişlik ve yükseklik ölçüsü."],
            ["Taşıma Sınırı (Kapasite)", "Bir aracın güvenle taşıyabileceği en çok yük ağırlığı veya yolcu sayısı."],
            ["Dingil Ağırlığı", "Aynı dingile bağlı tekerleklerden karayolu yapısına aktarılan ağırlık."],
            ["Azami Ağırlık", "Taşıtın güvenle taşıyabileceği yükle birlikte en fazla toplam ağırlığı."],
          ],
        },
        egitmenNotu:
          "Gabari = BOYUT (metre), Taşıma Sınırı (Kapasite) = AĞIRLIK / YOLCU (kg veya kişi). Bu iki kavram MEB sınavında neredeyse her dönem sorulur!",
      },
    ],
    anahtarNoktalar: [
      "Platform = Taşıt yolu + banketler (veya yaya kaldırımı).",
      "Otoyola yaya, hayvan, bisiklet, traktör (LTT) ve iş makinesi giremez.",
      "Durma trafik zorunluluğudur; duraklama en fazla 5 dk'dır; 5 dk'yı aşarsa park sayılır.",
      "Şoför yalnızca ticari olarak tescil edilmiş aracı süren kişidir.",
      "Gabari araçların boyut (yükseklik/genişlik/uzunluk) sınırı; kapasite ise yük/yolcu ağırlık sınırıdır.",
      "Moped en fazla 50 cc ve 45 km/s hızla sınırlıdır; üstü motosiklettir.",
    ],
  },
  {
    id: "trafik-isaretleri",
    dersId: "trafik",
    baslik: "Trafik İşaret Levhaları ve Trafik Polisi İşaretleri",
    ozet:
      "5 temel levha grubunun şekil-renk mantığı ile trafik polisinin gündüz ve gece el-kol hareketleri.",
    ikon: "warning",
    okumaSuresiDk: 10,
    kapakGorsel: "levha-sekilleri",
    bolumler: [
      {
        baslik: "Trafik Levhalarının 5 Temel Grubu (Şekil ve Renk Dili)",
        metin:
          "Trafik levhaları, sürücünün yüksek hızda dahi saniyeler içinde anlamını kavrayabilmesi için uluslararası şekil ve renk kodlarıyla tasarlanmıştır:\n\n1. Tehlike Uyarı İşaretleri (T Grubu): Kırmızı çerçeveli, beyaz zeminli eşkenar üçgenlerdir. İlerideki yol tehlikesini (viraj, kasis, kaygan yol, yaya/okul geçidi, kontrolsüz kavşak, hemzemin geçit) önceden bildirir. Görüldüğünde hız azaltılır, sollama yapılmaz, dikkat artırılır.\n2. Trafik Tanzim İşaretleri (TT Grubu): Kırmızı çerçeveli daireler yasak ve kısıtlamaları (hız sınırı, girilmez, sola dönülmez, sollama yasak) bildirir. İstisna olarak DUR (kırmızı sekizgen), YOL VER (ters üçgen) ve ANA YOL (sarı eşkenar dörtgen) de bu gruptadır.\n3. Mecburiyet İşaretleri: Mavi zeminli dairelerdir; zorunlu yönü (sağa mecburi yön, ileriden sola, yaya yolu, zincir takmak mecburidir) belirtir.\n4. Bilgi İşaretleri (B Grubu): Kare veya dikdörtgen levhalardır. Mavi zemin devlet yolu/şehir içi, yeşil zemin otoyol, kahverengi zemin turistik yer, sarı zemin ise yol yapım/onarım bilgisini verir.\n5. Duraklama ve Park İşaretleri (P Grubu): Mavi zeminli kırmızı kenarlı dairelerde tek çapraz çizgi 'Park Etmek Yasak', çift çapraz (X) ise 'Duraklamak ve Park Etmek Yasak' demektir.",
        gorsel: "levha-sekilleri",
        sinavTuzagi:
          "'Girişi Olmayan Yol' (kırmızı daire içinde beyaz yatay çubuk) tek yönlü yola ters yönden girmeyi yasaklar; 'Taşıt Trafiğine Kapalı Yol' (içi boş kırmızı çerçeveli beyaz daire) ise her iki yönden tüm taşıt girişini yasaklar. İkisini karıştırma!",
      },
      {
        baslik: "Trafik Görevlisinin (Polis) Gündüz El-Kol İşaretleri",
        metin:
          "Trafik görevlisinin işaretleri; trafik ışığı, levha ve yol çizgilerinin tamamından üstündür. Yeşil ışık yanıyor olsa bile trafik polisi dur işareti veriyorsa mutlaka durulur.\n\n• Kollar iki yana açık (veya tek kol yana uzatılmış): Görevlinin OMUZ HİZASINDAKİ (kollarının gösterdiği yöndeki) trafik GEÇER; görevlinin ÖN VE ARKA CEPHESİNDEKİ araçlar DURUR.\n• Bir kol yukarı dikey kaldırılmış: BÜTÜN YÖNLERDEKİ trafik durur (kavşaktaki araçlar kavşağı boşaltır, bekleyenler harekete hazırlanır).\n• Bir kol yatay olarak aşağı-yukarı sallanıyor: Trafiği YAVAŞLATMA işaretidir.\n• Bir kol dirsekten bükülerek kendine doğru hızlıca çekiliyor: Trafiği HIZLANDIRMA işaretidir.\n• Sağ veya sol kolun işaret ettiği yöne ve avuç içi sürücüye dönük olarak yan tarafa yönlendirme: Aracı sağa/sola yanaştırıp DURDURMA işaretidir.",
        gorsel: "polis-isaretleri",
        egitmenNotu:
          "Altın kural: Polisin kolları omuzlarını birleştiren çizgi boyunca trafiğe AÇIKTIR. Yüzünü veya sırtını görüyorsan mutlaka DUR!",
      },
      {
        baslik: "Trafik Görevlisinin Gece Işıklı Çubuk İşaretleri",
        metin:
          "Gece veya görüşün yetersiz olduğu durumlarda trafik görevlisi ışıklı işaret çubuğu kullanır:\n• Işıklı çubuk baş hizasından sağa-sola 45 derecelik yay çizerek sallanıyorsa: GEÇ işareti.\n• Işıklı çubuk göğüs/omuz hizasında yere dikey olarak 45 derecelik açıyla aşağı-yukarı hareket ettiriliyorsa: DUR işareti.\n• Işıklı çubukla belirli bir yöne dönüş dairesi çiziliyorsa: O yöne DÖNÜŞ işareti.",
        tablo: {
          baslik: "Trafik Polisi İşaretleri Hızlı Özet",
          kolonlar: ["Hareket", "Trafikteki Anlamı"],
          satirlar: [
            ["İki kol yana açık", "Omuz yönü GEÇER · Ön ve arka cephe DURUR"],
            ["Tek kol havada", "Bütün yönler DURUR (kavşak boşaltılır)"],
            ["Kol aşağı-yukarı", "Trafiği YAVAŞLAT"],
            ["Kol kendine çekilir", "Trafiği HIZLANDIR"],
            ["Gece 45° yay (yatay)", "GEÇ işareti (dikey hareket: DUR)"],
          ],
        },
      },
    ],
    anahtarNoktalar: [
      "Öncelik sırası: Trafik Polisi > Işıklı İşaret > Trafik Levhası > Yer İşaretlemesi.",
      "Üçgen = Tehlike uyarısı; Kırmızı daire = Yasak/kısıt; Mavi daire = Mecburiyet; Kare/dikdörtgen = Bilgi.",
      "Sekizgen = DUR, Ters üçgen = YOL VER, Sarı eşkenar dörtgen = ANA YOL.",
      "Polisin omuz yönündeki araçlar geçer, ön ve arka cephesindeki araçlar durur.",
      "Polis tek kolunu havaya kaldırdığında tüm yönlerdeki trafik durur.",
      "P grubunda tek çizgi park yasak, X (çift çizgi) hem duraklama hem park yasak demektir.",
    ],
  },
  {
    id: "yer-isaretlemeleri",
    dersId: "trafik",
    baslik: "Yer İşaretlemeleri ve Yol Çizgileri",
    ozet:
      "Kesik, devamlı, çift devamlı yol çizgileri, taralı alanlar, yavaşlama çizgileri ve kenar çizgileri.",
    ikon: "git-commit",
    okumaSuresiDk: 8,
    kapakGorsel: "yol-cizgileri",
    bolumler: [
      {
        baslik: "Şerit Ayırıcı Çizgiler: Kesik, Devamlı ve Çift Devamlı",
        metin:
          "Taşıt yolu üzerine boyanan çizgiler, sürücüye şerit disiplinini ve sollama izinlerini anlık olarak bildirir:\n\n• Kesik Yol Çizgisi: Kurallara uymak, görüş ve karşı şeridin boş olmasından emin olmak şartıyla öndeki araç geçilebilir (sollama yapılabilir) ve şerit değiştirilebilir.\n• Devamlı Yol Çizgisi: Hiçbir sebeple bu çizginin üzerinden geçilemez, şerit değiştirilemez ve öndeki araç sollanamaz. Genellikle viraj, tepe üstü, kavşak ve yaya geçidi yaklaşımlarında bulunur.\n• Kesik ve Devamlı Çizgi Yan Yana: Sürücü yalnızca KENDİ ŞERİDİNE EN YAKIN olan çizgiye göre hareket eder. Kendi tarafındaki kesikse geçebilir, devamlıysa geçemez.\n• Çift Devamlı (Yan Yana İki Devamlı) Çizgi: Taşıt yolunu BÖLÜNMÜŞ YOL durumuna getirir. Her iki yönden gelen araçların da bu çizgilerin soluna geçmesi kesinlikle yasaktır.",
        gorsel: "yol-cizgileri",
        sinavTuzagi:
          "MEB'in en sevdiği sorulardan biri: 'Yan yana iki devamlı çizgi ne anlama gelir?' Cevap: Yolu BÖLÜNMÜŞ YOL durumuna getirir, hiçbir yön karşı şeride geçemez!",
      },
      {
        baslik: "Taralı Alanlar, Yavaşlama Çizgileri ve Kenar Çizgileri",
        metin:
          "• Taralı Alanlar (Çapraz Çizgili Bölgeler): Yol ayrım, kavşak veya ada başlarında bulunan çapraz taralı alanlara araçla girmek, duraklamak ve park etmek kesinlikle yasaktır.\n• Yavaşlama Uyarı Çizgileri: Otoyol çıkışları, gişeler veya tehlikeli virajlar öncesinde yola enine çizilen ve ilerledikçe aralıkları sıklaşan beyaz çizgilerdir. Sürücüye hızını düşürmesi gerektiğini görsel ve titreşimle hatırlatır.\n• Sarı Kenar Çizgileri: Kaldırım veya yol kenarındaki devamlı sarı çizgi duraklama ve park etmenin yasak olduğunu; kesik sarı çizgi ise park etmenin yasak, kısa süreli duraklamanın (5 dk) serbest olduğunu gösterir.\n• Tırmanma Şeridi: Dik yokuşlarda ağır ve yavaş araçların sağdan çıkması, hızlı araçların orta şeritten geçmesi için ayrılan ek şerittir. Orta şerit sürekli işgal edilmez, yalnızca geçiş için kullanılır.",
        egitmenNotu:
          "Taralı alanları asfaltın üzerinde örülü bir duvar gibi düşün: ne kestirme için üzerinden geçilir ne de beklemek için üzerine çıkılır.",
      },
      {
        baslik: "Dur Çizgisi, Yön Okları ve Kasisler",
        metin:
          "• Dur Çizgisi: Işıklı veya DUR levhalı kavşaklarda aracın ön tamponunun geçmemesi gereken kalın beyaz enine çizgidir. Yaya geçidinden önce çizilir.\n• Yön Okları: Şeride çizilen düz, sağa veya sola oklar o şeritten yalnızca okun gösterdiği yöne gidileceğini belirtir. Kavşağa yaklaşmadan (kesik çizgi varken) doğru şeride geçilmelidir.\n• Hız Kesici Kasisler: Okul, hastane ve yaya yoğunluğu olan bölgelerde hızı düşürmek için yerleştirilir. Kasislere yaklaşırken önceden frenle yavaşlanır; kasis üzerinden geçerken fren bırakılarak süspansiyon korunur.",
      },
    ],
    anahtarNoktalar: [
      "Kesik çizgi: uygunsa sollama serbest · Devamlı çizgi: şerit değiştirme ve sollama yasak.",
      "Kesik + devamlı yan yana ise kendi aracına yakın olan çizgiye uyulur.",
      "Çift devamlı çizgi yolu bölünmüş yol durumuna getirir; karşıya geçilmez.",
      "Taralı alanlara girilmez, duraklanmaz ve park edilmez.",
      "Enine sıklaşan çizgiler yavaşlama uyarı çizgileridir.",
      "Sarı devamlı kenar çizgisi duraklama/park yasağını bildirir.",
    ],
  },
  {
    id: "isikli-isaretler",
    dersId: "trafik",
    baslik: "Işıklı Trafik İşaretleri ve Fasılalı Işıklar",
    ozet:
      "Kırmızı, kırmızı+sarı, yeşil, sarı ışıkların anlamı; fasılalı kırmızı-sarı ile oklu ışık kuralları.",
    ikon: "radio-button-on",
    okumaSuresiDk: 7,
    kapakGorsel: "isik-sirasi",
    bolumler: [
      {
        baslik: "Standart Işık Döngüsü ve Renklerin KTK Anlamları",
        metin:
          "Işıklı trafik işaret cihazlarında standart sıralama yukarıdan aşağıya Kırmızı → Sarı → Yeşil biçimindedir:\n\n• Kırmızı Işık: Yolun trafiğe kapalı olduğunu bildirir. Araç, dur çizgisinin (yoksa yaya geçidinin veya kavşak girişinin) gerisinde tamamen durur.\n• Kırmızı ile Birlikte Yanan Sarı Işık: Yolun trafiğe açılmak üzere (yeşil yanmak üzere) olduğunu bildirir. Sürücü harekete hazırlanır ancak yeşil yanmadan kavşağa girmez.\n• Yeşil Işık: Yolun trafiğe açık olduğunu bildirir. Sürücü, kavşak içinde kalmış araç veya yaya yoksa yoluna devam eder.\n• Yeşilden Sonra Tek Başına Yanan Sarı Işık: Yolun trafiğe kapanmak üzere (kırmızı yanmak üzere) olduğunu bildirir. Güvenle durabilecek mesafedeysen durulur; kavşak içindeysen veya ani fren arkadan çarpma tehlikesi yaratacaksa dikkatle geçilerek kavşak boşaltılır.",
        gorsel: "isik-sirasi",
        sinavTuzagi:
          "'Kırmızı + Sarı birlikte yanıyorsa ne anlama gelir?' sorusu MEB klasiğidir: Yol trafiğe AÇILMAK üzeredir (harekete hazırlanılır). Tek başına sarı ise kapanmak üzeredir!",
      },
      {
        baslik: "Fasılalı (Yanıp Sönen) Kırmızı ve Sarı Işıklar",
        metin:
          "Gece geç saatlerde veya düşük yoğunluklu kavşaklarda trafik lambaları yanıp sönen (fasılalı) moda geçebilir. Bu iki ışığın anlamı trafik levhalarıyla birebir eşdeğerdir:\n\n• Fasılalı Yanıp Sönen Kırmızı Işık: 'DUR' (sekizgen) trafik levhası ile aynı anlamdadır. Sürücü MUTLAKA tam olarak durmak, yolu kontrol etmek ve ilk geçiş hakkını diğer yoldaki araçlara verdikten sonra güvenli olduğunda geçmek zorundadır.\n• Fasılalı Yanıp Sönen Sarı Işık: 'YOL VER' (ters üçgen) trafik levhası ile aynı anlamdadır. Bu yerin yavaş ve dikkatli geçilmesini bildirir; tam durma zorunlu değildir ancak tehlike varsa durulur.",
        egitmenNotu:
          "Kolay kodlama: Fasılalı KIRMIZI = DUR (Kırmızı durdurur), Fasılalı SARI = YOL VER (Sarı uyarır ve yavaşlatır)!",
      },
      {
        baslik: "Oklu Işıklar, Sesli Uyarılar ve Arızalı Işıklar",
        metin:
          "• Işıklı Oklar: Yalnızca okun gösterdiği yöne dönecek araçlar için geçerlidir. Düz geçişe kırmızı yanarken sağa/sola yeşil ok yanıyorsa o yöne dönülebilir; ancak dönüş yönündeki yaya geçidinde yeşil ışık alan yayalara ilk geçiş hakkı verilir.\n• Yeşil Işıkta Kavşağı Tıkama Yasağı: Yeşil ışık yansa dahi önümüzdeki trafik sıkışıksa ve kavşak ortasında kalma riski varsa kavşağa girilmez.\n• Trafik Işığı Arızalı/Sönükse: Sürücü sıradaki yetkiye bakar: varsa trafik levhalarına (DUR / YOL VER), levha da yoksa kontrolsüz kavşak (sağdan gelen) kurallarına göre dikkatle geçer.",
      },
    ],
    anahtarNoktalar: [
      "Kırmızı + Sarı birlikte = yeşil yanmak üzere (harekete hazırlan).",
      "Tek başına Sarı = kırmızı yanmak üzere (durabiliyorsan dur).",
      "Fasılalı Kırmızı = DUR levhası (mutlaka dur, kontrol et, sonra geç).",
      "Fasılalı Sarı = YOL VER levhası (yavaşla ve dikkatli geç).",
      "Yeşil ışık yanıyor olsa da trafik polisi dur derse durulur; kavşak sıkışıksa kavşağa girilmez.",
    ],
  },
  {
    id: "gecis-ustunlugu",
    dersId: "trafik",
    baslik: "Geçiş Üstünlüğü, Kavşak Kuralları ve Dar Yollar",
    ozet:
      "CİPS geçiş üstünlüğü sırası, yaşam koridoru, kontrolsüz kavşaklar, dönel kavşak ve dar yolda karşılaşma.",
    ikon: "git-merge",
    okumaSuresiDk: 11,
    kapakGorsel: "gecis-onceligi",
    bolumler: [
      {
        baslik: "İşaret Öncelik Sırası ve Geçiş Üstünlüğü (CİPS)",
        metin:
          "Trafikte herhangi bir çelişki doğduğunda uyulacak mutlak hiyerarşi şudur: 1. Trafik Görevlisi → 2. Işıklı İşaret → 3. Trafik Levhası → 4. Yer İşaretlemesi.\n\nGeçiş üstünlüğü; görev sırasında belirli araç sürücülerinin can ve mal güvenliğini tehlikeye sokmamak şartıyla trafik kısıtlama ve yasaklarına bağlı olmamalarıdır. Bir aracın geçiş üstünlüğünü kullanabilmesi için GÖREV HÂLİNDE olması, sesli (siren) ve ışıklı (tepe lambası) uyarılarını aynı anda çalıştırması ve başkasının can-mal güvenliğini tehlikeye atmaması şarttır.\n\nBu araçlar bir kavşakta aynı anda karşılaşırlarsa öncelik sırası 'CİPS' kodlamasıyla ezberlenir:\n1. C — Cankurtaran (Ambulans) ve Organ/Doku Nakil Araçları\n2. İ — İtfaiye (Yangın ve kurtarma araçları)\n3. P — Polis, Jandarma, Trafik Zabıta ve Suçlu Takip/Koruma Araçları\n4. S — Sivil Savunma (AFAD) ve Acil Afet Araçları",
        gorsel: "gecis-onceligi",
        sinavTuzagi:
          "DİKKAT: Cenaze araçlarının, belediye otobüslerinin, okul servislerinin ve kargo araçlarının GEÇİŞ ÜSTÜNLÜĞÜ YOKTUR! Organ ve doku nakil araçlarının ise 1. sırada geçiş üstünlüğü vardır.",
      },
      {
        baslik: "Yaşam (Fermuar) Koridoru ve Geçiş Üstünlüğüne Yol Verme",
        metin:
          "Geçiş üstünlüğüne sahip bir aracın (örneğin ambulansın) sesli veya ışıklı uyarısını alan sürücüler derhal taşıt yolu üzerinde yer açmak, gerekirse durmak ve bu araçların tamamen geçmesini beklemek zorundadır.\n\nYoğun veya durmuş trafikte 'Fermuar (Yaşam Koridoru)' sistemi uygulanır: İki şeritli yollarda sol şeritteki araçlar sola, sağ şeritteki araçlar sağa yanaşarak ortada koridor açar. Üç veya daha fazla şeritli yollarda en sol şeritteki araçlar sola, diğer tüm şeritlerdeki araçlar sağa yanaşır; böylece acil araç en sol ile yan şerit arasından kesintisiz ilerler.",
        gorsel: "cips-sirasi",
        egitmenNotu:
          "Ambulansın hemen arkasına takılıp 'peşinden hızlı geçeyim' demek hem ağır kural ihlalidir hem de ani frenle büyük kazaya yol açar!",
      },
      {
        baslik: "Kontrolsüz Kavşaklarda İlk Geçiş Hakkı Kuralları",
        metin:
          "Trafik polisi, ışık veya levha bulunmayan (kontrolsüz) kavşaklarda MEB sınavlarının en sık çıkan kuralları sırasıyla uygulanır:\n\n1. Bütün sürücüler doğru geçmekte olan TRAMVAYLARA ve bu yoldan geçen diğer araçlara yol verir.\n2. BÖLÜNMÜŞ YOLA çıkan araçlar, bu yoldan geçen araçlara yol verir.\n3. TALİ YOLDAN ana yola çıkanlar, ana yoldan geçenlere yol verir.\n4. GEÇİŞ YOLUNDAN (mülk, garaj, benzinlik) karayoluna çıkanlar, karayolundakilere yol verir.\n5. DÖNEL KAVŞAK dışındaki araçlar, dönel kavşak İÇİNDEKİ araçlara yol verir.\n6. DÖNÜŞ YAPAN sürücüler, doğru geçmekte olan araçlara (ve dönüş yönündeki yaya/bisikletlilere) yol verir.\n7. MOTORSUZ TAŞITLAR (bisiklet, at arabası) motorlu araçlara; LASTİK TEKERLEKLİ TRAKTÖR (LTT) ve İŞ MAKİNELERİ diğer motorlu araçlara yol verir.\n8. Yukarıdaki şartlar eşitse, HERKES SAĞINDAN GELEN ARACA ilk geçiş hakkını verir!",
        sinavTuzagi:
          "Kavşak sorularında önce 4 şeye bak: 1) Levha (DUR/YOL VER) var mı? 2) Traktör/iş makinesi/motorsuz araç var mı? 3) Dönen araç var mı? 4) Kalan eşit araçlarda kimin sağı boşsa o İLK geçer!",
      },
      {
        baslik: "Eğimli ve Eğimsiz Dar Yollarda Karşılaşma",
        metin:
          "İki aracın yan yana geçemeyeceği kadar dar yollarda karşılaşma hâlinde:\n• Eğimli (rampa) dar yollarda: İNEN araç sürücüsü, ÇIKAN araç sürücüsüne yol vermek zorundadır (gerekirse geri manevra yapıp sığınma cebine girer).\n• Eğimsiz (düz) dar yollarda: Büyük ve ağır araçlar küçük ve manevrası kolay araçlara yol verir. Geçiş önceliği sırası: Otomobil → Minibüs → Kamyonet → Otobüs → Kamyon → Arazi Taşıtı → LTT (Traktör) → İş Makinesi → Motorsuz Taşıt.",
        tablo: {
          baslik: "Dar Yolda Geçiş Önceliği Özeti",
          kolonlar: ["Yol Durumu", "İlk Geçiş Hakkı Kimdedir?"],
          satirlar: [
            ["Eğimli dar yol", "ÇIKAN araç önceliklidir (inen araç yol verir)."],
            ["Eğimsiz dar yol (Otomobil vs Kamyon)", "Otomobil önce geçer (Kamyon yol verir)."],
            ["Eğimsiz dar yol (Otobüs vs Minibüs)", "Minibüs önce geçer (Otobüs yol verir)."],
            ["Her türlü dar yol (Traktör / Motorsuz)", "Traktör ve motorsuz taşıtlar diğerlerine yol verir."],
          ],
        },
      },
    ],
    anahtarNoktalar: [
      "CİPS sırası: 1-Cankurtaran/Organ Nakil, 2-İtfaiye, 3-Polis/Zabıta, 4-Afet ve acil durum araçları (AFAD).",
      "Cenaze aracının geçiş üstünlüğü yoktur; görev + siren/tepe lambası şarttır.",
      "Kontrolsüz kavşakta tramvay, ana yol, dönel kavşak içi ve düz giden önceliklidir.",
      "Traktör (LTT), iş makinesi ve motorsuz taşıtlar diğer motorlu araçlara yol verir.",
      "Eşit şartlarda her zaman sağdan gelen araca yol verilir (sağı boş olan önce geçer).",
      "Eğimli dar yolda inen çıkana, eğimsiz dar yolda ağır araç hafif araca yol verir.",
    ],
  },
  {
    id: "hiz-kurallari",
    dersId: "trafik",
    baslik: "Hız Sınırları, Takip Mesafesi ve Araç Çekme",
    ozet:
      "Araç türlerine göre güncel hız sınırları, YİD 140 km/s, okul önü 30 km/s, takip mesafesi ve çekme-çekilme.",
    ikon: "speedometer",
    okumaSuresiDk: 10,
    kapakGorsel: "hiz-tablosu",
    bolumler: [
      {
        baslik: "Araç Türlerine Göre Güncel Yasal Hız Sınırları",
        metin:
          "Hız sınırları, yolun sınıfına (yerleşim içi, şehirler arası çift yönlü, bölünmüş yol, otoyol) ve aracın türüne göre belirlenir. Türkiye'de otomobiller için KGM otoyollarında hız sınırı 130 km/s, Yap-İşlet-Devret (YİD) otoyollarında ise 140 km/s olarak uygulanmaktadır. Okul, hastane ve yaya yoğunluklu bölgelerde levha ile daha düşük bir sınır (çoğunlukla 30 km/s) getirilebilir.\n\nOtoyollarda asgari (en az) hız sınırı 40 km/s, şehirler arası normal yollarda ise 15 km/s'dir. Römork veya yarı römork takılı araçlar, kendi sınıfının azami hız sınırından 10 km/s daha düşük hızla gitmek zorundadır. Hız cezası 2026'dan beri sınırın kaç km/s aşıldığına göre kesilir. Yerleşim yeri içinde 46, dışında 51 km/s ve üzeri aşımda sürücü belgesi de 30, 60 veya 90 gün geri alınır.",
        gorsel: "hiz-tablosu",
        tablo: {
          baslik: "KTK Güncel Azami Hız Sınırları (km/s)",
          kolonlar: ["Araç Türü", "Yerleşim İçi", "Çift Yön", "Bölünmüş", "Otoyol"],
          satirlar: [
            ["Otomobil (M1)", "50", "90", "110", "130 / 140*"],
            ["Minibüs / Otobüs", "50", "80", "90", "100"],
            ["Kamyonet", "50", "80", "85", "95"],
            ["Panelvan", "50", "85", "100", "110"],
            ["Kamyon / Çekici", "50", "80", "85", "90"],
            ["Motosiklet (L3)", "50", "80", "90", "100"],
            ["Tehlikeli Madde", "30", "50", "60", "70"],
            ["Traktör (LTT)", "20", "30", "40", "Giremez"],
          ],
        },
        sinavTuzagi:
          "Tehlikeli madde taşıyan araçların hız sınırlarını ezberle: 30 - 50 - 60 - 70 km/s! Ve yerleşim dışı yollarda öndeki aracı EN AZ 50 METRE mesafeden takip etmek zorundadırlar.",
      },
      {
        baslik: "Takip Mesafesi ve 2 Saniye (88-89) Kuralı",
        metin:
          "Takip mesafesi, aracın hızının kilometre/saat cinsinden sayısal değerinin EN AZ YARISI kadar metredir. Bu mesafe aynı zamanda aracın 2 saniyede katettiği yola eşittir:\n• 60 km/s → en az 30 m\n• 90 km/s → en az 45 m\n• 110 km/s → en az 55 m\n• 120 km/s → en az 60 m\n\nPratik ölçüm için '88-89 kuralı' kullanılır: Öndeki araç yol kenarındaki sabit bir nesneyi (ağaç, direk, levha) geçtiğinde içinizden 'seksen sekiz, seksen dokuz' sayın. Sayım bitmeden o noktaya ulaşırsanız öndeki araca çok yakınsınız demektir. Yağmur, kar, sis, buzlanma ve ağır yük durumlarında takip mesafesi mutlaka artırılmalıdır.",
        gorsel: "takip-mesafesi",
        egitmenNotu:
          "Kolon hâlinde (konvoy olarak) giden araçların arasında, başka bir aracın güvenle sollayıp girebileceği kadar açıklık bırakılması da yasal zorunluluktur.",
      },
      {
        baslik: "Hızın Azaltılması Gereken Yerler ve Araç Çekme Kuralları",
        metin:
          "Sürücüler; kavşaklara, dönemeçlere (virajlara), tepe üstlerine, yaya/okul geçitlerine, hemzemin geçitlere, tünellere, dar köprü ve menfezlere ve yol yapım alanlarına yaklaşırken hızlarını mutlaka azaltmak zorundadır.\n\nArızalı Bir Aracın Çekilmesi (MEB Klasik Kuralları):\n• Çekilen aracın ağırlığı, çeken aracın taşıma sınırından fazla olamaz ve çekilen araçta sürücü dışında YOLCU BULUNMAZ.\n• İki araç arasındaki bağlantı (halat/zincir) en fazla 5 METRE olabilir; uzunluk 2,5 metreyi aşarsa ortaya gündüz kırmızı bez, gece kırmızı ışık/yansıtıcı bağlanır.\n• Normal arızalı araç çekilirken azami hız 20 km/s'dir.\n• Çekilen aracın FRENİ BOZUKSA halat kullanılmaz; en fazla 1 METRE uzunluğunda çeki demiri ile bağlanır ve hız en fazla 15 km/s olur.",
      },
    ],
    anahtarNoktalar: [
      "Otomobil hız sınırları: 50 (yerleşim) / 90 (çift yön) / 110 (bölünmüş) / 130 (KGM) - 140 (YİD otoyol).",
      "Okul ve hastane önlerinde levhadaki sınıra (çoğunlukla 30 km/s) uyulur; otoyolda asgari hız 40 km/s'dir.",
      "Tehlikeli madde taşıyan araç: 30/50/60/70 km/s ve en az 50 metre takip mesafesi.",
      "Takip mesafesi = Hız ÷ 2 metre = 2 saniye (88-89 kuralı).",
      "Çekme: halat max 5 m (20 km/s); freni bozuk araçta max 1 m çeki demiri (15 km/s), yolcu alınmaz.",
    ],
  },
  {
    id: "sollama",
    dersId: "trafik",
    baslik: "Sollama (Öndeki Aracı Geçme) ve Manevra Kuralları",
    ozet:
      "5 adımlı güvenli sollama tekniği, sollamanın yasak olduğu yerler, sağdan geçiş istisnaları ve dönüş kuralları.",
    ikon: "swap-horizontal",
    okumaSuresiDk: 9,
    kapakGorsel: "sollama-kural",
    bolumler: [
      {
        baslik: "Güvenli Sollama Aşamaları (5 Altın Adım)",
        metin:
          "Öndeki bir aracı geçme (sollama) kural olarak SOLDAN yapılır ve en yüksek kaza riski taşıyan manevralardan biridir. Güvenli sollama şu 5 sırayla yapılır:\n\n1. Kontrol Et: Arkadan gelen bir aracın seni sollamaya başlamadığından, öndeki aracın başka bir aracı sollamadığından ve karşı şeridin/görüşün yeterince boş olduğundan emin ol.\n2. Sol Sinyal Ver ve Uyar: Sol şeride geçmeden önce sol sinyalini yak; gece uzun-kısa far (selektör), gündüz gerekirse kısa korna ile niyetini bildir.\n3. Geçiş Yap: Öndeki araca takip mesafesi kadar yaklaşıp yumuşak direksiyonla sol şeride çık ve hız farkı oluşturarak aracı geç.\n4. Aynada Gör: Geçtiğin aracı iç dikiz aynasından (tamamını) görünceye kadar sol şeritte ilerle; asla hemen önüne kırma.\n5. Sağ Sinyalle Dön: Sağ sinyalini vererek kendi şeridine güvenli şekilde dön ve sinyali kapat.",
        gorsel: "sollama-kural",
        egitmenNotu:
          "Sınav sorusu: 'Geçilen araç sürücüsü ne yapmalıdır?' Cevap: Hızını ARTIRMAZ, yolun sağına yanaşır, gerekirse yavaşlayarak sollayan araca yardımcı olur!",
      },
      {
        baslik: "Sollamanın Kesinlikle Yasak Olduğu Yerler",
        metin:
          "Aşağıdaki yerlerde görüş kısıtlılığı ve yüksek çarpışma riski nedeniyle öndeki aracı geçmek KESİNLİKLE YASAKTIR:\n1. Geçmenin herhangi bir trafik işareti (levha veya devamlı çizgi) ile yasaklandığı yerlerde\n2. Görüş yetersizliği olan TEPE ÜSTÜNE ve DÖNEMEÇLERE (virajlara) yaklaşırken\n3. YAYA VE OKUL GEÇİTLERİNE yaklaşırken\n4. KAVŞAKLARDA ve kavşak yaklaşımlarında\n5. HEMZEMİN (demir yolu) geçitlerinde\n6. Gidiş-gelişe ayrılmış tek şeritli DAR KÖPRÜ ve TÜNELLERDE\n\nSağdan Geçişin Serbest Olduğu İstisnalar: Sola dönüş yapmak için yolun soluna yanaşmış araçların sağından, yolun ortasından giden tramvayların sağından ve görev hâlinde sağ şeridi yavaş akan çok şeritli yollarda kendi şeridinden geçilebilir.",
        sinavTuzagi:
          "Motosiklet ve bisikletlileri sollarken rüzgâr savrulmasına karşı en az 1–1,5 metre yanal güvenlik boşluğu bırakılmalıdır.",
      },
      {
        baslik: "Sağa ve Sola Dönüş Kuralları",
        metin:
          "• Sağa Dönüş (DAR KAVİSLE): Sağ şeride geçilir, sağ sinyal verilir, hız azaltılır, dar bir kavisle girilecek yolun en sağ şeridine dönülür. Dönüş yönündeki yaya ve bisikletlilere ilk geçiş hakkı verilir.\n• Sola Dönüş (GENİŞ KAVİSLE): Sol şeride (veya gidişe ayrılan en sol şeride) geçilir, sol sinyal verilir, hız azaltılır, kavşağa gelince karşıdan düz gelen araçlara yol verilir ve geniş bir kavisle girilecek yolun sağ şeridine (çok şeritlide uygun şeride) dönülür.\n• Dönel Kavşaklarda Dönüş: Kavşak içine girmeden önce dönel kavşak içindeki araçlara yol verilir; sola veya geriye (U) dönülecekse orta adaya yakın şeritten girilir.",
      },
    ],
    anahtarNoktalar: [
      "Sollama kural olarak soldan yapılır: Ayna/kontrol → Sol sinyal → Geçiş → Aynada gör → Sağ sinyalle dön.",
      "Sollanan araç hızını artırmaz, sağa yanaşır ve şerit değiştirmez.",
      "Viraj, tepe üstü, kavşak, yaya/okul geçidi, köprü, tünel ve hemzemin geçitte sollama yasaktır.",
      "Sağa dönüş DAR kavisle, sola dönüş GENİŞ kavisle yapılır.",
      "Dönüş yapan sürücü her zaman karşıdan düz gidene ve yaya/bisikletliye yol verir.",
    ],
  },
  {
    id: "duraklama-park",
    dersId: "trafik",
    baslik: "Duraklama, Park Etme ve Kritik Mesafeler",
    ozet:
      "5 dakikalık duraklama sınırı, KTK'nın 5m-15m-30m-100m-150m yasak mesafeleri ve eğimli yolda park tekniği.",
    ikon: "car",
    okumaSuresiDk: 9,
    kapakGorsel: "park-yasak",
    bolumler: [
      {
        baslik: "Duraklama ve Park Yasakları ile Kritik KTK Mesafeleri",
        metin:
          "Duraklama en fazla 5 dakika süren kısa beklemedir; 5 dakikayı aşarsa park etme sayılır. Duraklamanın yasak olduğu her yerde park etmek de kesinlikle yasaktır; ancak park yasağı olan bazı yerlerde (örneğin kesik sarı kenar çizgisinde) kısa süreli duraklama yapılabilir.\n\nKTK'ya göre sınavda en çok çıkan mesafe kuralları şunlardır:\n• Kavşak, tünel, köprü, rampa ve bağlantı yollarına: Yerleşim yeri içinde 5 METRE, yerleşim yeri dışında 100 METRE mesafe içinde duraklama ve park yasaktır.\n• Yangın musluklarına her iki yönden 5 METRE mesafe içinde park yasaktır.\n• Kamu hizmeti yapan yolcu taşıtlarının (otobüs, minibüs, tramvay) durak levhalarına her iki yönden 15 METRE mesafe içinde park yasaktır.\n• Alt ve üst geçitler ile köprülere 10 METRE, bina/okul/hastane/garaj giriş-çıkışlarına 5 METRE mesafe içinde park yasaktır.\n• Engelli park yerlerine yetkisiz park etmek ve çift sıra park yapmak yasaktır.",
        gorsel: "park-yasak",
        tablo: {
          baslik: "MEB Sınavında En Sık Sorulan Mesafeler",
          kolonlar: ["Yer / Durum", "Yasal Mesafe"],
          satirlar: [
            ["Kavşak / geçit / bağlantı (yerleşim içi)", "5 metre"],
            ["Yangın musluğu & bina giriş-çıkışı", "5 metre"],
            ["Alt/üst geçit ve köprü", "10 metre"],
            ["Otobüs / tramvay durak levhası", "15 metre"],
            ["Arıza reflektörü (görülebileceği mesafe)", "150 metre"],
            ["Reflektörün araca uzaklığı (viraj / tepe üstü)", "En az 30 metre"],
            ["Kavşak / tepe / viraj (yerleşim dışı)", "100 metre"],
          ],
        },
      },
      {
        baslik: "Eğimli (Yokuş) Yollarda Doğru Park Tekniği",
        metin:
          "Eğimli yollarda park ederken el freninin boşalması ihtimaline karşı tekerlek yönü ve vites seçimi hayati önem taşır:\n\n• Yokuş YUKARI Park: Motor durdurulur, el freni çekilir ve vites 1. VİTESE (otomatikte P) alınır. Kaldırım varsa ön tekerlekler YOLA DOĞRU (sola) çevrilir; araç geriye kayarsa ön lastik kaldırıma yaslanıp aracı durdurur. Kaldırım yoksa tekerlekler SAĞA çevrilir.\n• Yokuş AŞAĞI Park: Motor durdurulur, el freni çekilir, vites GERİ VİTESE (R) alınır ve ön tekerlekler KALDIRIMA DOĞRU (sağa) çevrilir. Araç öne kayarsa lastik kaldırıma dayanır.\n• Yerleşim Dışında Gece Park: Araç mümkünse taşıt yolu dışına (banket dışına) alınır; zorunlu olarak yol kenarında bırakılırsa park lambaları yakılır ve gerekli hâlde reflektör konur.",
        gorsel: "park-egim",
        egitmenNotu:
          "Kaldırımsız bir yokuşta park ediyorsan tekerlekleri her iki durumda da yolun dışına (sağa) çevir ki kayarsa trafiğin içine girmesin!",
      },
    ],
    anahtarNoktalar: [
      "Duraklama en fazla 5 dakikadır; aşarsa park sayılır.",
      "Duraklamanın yasak olduğu her yerde park da yasaktır.",
      "Kavşak/yangın musluğu/giriş-çıkışa 5 m, durak levhasına 15 m, yerleşim dışı kavşağa 100 m yaklaşma.",
      "Yokuş yukarı park: 1. vites (kaldırım varsa tekerlek yola, yoksa sağa); yokuş aşağı: geri vites + tekerlek sağa (kaldırıma).",
      "Arıza reflektörü 150 m'den görülecek şekilde konur; viraj ve tepe üstünde araçtan en az 30 m uzağa yerleştirilir.",
    ],
  },
  {
    id: "yaya-gecit",
    dersId: "trafik",
    baslik: "Yaya, Okul ve Hemzemin (Demir Yolu) Geçitleri",
    ozet:
      "Yayaya mutlak ilk geçiş hakkı, görme engelli yayalar, okul servisi DUR ışığı ve hemzemin geçit güvenliği.",
    ikon: "walk",
    okumaSuresiDk: 8,
    kapakGorsel: "yaya-gecit-diyagram",
    bolumler: [
      {
        baslik: "Yaya Geçidinde Mutlak Öncelik ve Görme Engelli Yayalar",
        metin:
          "Görevli kişi veya ışıklı trafik işareti bulunmayan ancak trafik işareti veya levhalarla belirlenmiş yaya ve okul geçitlerine yaklaşan bütün sürücüler hızlarını azaltmak, geçitten geçen veya geçmek üzere olan yayalara DURARAK ilk geçiş hakkını vermek zorundadır.\n\nYaya geçidi üzerinde duraklamak, park etmek ve öndeki aracı sollamak kesinlikle yasaktır. Trafik sıkışıklığında dahi geçit çizgileri boş bırakılır. Beyaz baston taşıyan görme engelli yayalar ile tekerlekli sandalyeli, yaşlı veya çocuk yayalar görüldüğünde araç tam olarak durdurulur ve güvenle karşıya geçmeleri beklenir.",
        gorsel: "yaya-gecit-diyagram",
        egitmenNotu:
          "Yan şeritteki bir araç yaya geçidi önünde durduysa sen asla yanından hızlı geçme — muhtemelen göremediğin bir yaya karşıdan karşıya geçiyordur!",
      },
      {
        baslik: "Okul Geçidi ve Okul Taşıtı 'DUR' Işığı Kuralı",
        metin:
          "Okul geçitlerine yaklaşırken hız 30 km/s'ye kadar düşürülür. Okul geçidi görevlisi (reflektörlü yelek ve 'DUR' levhası taşıyan öğrenci veya öğretmen) işaret verdiğinde kesinlikle durulur.\n\nOkul servis araçları öğrenci indirip bindirirken arkalarındaki kırmızı ışıklı 'DUR' işaretini yakarlar. Bu ışık yanıyorken diğer araçların okul taşıtını geçmesi YASAKTIR; ışık sönüp yolun güvenli olduğundan emin olunduktan sonra dikkatle hareket edilir.",
        sinavTuzagi:
          "Sınavda çok çıkar: Okul taşıtının arkasındaki 'DUR' ışığı yandığında ne yapılır? Cevap: Diğer araçlar durmak zorundadır, kesinlikle geçilmez!",
      },
      {
        baslik: "Hemzemin (Demir Yolu) Geçitlerinde Davranış Kuralları",
        metin:
          "Hemzemin geçit, karayolu ile demir yolunun aynı seviyede kesiştiği noktadır:\n• Kontrollü (Bariyerli / Işıklı-Sesli) Geçit: Bariyer inmekteyken veya kapalıyken, kırmızı ışıklı/sesli uyarı aktifken kesinlikle durulur ve bariyer tamamen açılmadan geçilmez.\n• Kontrolsüz (Bariyersiz) Geçit: Geçide yaklaşırken hız iyice düşürülür, makul mesafede DURULUR, her iki yöne bakılıp dinlenerek tren gelmediğinden kesin emin olduktan sonra geçilir.\n• Geçit Üzerinde Yasaklar: Hemzemin geçit üzerinde duraklamak, park etmek, öndeki aracı geçmek (sollamak) ve vites değiştirmek yasaktır. Öndeki araç geçidi tamamen terk etmeden arkadaki araç rayların üzerine girmez.\n• Ray Üzerinde Arıza: Araç geçitte stop ederse ilk iş yolcuların derhal araçtan inip raylardan uzaklaşmasıdır; ardından araç güvenle itilebilir veya yetkililere haber verilir.",
      },
    ],
    anahtarNoktalar: [
      "Işıksız yaya/okul geçidinde sürücü yavaşlar ve yayaya durarak ilk geçiş hakkını verir.",
      "Yaya geçidi önünde duran başka bir aracın yanından geçmek çok tehlikeli ve yasaktır.",
      "Okul servisinin kırmızı 'DUR' ışığı yanarken servis geçilmez, beklenir.",
      "Kontrolsüz hemzemin geçitte durulur, iki yön kontrol edilir, sonra geçilir.",
      "Hemzemin geçit üzerinde durulmaz, sollama yapılmaz ve vites değiştirilmez.",
    ],
  },
  {
    id: "aydinlatma-sinyal",
    dersId: "trafik",
    baslik: "Aydınlatma, Far, Sinyal ve Korna Kullanımı",
    ozet:
      "Kısa (25 m) ve uzun (100 m) far kuralları, sis farı, sinyal verme mesafeleri, dörtlü flaşör ve korna adabı.",
    ikon: "sunny",
    okumaSuresiDk: 8,
    kapakGorsel: "far-turleri",
    bolumler: [
      {
        baslik: "Kısa Far, Uzun Far ve Sis Farı Kullanım Kuralları",
        metin:
          "Araç ışıklarının doğru kullanımı hem kendi görüşünü hem de karşıdan gelen sürücünün güvenliğini belirler:\n\n• Yakını Gösteren Farlar (Kısa Far — 25 metre aydınlatır, yeşil gösterge): Yerleşim yerleri içinde, aydınlatması yeterli yollarda, karşıdan araç gelirken, öndeki aracı yakından takip ederken ve gündüz görüşü azaltan tünel, sis, yoğun yağış durumlarında yakılır.\n• Uzağı Gösteren Farlar (Uzun Far — 100 metre aydınlatır, mavi gösterge): Yerleşim yeri dışındaki yeterince aydınlatılmamış boş yollarda ve karanlık tünellerde kullanılır. Karşıdan bir araç göründüğünde veya öndeki araca yaklaşıldığında DERHAL kısa fara geçilir.\n• Sis Farları: Yalnızca sis, kar ve şiddetli yağmur nedeniyle görüşün ciddi biçimde azaldığı hâllerde yakılır. Açık havada sis farı yakmak karşı sürücülerin gözünü kamaştırdığı için yasaktır.\n• Gece Tepe Üstü ve Viraj Yaklaşımı: Karşıdan gelen sürücüyü önceden uyarmak için uzun ve kısa farlar ardışık (selektör) yakılıp söndürülerek geliş bildirilir.",
        gorsel: "far-turleri",
        sinavTuzagi:
          "Kısa far en az 25 metre, uzun far en az 100 metre ileriyi aydınlatacak şekilde ayarlanır. Öndeki aracı takip ederken uzun far yakmak dikiz aynasından öndeki sürücüyü kör eder — kesinlikle yasaktır!",
      },
      {
        baslik: "Sinyal, Dörtlü Flaşör ve Korna Kullanımı",
        metin:
          "• Sinyal (Dönüş Işıkları): Sağa/sola dönüş, şerit değiştirme, sollama ve park manevralarından önce sinyal verilmesi zorunludur. Sinyal önceden, uygun bir mesafede verilmeli; manevra boyunca sürmeli ve biter bitmez kapatılmalıdır. (Kavşağa yerleşim yerinde 30, dışında 150 metre kala şerit değiştirmek yasaktır; sinyali bu yüzden daha önce ver.)\n• Dörtlü İkaz Flaşörleri: Yalnızca arıza, kaza, çekilme veya ani trafik duruşu gibi tehlike durumlarında diğer sürücüleri uyarmak için kullanılır. Park yasağı olan yerde 'hemen döneceğim' bahanesiyle dörtlü yakıp beklemek veya normal seyirde dörtlü yakmak yanlıştır.\n• Sesli Uyarı (Korna): Yalnızca yakın bir tehlikeyi önlemek için kısa süreli kullanılır. Yerleşim içi gereksiz korna, okul/hastane çevresi korna ve gece korna kullanımı yasaktır.",
        egitmenNotu:
          "Sinyal vermek sana geçiş önceliği kazandırmaz! Sinyal sadece niyetini bildirir; aynanı kontrol edip yolun boş olduğundan emin olduktan sonra manevraya başla.",
      },
    ],
    anahtarNoktalar: [
      "Kısa far 25 m (yeşil simge), uzun far 100 m (mavi simge) ileriyi aydınlatır.",
      "Karşıdan araç gelirken ve öndeki aracı takip ederken mutlaka kısa far kullanılır.",
      "Sis farı yalnızca sis, kar ve şiddetli yağmurda yakılır; açık havada yasaktır.",
      "Sinyal önceden verilir, manevra bitince kapatılır; kavşağa 30 m (yerleşim dışı 150 m) kala şerit değiştirilmez.",
      "Dörtlü flaşör arıza/kaza uyarısıdır; korna yalnızca tehlike anında kısa çalınır.",
    ],
  },
  {
    id: "cevre-guvenlik",
    dersId: "trafik",
    baslik: "Çevreye Duyarlı Sürüş ve Güvenlik Sistemleri",
    ozet:
      "Ekonomik (ekolojik) sürüş, egzoz-gürültü kirliliği, emniyet kemeri, çocuk koltuğu ve motosiklet kaskı.",
    ikon: "leaf",
    okumaSuresiDk: 8,
    kapakGorsel: "emniyet-kemeri",
    bolumler: [
      {
        baslik: "Çevreci ve Ekonomik Sürüş İlkeleri",
        metin:
          "Doğru sürüş alışkanlıkları yakıt tüketimini %15–20 oranında düşürür ve zararlı egzoz salınımını azaltır:\n• Ani gaz ve ani fren yerine sabit, öngörülü hızda sürmek.\n• Motoru yüksek devirde zorlamak yerine yol ve eğime uygun en yüksek viteste, ekonomik devir bandında kullanmak.\n• Lastik basınçlarını düzenli kontrol etmek (düşük basınç yuvarlanma direncini ve yakıt tüketimini artırır).\n• Araçta gereksiz ağırlık ve kullanılmayan tavan bagajı (portbagaj) taşımamak.\n• Uzun süreli duraklamalarda (örneğin 1 dakikadan uzun beklemelerde) motoru rölantide çalıştırmayıp stop etmek.\n• Hava filtresi ve periyodik bakımları zamanında yaptırmak, yüksek hızda camları açık bırakmak yerine klimayı dengeli kullanmak.",
        egitmenNotu:
          "Motorlu araçların egzoz gazlarında karbonmonoksit (CO), azot oksitler (NOx) ve partikül bulunur. Katalitik konvertör bu zararlı gazları daha zararsız gazlara dönüştürür.",
      },
      {
        baslik: "Gürültü ve Çevre Kirliliğini Önleme",
        metin:
          "Gereksiz korna çalmak, egzoz susturucusunu söktürmek veya standart dışı (modifiye) egzoz kullanmak, yüksek sesle müzik dinlemek gürültü kirliliğine yol açar ve trafik cezası gerektirir. Araçtan dışarı çöp, şişe veya sigara izmariti atmak hem çevre kirliliğine ve orman yangınlarına hem de arkadaki araçların görüşünü bozarak kazalara neden olduğu için kesinlikle yasaktır.",
      },
      {
        baslik: "Emniyet Kemeri, Hava Yastığı, Çocuk Koltuğu ve Kask",
        metin:
          "• Emniyet Kemeri: Kaza anında araçtan fırlamayı ve direksiyon/ön cama çarpmayı engelleyen en etkili pasif güvenlik donanımıdır. Şehir içi ve şehir dışı fark etmeksizin ÖN VE ARKA TÜM KOLTUKLARDA takılması zorunludur.\n• Baş Desteği (Kafalık): Arkadan çarpmalarda boynun geriye savrulmasını (kamçı/whiplash yaralanması) önler; üst hizası başın tepesi/kulak üst hizasına ayarlanmalıdır.\n• Hava Yastığı (Airbag): Yalnızca emniyet kemeri takılıyken tam koruma sağlar. Kemersiz yolcularda açılan hava yastığı ciddi yüz/göğüs yaralanmasına neden olabilir.\n• Çocuk Koruyucu Sistemleri (Oto Koltuğu): Boyu 150 cm'den kısa ve ağırlığı 36 kg'ın altındaki çocuklar boy/kilosuna uygun çocuk bağlama sisteminde taşınmalıdır. (Boyu 135 cm'den uzun çocuk arka koltukta emniyet kemeri kullanabilir.) Bebek puseti ön yolcu koltuğuna ters bağlanacaksa ÖN HAVA YASTIĞI MUTLAKA DEVRE DIŞI bırakılmalıdır.\n• Kask ve Koruma Gözlüğü: Motosiklet ve mopedlerde hem sürücü hem de arkasındaki yolcu için standartlara uygun koruma başlığı (kask) zorunludur; sürücü ayrıca koruma gözlüğü (ya da camlı kask) kullanır. Motosiklette koruyucu eldiven de zorunludur (Kasım 2025'te eklendi).",
        gorsel: "emniyet-kemeri",
        sinavTuzagi:
          "Ön koltukta hava yastığı aktifken ters bebek koltuğu bağlamak ölümcül tehlike yaratır! Ayrıca emniyet kemeri arka koltuklarda da yasal olarak zorunludur.",
      },
    ],
    anahtarNoktalar: [
      "Dengeli hız, doğru vites, temiz hava filtresi ve doğru lastik basıncı yakıt ve emisyonu azaltır.",
      "Emniyet kemeri şehir içinde de ön ve arka tüm koltuklarda zorunludur.",
      "Hava yastığı yalnızca emniyet kemeri takılıyken tam koruma sağlar.",
      "150 cm'den kısa ve 36 kg altı çocuklar çocuk bağlama sisteminde taşınır.",
      "Motosiklet ve mopedlerde sürücü ve yolcu için kask takmak zorunludur.",
    ],
  },
  {
    id: "belgeler-cezalar",
    dersId: "trafik",
    baslik: "Sürücü Belgeleri, Muayene ve Trafik Cezaları",
    ozet:
      "Ehliyet sınıfları, geçerlilik süreleri, aday sürücülük (2 yıl/75 puan), 100 ceza puanı, muayene ve asli kusurlar.",
    ikon: "document-text",
    okumaSuresiDk: 11,
    kapakGorsel: "belge-kontrol",
    bolumler: [
      {
        baslik: "Araçta Bulundurulması Zorunlu Belgeler ve Muayene",
        metin:
          "Trafiğe çıkan her araçta şu belgelerin güncel olması zorunludur:\n1. Sürücü Belgesi (Ehliyet) — kullanılan aracın sınıfına uygun olmalıdır.\n2. Araç Tescil Belgesi (Ruhsat).\n3. Zorunlu Mali Sorumluluk Sigortası (Trafik Sigortası) — kazada karşı tarafın (3. şahısların) can ve mal zararını karşılar. (Kasko ise sürücünün kendi aracını güvenceye alan isteğe bağlı sigortadır.)\n4. Geçerli Araç Muayenesi ve Egzoz Gazı Emisyon Ölçümü.\n\nPeriyodik Araç Muayene Süreleri:\n• Hususi otomobiller ve motosikletler: İlk 3 yaş sonunda, devamında her 2 YILDA BİR.\n• Ticari araçlar (taksi, minibüs, otobüs, kamyon, kamyonet): İlk 1 yaş sonunda ve devamında HER YIL.\n• Lastik tekerlekli traktörler (LTT): İlk 3 yaş sonunda, devamında her 3 YILDA BİR.",
        gorsel: "belge-kontrol",
      },
      {
        baslik: "Sürücü Belgesi Sınıfları ve Geçerlilik Süreleri",
        metin:
          "Sürücü belgeleri kullanılan araç türüne göre sınıflandırılır ve yenilenme süreleri sınıfa göre değişir:\n• M, A1, A2, A, B1, B, BE, F, G sınıfları: 10 YIL geçerlidir.\n• C1, C1E, C, CE, D1, D1E, D, DE (ağır vasıta ve yolcu taşıma) sınıfları: 5 YIL geçerlidir.",
        tablo: {
          baslik: "Temel Sürücü Belgesi Sınıfları",
          kolonlar: ["Sınıf", "Kullanabileceği Araç", "Yaş / Süre"],
          satirlar: [
            ["M", "Motorlu bisiklet (Moped ≤50cc)", "16 yaş · 10 yıl"],
            ["A1 / A2 / A", "Motosiklet (125cc / 35kW / Sınırsız)", "16 / 18 / 20-24 · 10 yıl"],
            ["B", "Otomobil ve kamyonet (M, B1, F dahil)", "18 yaş · 10 yıl"],
            ["C / CE", "Kamyon ve çekici (TIR)", "21 yaş · 5 yıl"],
            ["D / DE", "Otobüs (yolcu taşıma)", "24 yaş · 5 yıl"],
            ["F / G", "F: Traktör (LTT) · G: İş makinesi", "18 yaş · 10 yıl"],
          ],
        },
        egitmenNotu:
          "B sınıfı ehliyet alan kişi ek sınavsız olarak M (moped), B1 (ATV/4 teker) ve F (traktör) sınıfı araçları da kullanabilir!",
      },
      {
        baslik: "Aday Sürücülük (Stajyer), Ceza Puanı ve Alkol Yaptırımları",
        metin:
          "• Aday Sürücülük (2 Yıl): İlk kez sürücü belgesi alanlar 2 yıl boyunca aday sürücü sayılır. Bu 2 yılda; belgenin geçici geri alınmasını gerektiren BİR ihlal yapan, 75 CEZA PUANINI aşan, 0.20 promil üzerinde alkollü araç kullanan veya emniyet kemeri/kask ya da yayaya yol verme kurallarından birini 3 KEZ ihlal eden aday sürücünün belgesi İPTAL EDİLİR (tekrar sürücü kursu ve sınav gerekir). Bu kurallar Temmuz 2026'da değişti; eski kaynaklarda '3 kez kırmızı ışık veya hız ihlali' yazar.\n\n• Normal Sürücüde 100 Ceza Puanı: 1 yıl içinde 100 ceza puanını dolduran sürücünün belgesi 1. kez 2 ay geri alınır ve trafik adabı eğitimi zorunludur. Aynı yıl içinde 2. kez 100 puan dolarsa 4 ay geri alınır ve psikoteknik + psikiyatri muayenesi gerekir. Aynı yıl 3. kez dolarsa belge süresiz iptal edilir.\n\n• Alkol ve Uyuşturucu Yaptırımları: Hususi otomobilde sınır 0.50 promil; diğer bütün araçlarda (motosiklet, kamyonet, traktör, taksi…) ve aday sürücülerde 0.20 promildir. 5 yıl içinde alkollü araç kullanmada: 1. kez 6 AY, 2. kez 2 YIL, 3. ve üzeri kez 5 YIL belgeye el konur. Şubat 2026'dan beri alkol/uyuşturucu ölçümünü reddeden sürücünün belgesi 5 YIL geri alınır (önceden 2 yıldı). Uyuşturucu/uyarıcı madde etkisinde araç kullananın belgesi İPTAL edilir; en az 5 yıl sonra kurs ve sınavla yeniden alınabilir. 1.00 promil üzerinde alkol tespitinde ayrıca adli (ceza davası) işlem uygulanır.",
        sinavTuzagi:
          "Aday sürücüde sınırlar çok keskindir: Süre 2 YIL, ceza puanı 75 PUAN, alkol sınırı 0.20 PROMİL! Normal sürücüde 100 puan ve 0.50 promil ile sakın karıştırma.",
      },
      {
        baslik: "Trafik Kazalarında Asli Kusur Sayılan Hâller",
        metin:
          "KTK 84. maddede sayılan hâllerde sürücü ASLİ KUSURLU sayılır. Başlıcaları:\n1. Kırmızı ışıkta veya trafik polisinin dur işaretinde geçmek\n2. Taşıt giremez / tek yönlü yola ters yönden girmek\n3. Arkadan çarpmak (takip mesafesine uymamak)\n4. Geçme yasağı olan yerlerde öndeki aracı sollamak\n5. Kavşaklarda geçiş önceliğine uymamak ve dönüş kurallarını ihlal etmek\n6. Şerit izleme ve değiştirme kurallarına uymamak\n7. Dar yolda geçiş önceliğine uymamak\n8. Yerleşim yeri dışında zorunlu hâller dışında taşıt yolunda park etmek veya duraklamak\n9. Kurallara uygun park etmiş araçlara çarpmak.",
      },
    ],
    anahtarNoktalar: [
      "Zorunlu trafik sigortası 3. şahıs zararını karşılar; kasko isteğe bağlıdır.",
      "Otomobil muayenesi ilk 3 yıl + 2 yılda bir; ticari araçlar her yıl muayeneye girer.",
      "B sınıfı ehliyet 10 yıl, C ve D sınıfları 5 yıl geçerlidir.",
      "Aday sürücülük 2 yıldır: 75 puan aşılırsa, 0.20 promil geçilirse veya belge geri alma gerektiren tek ihlalde belge iptal edilir.",
      "1 yılda 100 ceza puanı: 1. kez 2 ay, 2. kez 4 ay (+psikoteknik), 3. kez iptal.",
      "Alkol (5 yılda): 1. kez 6 ay, 2. kez 2 yıl, 3. kez 5 yıl. Ölçümü reddetme 5 yıl geri alma, uyuşturucu ise iptaldir.",
    ],
  },
];
