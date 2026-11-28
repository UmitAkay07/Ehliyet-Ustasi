import type { Konu } from "@/types";

export const ILKYARDIM_KONULARI: Konu[] = [
  {
    id: "iy-temel-kavramlar",
    dersId: "ilkyardim",
    baslik: "İlk Yardımın Temel Kavramları ve Yaşam Zinciri",
    ozet:
      "İlk yardım ile acil tedavi farkı, KBK (Koruma-Bildirme-Kurtarma), Hayat Kurtarma Zinciri ve zehirlenmeler.",
    ikon: "medkit",
    okumaSuresiDk: 8,
    kapakGorsel: "ilk-yardim-oncelik",
    bolumler: [
      {
        baslik: "İlk Yardım ve Acil Tedavi Arasındaki Fark",
        metin:
          "İlk yardım; herhangi bir kaza veya yaşamı tehlikeye düşüren bir durumda, sağlık görevlilerinin tıbbi yardımı sağlanıncaya kadar, hayatın kurtarılması ya da durumun daha kötüye gitmesini önlemek amacıyla olay yerinde, TIBBİ ARAÇ GEREÇ ARANMAKSIZIN ve İLAÇ KULLANILMAKSIZIN mevcut imkânlarla yapılan uygulamalardır.\n\nAcil tedavi ise acil tedavi ünitelerinde, doktor ve sağlık personeli tarafından gerekli tıbbi donanım ve ilaçlarla yapılan profesyonel müdahaledir. İlk yardımın 4 temel amacı vardır: hayati tehlikeyi ortadan kaldırmak, yaşamsal fonksiyonların sürdürülmesini sağlamak, hasta/yaralının durumunun kötüleşmesini önlemek ve iyileşmeyi kolaylaştırmak.",
        gorsel: "ilk-yardim-oncelik",
        egitmenNotu:
          "İlk yardımcı ASLA ilaç vermez, teşhis koymaz ve iğne yapmaz! Önce kendi can güvenliğini korur, sakin kalır ve eldeki imkânlarla temel müdahaleyi yapar.",
      },
      {
        baslik: "KBK Temel Uygulamaları ve Hayat Kurtarma Zinciri",
        metin:
          "İlk yardımın temel uygulamaları 'KBK' harfleriyle özetlenir:\n1. Koruma: Kaza sonuçlarının ağırlaşmasını önlemek için olay yerinin değerlendirilmesi ve güvenliğin sağlanması.\n2. Bildirme: Olay/kazanın mümkün olan en hızlı şekilde 112 Acil Yardım Merkezi'ne bildirilmesi.\n3. Kurtarma (Müdahale): Olay yerinde hasta/yaralılara hızlı ancak sakin ve bilinçli müdahale edilmesi.\n\nHayat Kurtarma (Yaşam) Zinciri 4 halkadan oluşur:\n• 1. Halka: Sağlık kuruluşuna (112) haber verme → İLK YARDIMCI\n• 2. Halka: Olay yerinde Temel Yaşam Desteği (TYD) yapma → İLK YARDIMCI\n• 3. Halka: Ambulans ekiplerince müdahale → SAĞLIK EKİBİ\n• 4. Halka: Hastane acil servisinde tedavi → HASTANE EKİBİ",
        gorsel: "yasam-zinciri",
        sinavTuzagi:
          "MEB sorusu: 'Hayat kurtarma zincirinin hangi halkaları ilk yardımcıya aittir?' Cevap: Yalnızca 1. ve 2. halkalar (112'yi arama ve olay yerinde TYD)!",
      },
      {
        baslik: "İlk Yardımcının Özellikleri ve Zehirlenmelerde İlk Yardım",
        metin:
          "İyi bir ilk yardımcı; insan vücudu hakkında temel bilgiye sahip, önce kendi can güvenliğini koruyan, sakin, kendine güvenli, pratik, eldeki olanakları değerlendirebilen, çevredeki kişileri organize edebilen ve iyi iletişim kurabilen kişidir.\n\nZehirlenmelerde Temel Kurallar (MEB Sık Sorulanlar):\n• Solunum Yolu Zehirlenmesi (karbonmonoksit / egzoz gazı): Hasta derhal temiz havaya çıkarılır, yarı oturur pozisyon verilir, bilinci kapalıysa koma pozisyonuna alınır ve 112 aranır.\n• Sindirim Yolu Zehirlenmesi: Ağız su ile çalkalanır. Yakıcı/aşındırıcı madde (çamaşır suyu, tuz ruhu, asit, benzin, tiner) içmiş veya bilinci kapalı kişi KESİNLİKLE KUSTURULMAZ! Yemek borusu ikinci kez yanar.\n• Deri Yolu Zehirlenmesi: Yaşam bulguları değerlendirilir, bulaşmış giysiler çıkarılır ve deri bol su ile 15–20 dakika yıkanır.",
      },
    ],
    anahtarNoktalar: [
      "İlk yardım olay yerinde, ilaçsız ve mevcut araç-gereçlerle yapılır.",
      "KBK sırası: Koruma → Bildirme (112) → Kurtarma.",
      "Hayat Kurtarma Zinciri'nin ilk 2 halkası (112 ve TYD) ilk yardımcının görevidir.",
      "İlk yardımcı her şeyden önce kendi can güvenliğini sağlar.",
      "Yakıcı/petrol ürünü (asit, çamaşır suyu, benzin) içen veya bilinci kapalı kişi asla kusturulmaz.",
    ],
  },
  {
    id: "iy-olay-yeri",
    dersId: "ilkyardim",
    baslik: "Olay Yeri Değerlendirme ve Hasta Muayenesi (ABC)",
    ozet:
      "Kaza yeri güvenliği, araç emniyeti, 112'ye doğru bilgi verme ve ilk yardımın ABC'si ile Bak-Dinle-Hisset.",
    ikon: "shield-checkmark",
    okumaSuresiDk: 8,
    kapakGorsel: "abc-diyagram",
    bolumler: [
      {
        baslik: "Kaza Yerinde Güvenlik Önlemleri (Koruma)",
        metin:
          "Kaza yerine ulaşıldığında ikinci bir kazayı (zincirleme çarpışma, yangın, patlama) önlemek için sırasıyla şu adımlar uygulanır:\n1. Kazaya uğrayan araç mümkünse yolun güvenli kenarına alınır, KONTAK KAPATILIR, EL FRENİ ÇEKİLİR; araç LPG'li ise tüpün vanası kapatılır.\n2. Aracın ön ve arkasına (yerleşim içi 30 m, yerleşim dışı 150 m mesafeden görünecek şekilde) üçgen reflektörler yerleştirilir ve dörtlü flaşörler yakılır.\n3. Olay yerinde sigara içilmesine, kibrit/çakmak yakılmasına ve kıvılcım oluşturacak davranışlara kesinlikle izin verilmez.\n4. Meraklı kalabalık uzaklaştırılır; yaralılar hayati tehlike (yangın/patlama) yoksa yerinden oynatılmaz.",
        egitmenNotu:
          "Kaza yapan araçta kıvılcım riskini kesmek için ilk refleksin: El frenini çek + Kontağı kapat + LPG vanasını kapat!",
      },
      {
        baslik: "112 Acil Yardım Merkezi'ne Doğru Bildirim",
        metin:
          "112 aranırken sakin olunmalı ve şu 5 temel bilgi net biçimde verilmelidir:\n1. Kesin yer ve adres (cadde, kavşak, kilometre, belirgin bina/tabela)\n2. Kimin hangi numaradan aradığı\n3. Olayın tanımı (trafik kazası, araç içi sıkışma, yangın vb.)\n4. Hasta/yaralı sayısı ve durumları (bilinç, solunum, ağır kanama)\n5. Yapılan ilk yardım uygulamaları.\n\nÖnemli kural: 112 operatörü tüm gerekli bilgileri aldığını söyleyip telefonu kapatana kadar hat kapatılmaz.",
      },
      {
        baslik: "Hasta Değerlendirme ve İlk Yardımın ABC'si",
        metin:
          "Yaralının önce BİLİNÇ durumu kontrol edilir: yetişkinde omuzlara hafifçe dokunup 'İyi misiniz?' diye sorulur (bebekte ayak tabanına hafifçe vurulur). Bilinç yoksa derhal ilk yardımın ABC'sine geçilir:\n\n• A — Hava Yolu Açıklığı (Airway): Ağız içi gözle kontrol edilir; görünen yabancı cisim varsa çıkarılır (körlemesine parmak sokulmaz!). Baş geri-çene yukarı pozisyonu verilerek dilin geriye kaçması önlenir. (Boyun/omurga travması şüphesinde baş geriye itilmez, yalnızca alt çene itme manevrası uygulanır.)\n• B — Solunumun Değerlendirilmesi (Breathing): 'Bak-Dinle-Hisset' yöntemiyle EN FAZLA 10 SANİYE boyunca göğüs hareketine bakılır, soluk sesi dinlenir ve yanakta nefes sıcaklığı hissedilir.\n• C — Dolaşımın Değerlendirilmesi (Circulation): Yetişkin ve çocukta şah damarından, bebekte kol atardamarından (brakiyal) değerlendirilir; kanama ve şok bulguları kontrol edilir.",
        gorsel: "abc-diyagram",
        tablo: {
          baslik: "Yaş Gruplarına Göre Normal Solunum ve Nabız (dk)",
          kolonlar: ["Yaş Grubu", "Normal Solunum", "Normal Nabız"],
          satirlar: [
            ["Yetişkin", "12 – 20 / dk", "60 – 100 / dk"],
            ["Çocuk (1–8 yaş)", "16 – 22 / dk", "100 – 120 / dk"],
            ["Bebek (0–1 yaş)", "18 – 24 / dk", "100 – 140 / dk"],
          ],
        },
        sinavTuzagi:
          "Bak-Dinle-Hisset yöntemi EN FAZLA 10 SANİYE sürer! Ayrıca baş geri-çene yukarı pozisyonu, boyun/omurga travması şüphesinde kesinlikle uygulanmaz.",
      },
    ],
    anahtarNoktalar: [
      "Kaza aracında kontak kapatılır, el freni çekilir, LPG vanası kapatılır, reflektör konur.",
      "112 aramasında kesin adres, yaralı sayısı, durum bildirilir; operatör kapatmadan hat kapatılmaz.",
      "Bilinç kontrolü yetişkinde omuzdan seslenerek, bebekte ayak tabanına vurarak yapılır.",
      "ABC: A = Hava yolu (baş geri-çene yukarı), B = Solunum (Bak-Dinle-Hisset 10 sn), C = Dolaşım.",
      "Yetişkin normal solunum 12-20/dk, normal nabız 60-100/dk'dır.",
    ],
  },
  {
    id: "iy-tyd",
    dersId: "ilkyardim",
    baslik: "Temel Yaşam Desteği (TYD) — 30:2 Uygulaması",
    ozet:
      "Yetişkin, çocuk ve bebekte 30:2 göğüs basısı ve suni solunum derinliği, hızı ve yalnız kurtarıcı 112 kuralı.",
    ikon: "heart",
    okumaSuresiDk: 10,
    kapakGorsel: "tyd-30-2",
    bolumler: [
      {
        baslik: "TYD Ne Zaman Başlatılır ve Neden 4-6 Dakika Kritiktir?",
        metin:
          "Temel Yaşam Desteği (TYD); bilinci kapalı VE solunumu olmayan (kalbi durmuş) hasta/yaralıya, oksijenlenmeyi ve kan dolaşımını yapay olarak sürdürmek amacıyla ilaçsız uygulanan göğüs basısı ve suni solunum döngüsüdür.\n\nKalp ve solunum durduktan sonraki 4–6 DAKİKA içinde beyne oksijen gitmezse geri dönüşü olmayan beyin hasarı başlar. Bu yüzden 112 gelene kadar ara vermeden TYD uygulamak hastayı hayata döndürebilir.",
        egitmenNotu:
          "Hasta mutlaka SERT ve DÜZ bir zemine sırtüstü yatırılmalıdır. Yumuşak yatakta veya araç koltuğunda yapılan kalp masajı etkili olmaz!",
      },
      {
        baslik: "Yetişkinlerde 30:2 Temel Yaşam Desteği Tekniği",
        metin:
          "1. Bilinç yok ve 10 sn Bak-Dinle-Hisset ile solunum yoksa, yalnızsan ÖNCE 112'Yİ ARA, hemen ardından TYD'ye başla.\n2. Göğüs kemiğinin (sternum) üst ve alt ucu tespit edilip ALT YARISINA bir elin topuğu konur, diğer el üzerine kenetlenir.\n3. Kollar gövdeye dik (90°), dirsekler bükülmeden göğüs kafesi 5 CM aşağı inecek şekilde (göğüs yüksekliğinin 1/3'ü) dakikada 100–120 BASI hızında 30 göğüs basısı yapılır.\n4. Baş geri-çene yukarı pozisyonu verilir, burun delikleri kapatılır ve her biri 1 saniye sürecek, göğsü yükseltmeye yetecek 2 KURTARICI NEFES verilir.\n5. 30 bası + 2 solunum döngüsü; hasta normal nefes almaya başlayana, 112 ekibi devralana veya ilk yardımcı tamamen tükenene kadar kesintisiz sürdürülür.",
        gorsel: "tyd-30-2",
        sinavTuzagi:
          "Yalnız kurtarıcı farkı (MEB klasiği!): YETİŞKİNDE bilinç/solunum yoksa ÖNCE 112 aranır sonra TYD başlar; ÇOCUK VE BEBEKTE ise ÖNCE 5 TUR (yaklaşık 2 dk) TYD yapılır, SONRA 112 aranır!",
      },
      {
        baslik: "Yetişkin, Çocuk ve Bebekte TYD Karşılaştırması",
        metin:
          "Çocuk (1–8 yaş) ve bebeklerde (0–1 yaş) solunum durması kalp durmasından önce geliştiği için TYD'ye 2 KURTARICI NEFES ile başlanır (yetişkinde 30 göğüs basısı ile başlanır). Bası oranının hepsinde 30:2 olduğu unutulmamalıdır.",
        tablo: {
          baslik: "Yetişkin · Çocuk · Bebek TYD Farkları",
          kolonlar: ["Kriter", "Yetişkin", "Çocuk (1-8)", "Bebek (0-1)"],
          satirlar: [
            ["Yalnızsan 112", "Önce 112, sonra TYD", "5 tur TYD, sonra 112", "5 tur TYD, sonra 112"],
            ["TYD Başlangıcı", "30 göğüs basısı", "2 kurtarıcı nefes", "2 kurtarıcı nefes"],
            ["El Kullanımı", "İki el kenetli", "Tek elin topuğu", "İki parmak (orta+yüzük)"],
            ["Bası Derinliği", "5 cm (1/3)", "5 cm (1/3)", "4 cm (1/3)"],
            ["Oran ve Hız", "30:2 · 100-120/dk", "30:2 · 100-120/dk", "30:2 · 100-120/dk"],
            ["Suni Solunum", "Ağızdan ağıza", "Ağızdan ağıza", "Ağız + burun birlikte"],
          ],
        },
      },
    ],
    anahtarNoktalar: [
      "Kalp durmasında 4–6 dakika içinde beyin hasarı başlar.",
      "Tüm yaş gruplarında oran 30 göğüs basısı : 2 suni solunum, hız 100–120 bası/dk'dır.",
      "Bası derinliği: yetişkin ve çocukta 5 cm, bebekte 4 cm (göğüs kafesinin 1/3'ü).",
      "El tekniği: yetişkin iki el, çocuk tek el, bebek iki parmak (ağız+burun birlikte nefes).",
      "Yalnız kurtarıcı yetişkinde önce 112'yi arar; çocuk/bebekte önce 5 tur TYD yapıp sonra arar.",
    ],
  },
  {
    id: "iy-tikanma",
    dersId: "ilkyardim",
    baslik: "Hava Yolu Tıkanıklıkları ve Heimlich Manevrası",
    ozet:
      "Kısmi ve tam tıkanma ayrımı, Heimlich (karına bası) manevrası, bebeklerde sırt-göğüs basısı uygulaması.",
    ikon: "alert-circle",
    okumaSuresiDk: 7,
    kapakGorsel: "heimlich",
    bolumler: [
      {
        baslik: "Kısmi Tıkanma ve Tam Tıkanma Farkı",
        metin:
          "Hava yolunun yabancı bir cisimle (yiyecek, oyuncak vb.) tıkanması iki şekilde görülür:\n\n• Kısmi Tıkanma: Kişi öksürebilir, nefes alabilir ve konuşabilir. Yapılacak tek doğru işlem: HASTAYA DOKUNULMAZ, sırtına vurulmaz; yalnızca ÖKSÜRMEYE TEŞVİK EDİLİR! Sırtına vurmak cismi daha derine itip tam tıkanmaya çevirebilir.\n• Tam Tıkanma: Kişi nefes alamaz, öksüremez, konuşamaz, acı çeker, rengi morarır ve evrensel boğulma işareti olarak ELLERİNİ BOYNUNA GÖTÜRÜR. Bu durumda derhal HEİMLİCH MANEVRASI (karına bası) uygulanır.",
        gorsel: "heimlich",
        sinavTuzagi:
          "Kısmi tıkanmada (öksürebilen hastaya) su içirmek veya sırtına vurmak YANLIŞTIR! Sadece öksürmeye teşvik edilir.",
      },
      {
        baslik: "Yetişkin ve Çocukta Heimlich Manevrası (5 Sırt + 5 Karın)",
        metin:
          "Bilinci açık tam tıkanma durumunda:\n1. Hastanın yanına geçilip göğsünden desteklenerek öne eğilir; iki kürek kemiğinin arasına elin topuğuyla süpürür tarzda 5 KEZ SERTÇE VURULUR.\n2. Cisim çıkmazsa hastanın arkasına geçilip sarılınır. Bir el yumruk yapılıp başparmak tarafı, GÖBEK DELİĞİ İLE GÖĞÜS KEMİĞİNİN (sternum) ALT UCU ARASINA yerleştirilir.\n3. Diğer elle yumruk kavranır ve kuvvetlice İÇE VE YUKARI DOĞRU 5 kez bastırılır.\n4. Cisim çıkıncaya kadar 5 sırt vuruşu + 5 Heimlich basısı dönüşümlü sürdürülür. Hasta bilincini kaybederse sert zemine yatırılıp 112 aranır ve 30:2 TYD'ye başlanır.",
        egitmenNotu:
          "Gebe veya aşırı kilolu kişilerde karın yerine göğüs kemiğinin alt yarısına (kalp masajı noktasına) içe doğru bası yapılır.",
      },
      {
        baslik: "Bebeklerde (0–1 Yaş) Tam Tıkanma Müdahalesi",
        metin:
          "Bebeklere KESİNLİKLE KARINA BASI (Heimlich) UYGULANMAZ; iç organları zarar görür!\n1. Bebek kurtarıcının bir önkolu üzerine yüzüstü yatırılır, başı gövdesinden AŞAĞIDA olacak şekilde çenesi desteklenir.\n2. İki kürek kemiği arasına elin topuğuyla 5 kez hafif-orta şiddette sırt vuruşu yapılır.\n3. Cisim çıkmazsa bebek diğer kol üzerine sırtüstü çevrilir (baş yine aşağıda), göğüs kemiğinin alt yarısına İKİ PARMAKLA 5 kez göğüs basısı uygulanır.\n4. Cisim çıkana kadar 5 sırt + 5 göğüs basısı dönüşümlü tekrarlanır; bilinç kapanırsa TYD'ye geçilir.",
      },
    ],
    anahtarNoktalar: [
      "Kısmi tıkanma (öksürebiliyor): dokunma, su verme, öksürmeye teşvik et.",
      "Tam tıkanma (ses yok, morarma, eller boyunda): 5 sırt vuruşu + 5 Heimlich basısı.",
      "Heimlich noktası: göbek ile göğüs kemiği ucu arası; yön: İÇE VE YUKARI.",
      "Bebeklerde karına bası yapılmaz: baş aşağıda 5 sırt vuruşu + 2 parmakla 5 göğüs basısı.",
      "Tıkanan kişinin bilinci kapanırsa derhal 30:2 TYD başlatılır.",
    ],
  },
  {
    id: "iy-kanama-sok",
    dersId: "ilkyardim",
    baslik: "Kanamalar, Turnike, Uzuv Kopması ve Şok",
    ozet:
      "Atardamar/toplardamar kanaması, doğru turnike (15-20 dk kuralı), burun-kulak kanaması, kopmuş uzuv ve şok.",
    ikon: "water",
    okumaSuresiDk: 10,
    kapakGorsel: "kanama-turleri",
    bolumler: [
      {
        baslik: "Kanama Türleri ve Kanamayı Durdurma Basamakları",
        metin:
          "Kanamalar damar tipine göre üçe ayrılır:\n• Atardamar Kanaması: En tehlikeli kanamadır. Oksijenli olduğu için AÇIK KIRMIZI renktedir ve kalp atımlarıyla uyumlu olarak FIŞKIRIR ve kesik kesik akar. Kısa sürede hayatı tehdit eder.\n• Toplardamar Kanaması: KOYU KIRMIZI renktedir, taşma ve sızma şeklinde sürekli akar.\n• Kılcal Damar Kanaması: Küçük kabarcıklar hâlinde yavaş sızar, genellikle kolay durur.\n\nDış Kanamalarda Müdahale Sırası:\n1. Temiz bezle kanayan yere DOĞRUDAN BASKI yap (ilk bez kanla ıslanırsa KALDIRMA, üzerine ikinci temiz bez koy!).\n2. Kanayan bölgeyi (kırık yoksa) KALP SEVİYESİNİN ÜZERİNE kaldır.\n3. Kanama sürerse kanayan bölgeye en yakın ÜST ATARDAMAR BASKI NOKTASINA parmakla baskı uygula.\n4. Tüm yöntemler yetersiz kalır veya uzuv kopması varsa son çare olarak TURNİKE uygula.",
        gorsel: "kanama-turleri",
        sinavTuzagi:
          "Kanla ıslanan ilk sargı bezi ASLA kaldırılmaz! Kaldırılırsa yeni oluşan pıhtı bozulur ve kanama yeniden başlar; üzerine yeni bez eklenerek baskıya devam edilir.",
      },
      {
        baslik: "Turnike (Boğucu Sargı) Kuralları ve Kopmuş Uzuv Taşıma",
        metin:
          "Turnike yalnızca çok sayıda yaralının bulunduğu ortamda tek ilk yardımcı varsa, yaralı güç koşullarda taşınacaksa, uzuv kopması varsa veya baskı noktalarıyla durmayan şiddetli kanamalarda SON ÇARE olarak uygulanır:\n• Yalnızca TEK KEMİKLİ bölgelere (üst kol veya uyluk) bağlanır.\n• İp, tel, kablo gibi ince kesici malzemeler kullanılmaz; en az 8–10 CM GENİŞLİĞİNDE bez/kravat/eşarp kullanılır.\n• Dokuların ölmemesi (kangren olmaması) için 15–20 DAKİKADA BİR 5–10 SANİYE GEVŞETİLİR.\n• Turnikenin üzeri ASLA ÖRTÜLMEZ; bağlandığı saat kâğıda yazılıp hastanın üzerine (veya alnına 'T' harfiyle) not edilir.\n\nKopmuş Uzuv (Parmak, El, Kol) Nasıl Taşınır?\nKopmuş parça doğrudan buza veya suya KONULMAZ! Temiz nemli bir beze sarılıp ağzı kapalı su geçirmez bir plastik torbaya konur; bu torba da içi buzlu su dolu ikinci bir torbanın içine yerleştirilerek hastayla birlikte EN GEÇ 6 SAAT içinde hastaneye ulaştırılır.",
        egitmenNotu:
          "Burun kanamasında başı GERİYE ATMA — kan boğaza kaçar! Hasta oturtulur, baş hafifçe ÖNE EĞİLİR ve burun kanatları 5 dakika sıkılır. Kafa travması sonrası kulak veya burundan kan/açık sıvı geliyorsa kesinlikle tıkanmaz, sızması sağlanır ve kanayan kulak tarafına yan yatırılır.",
      },
      {
        baslik: "Şok Belirtileri ve Şok Pozisyonu (Ne Zaman Verilmez?)",
        metin:
          "Şok; kalp-damar sisteminin yaşamsal organlara yeterli kan gönderememesi sonucu oluşan ani tansiyon düşüklüğü ve dolaşım yetmezliğidir.\nBelirtileri: Kan basıncında düşme, hızlı ve zayıf nabız, hızlı ve yüzeysel solunum, ciltte soğukluk-solukluk-nemlilik, endişe/huzursuzluk, baş dönmesi, susuzluk hissi ve bilinç bulanıklığı.\n\nŞok Pozisyonu: Hasta sırtüstü yatırılır, bacakları 30 CM YUKARI kaldırılır, üzeri örtülerek vücut ısısı korunur ve yiyecek-içecek (su dahil!) VERİLMEZ.\nŞok Pozisyonunun VERİLMEYECEĞİ Durumlar: Kafa/beyin travması, göğüs yaralanması (nefes darlığı), omurga/boyun kırığı, bacak/kalça kırığı ve karın/iç kanama şüphesinde şok pozisyonu verilmez!",
        gorsel: "sok-pozisyonu",
      },
    ],
    anahtarNoktalar: [
      "Atardamar: açık kırmızı, fışkırır (en tehlikeli) · Toplardamar: koyu kırmızı, sızar.",
      "Kanayan bez kaldırılmaz, üstüne yeni temiz bez konur.",
      "Turnike: tek kemikli bölgeye, 8-10 cm geniş malzeme, 15-20 dk'da bir 5-10 sn gevşetilir, üzeri örtülmez.",
      "Kopmuş uzuv direkt buza konmaz: nemli bez → kapalı poşet → buzlu su poşeti (en geç 6 saat).",
      "Burun kanamasında baş hafif ÖNE eğilir ve burun kanatları 5 dk sıkılır.",
      "Şok pozisyonu: ayaklar 30 cm yukarı, üstü örtülür, su verilmez; baş/göğüs/omurga/bacak kırığında verilmez.",
    ],
  },
  {
    id: "iy-kirik-yanik",
    dersId: "ilkyardim",
    baslik: "Kırık, Çıkık, Burkulma, Yanık ve Delici Yaralanmalar",
    ozet:
      "Kırık-çıkık-burkulma tespit kuralları, yanık dereceleri, delici göğüs-karın yaraları ve batan cisimler.",
    ikon: "bandage",
    okumaSuresiDk: 10,
    kapakGorsel: "kirik-turleri",
    bolumler: [
      {
        baslik: "Kırık, Çıkık ve Burkulmada İlk Yardım (Tespit İlkeleri)",
        metin:
          "• Kırık: Kemik bütünlüğünün bozulmasıdır. Kapalı kırıkta deri sağlamdır; açık kırıkta kemik ucu deriyi delip dışarı çıkmıştır (kanama ve enfeksiyon riski yüksektir).\n• Çıkık: Eklem yüzeylerinin kalıcı olarak ayrılmasıdır.\n• Burkulma: Eklem bağlarının anlık zorlanma sonucu esnemesi veya yırtılmasıdır (soğuk uygulama, sıkıştırıcı bandaj, kalp seviyesine kaldırma yapılır).\n\nAltın Tespit (Sabitleme) Kuralları:\n1. Kırık veya çıkık KESİNLİKLE YERİNE OTURTULMAYA ÇALIŞILMAZ; bulunduğu pozisyonda sabitlenir.\n2. Atel (tespit malzemesi) kırık kemiğin bir alt ve bir üst eklemini de içine alacak uzunlukta olmalı ve yumuşak maddeyle (bez/pamuk) desteklenmelidir.\n3. Açık kırıkta kemik ucu içeri itilmez, üzeri temiz bezle kapatılır.\n4. Sabitleme öncesi ve sonrasında parmakların rengi, ısısı ve NABIZ/DOLAŞIMI mutlaka kontrol edilir.",
        gorsel: "kirik-turleri",
        sinavTuzagi:
          "Tespit edilen bölgenin alt tarafında soğukluk, morarma veya uyuşma oluşursa sargı çok sıkı bağlanmış demektir; hemen gevşetilmelidir!",
      },
      {
        baslik: "Delici Göğüs, Delici Karın Yaralanmaları ve Batan Cisimler",
        metin:
          "MEB sınavlarında son derece sık sorulan üç özel yaralanma kuralı:\n\n• Batan Cisim (bıçak, demir, cam): Vücuda saplanmış cisim KESİNLİKLE ÇIKARILMAZ! Çıkarılırsa iç kanama boşalır. Cisim etrafı temiz bezlerle sabitlenerek hasta hastaneye sevk edilir.\n• Delici Göğüs Yaralanması: Akciğer sönmesini önlemek için yara üzerine temiz plastik/naylon poşet konur ve ÜÇ KENARI BANTLANIP BİR KENARI AÇIK bırakılır (hava çıkabilir ama içeri giremez). Hasta YARI OTURUR pozisyonda tutulur.\n• Delici Karın Yaralanması: Dışarı çıkmış organlar ASLA İÇERİ İTİLMEZ! Üzeri temiz ve NEMLİ bir bezle örtülür. Yara enine ise bacaklar bükülüp sırtüstü yatırılır; yiyecek-içecek verilmez.",
        egitmenNotu:
          "Üç altın 'ASLA'yı unutma: Batan cismi çıkarma · Çıkan organı içeri itme · Kırık/çıkığı yerine oturtma!",
      },
      {
        baslik: "Yanıklar, Sıcak Çarpması ve Donma",
        metin:
          "Yanık Dereceleri: 1. derece (kızarıklık, ağrı — 48 saatte iyileşir), 2. derece (deride su dolu kabarcıklar — bül), 3. derece (tüm deri katmanları, sinirler yanmış, beyaz/siyah görünüm).\n\nYanıkta İlk Yardım: Yanık bölge en az 20 DAKİKA musluk/soğuk su altında tutulur (geniş yanıklarda hipotermi riski yüzünden suya tutulmaz, temiz nemli bezle örtülür). Su toplayan kabarcıklar (bül) ASLA PATLATILMAZ! Yanık üzerine yoğurt, diş macunu, salça, yağ veya merhem sürülmez. Takı/yüzükler şişme olmadan çıkarılır. Kimyasal yanıkta bölge en az 20 dk bol suyla yıkanır; elektrik yanığında önce AKIM KESİLİR.\n\nDonmada ise donmuş bölge sıcak suya sokulmaz, ovulmaz (karla ovmak dokuyu parçalar!); hasta ılık ortama alınır, kuru giysi giydirilir ve bilinci açıksa ılık şekerli içecek verilir.",
      },
    ],
    anahtarNoktalar: [
      "Kırık, çıkık ve burkulmada uzuv yerine oturtulmaz; bir alt ve bir üst eklemle birlikte atellenir.",
      "Vücuda batan cisim çıkarılmaz, etrafı desteklenerek sabitlenir.",
      "Delici göğüs yaralanmasında 3 kenarı bantlı (1 kenarı açık) örtü + yarı oturur pozisyon.",
      "Delici karın yaralanmasında dışarı çıkan organ içeri itilmez, nemli temiz bezle örtülür.",
      "Yanıkta 20 dk soğuk su; su kabarcığı patlatılmaz, yoğurt/diş macunu sürülmez.",
      "Donmada ovma/karla ovma yapılmaz; elektrik yanığında önce akım kesilir.",
    ],
  },
  {
    id: "iy-bilinc-tasima",
    dersId: "ilkyardim",
    baslik: "Bilinç Bozuklukları, Koma ve Yaralı Taşıma",
    ozet:
      "Bayılma, koma (yan yatış) pozisyonu, sara nöbeti, kan şekeri düşmesi, Rentek manevrası ve taşıma teknikleri.",
    ikon: "body",
    okumaSuresiDk: 9,
    kapakGorsel: "koma-pozisyonu",
    bolumler: [
      {
        baslik: "Bayılma (Senkop) ve Koma (Yan Yatış) Pozisyonu",
        metin:
          "• Bayılma (Senkop): Beyne giden kan akışının kısa süreli azalmasıyla oluşan geçici bilinç kaybıdır. Kişi sırtüstü yatırılır, ayakları 30 cm yukarı kaldırılır, sıkan giysiler gevşetilir, temiz hava sağlanır. Kusma varsa yan yatırılır; 1–2 dakikada kendine gelmezse 112 aranır.\n• Koma: Yutkunma ve öksürük gibi reflekslerin kaybolduğu, uyaranlara tepkisiz uzun süreli bilinç kaybıdır.\n\nKoma Pozisyonu (Yarı Yüzükoyun Yan Yatış): Bilinci KAPALI ancak SOLUNUMU VE NABZI OLAN hastaya verilir. Amacı dilin geriye kaçarak nefes borusunu tıkamasını ve kusmuğun akciğerlere kaçmasını (aspirasyon) önlemektir. Omurga/boyun yaralanması şüphesinde koma pozisyonu verilmez!",
        gorsel: "koma-pozisyonu",
        sinavTuzagi:
          "Koma pozisyonu ancak 'Bilinç KAPALI + Solunum VAR' ise verilir! Solunum yoksa koma pozisyonu değil, sırtüstü 30:2 TYD uygulanır!",
      },
      {
        baslik: "Sara (Epilepsi) Nöbeti, Kan Şekeri Düşmesi ve Göğüs Ağrısı",
        metin:
          "• Sara (Epilepsi) Nöbeti: Kasılmalar zorla engellenmeye çalışılmaz; ağzına kaşık, bez, parmak SOKULMAZ; soğan/kolonya koklatılmaz! Yalnızca çevredeki sert/kesici eşyalar uzaklaştırılır, başının altına yumuşak malzeme konur ve nöbetin kendi sürecini tamamlaması beklenir.\n• Kan Şekeri Düşmesi (Hipoglisemi): Ani terleme, titreme, baş dönmesi, hızlı nabız görülür. Bilinci AÇIKSA ağızdan şeker veya şekerli içecek verilir; bilinci kapalıysa ağızdan hiçbir şey verilmez, koma pozisyonu + 112.\n• Kalp Krizi / Göğüs Ağrısı: Hasta derhal dinlendirilir, YARI OTURUR pozisyon verilir, sıkan giysiler gevşetilir ve 112 aranır.",
      },
      {
        baslik: "Acil Çıkarma (Rentek Manevrası) ve Taşıma Teknikleri",
        metin:
          "Kaza aracındaki yaralı; YANGIN, PATLAMA, ARAÇ DEVRİLMESİ veya SOLUNUM DURMASI gibi hayati tehlike yoksa kesinlikle araçtan çıkarılmaz, 112 beklenir.\n\n• Rentek (Rautek) Manevrası: Hayati tehlike varsa yaralıyı omuriliğine zarar vermeden (baş-boyun-gövde eksenini bozmadan) araçtan tek kişiyle çıkarma tekniğidir. Ayaklarının pedala sıkışmadığı kontrol edilir, emniyet kemeri açılır, koltuk altından geçilerek baş-boyun omuza yaslanıp eksen düz tutularak dışarı çekilir.\n• Kısa Mesafe Sürükleme/Taşıma Yöntemleri:\n  - İtfaiyeci Yöntemi (Omuzda Taşıma): Tek kurtarıcıyla yürüyemeyen/bilinci kapalı kişiyi taşımada.\n  - Altın Beşik (4 veya 2 Elle): İki kurtarıcının ellerini kenetleyerek bilinci açık yaralıyı taşıması.\n  - Kaşık ve Köprü Teknikleri: 3–4 kurtarıcının omurga/ciddi travmalı yaralıyı tek parça hâlinde sedyeye aktarması (komutla ve senkronize).",
        tablo: {
          baslik: "Duruma Göre Doğru Pozisyon Özeti",
          kolonlar: ["Hasta Durumu", "Verilecek Pozisyon"],
          satirlar: [
            ["Bilinç kapalı + Solunum YOK", "Sırtüstü sert zemin → 30:2 TYD"],
            ["Bilinç kapalı + Solunum VAR", "Koma (yarı yüzükoyun yan yatış)"],
            ["Şok / Bayılma (travmasız)", "Sırtüstü, ayaklar 30 cm yukarı"],
            ["Göğüs yarası / Kalp / Solunum zehir.", "Yarı oturur pozisyon"],
            ["Araçta yangın / patlama tehlikesi", "Rentek manevrası ile çıkarma"],
          ],
        },
        egitmenNotu:
          "Taşımada temel ilke: Yaralıya en yakın mesafede çalış, sırtını dik tut, yükü beline değil BACAK KASLARINA ver ve baş-boyun-gövde eksenini koru!",
      },
    ],
    anahtarNoktalar: [
      "Bilinç kapalı + solunum var → Koma pozisyonu (omurga şüphesinde verilmez).",
      "Sara nöbetinde ağza hiçbir şey sokulmaz, kasılmalar engellenmez, çevre güvenliği sağlanır.",
      "Hipoglisemide bilinç açıksa şekerli içecek; göğüs ağrısında yarı oturur pozisyon.",
      "Hayati tehlike (yangın/patlama) yoksa yaralı araçtan çıkarılmaz.",
      "Rentek manevrası: baş-boyun-gövde eksenini bozmadan araçtan acil çıkarma tekniğidir.",
      "Yaralı taşırken yük bel yerine bacak kaslarına verilir.",
    ],
  },
];
