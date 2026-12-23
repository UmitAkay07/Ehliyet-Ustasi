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
          "İlk yardımcı ASLA ilaç vermez, teşhis koymaz ve iğne yapmaz (kişinin kendi reçeteli ilacını almasına yardım edebilir)! Önce kendi can güvenliğini korur, sakin kalır ve eldeki imkânlarla temel müdahaleyi yapar.",
      },
      {
        baslik: "KBK Temel Uygulamaları ve Hayat Kurtarma Zinciri",
        metin:
          "İlk yardımın temel uygulamaları 'KBK' harfleriyle özetlenir:\n1. Koruma: Kaza sonuçlarının ağırlaşmasını önlemek için olay yerinin değerlendirilmesi ve güvenliğin sağlanması.\n2. Bildirme: Olay/kazanın mümkün olan en hızlı şekilde 112 Acil Yardım Merkezi'ne bildirilmesi.\n3. Kurtarma (Müdahale): Olay yerinde hasta/yaralılara hızlı ancak sakin ve bilinçli müdahale edilmesi.\n\nHayat Kurtarma (Yaşam) Zinciri 4 halkadan oluşur:\n• 1. Halka: Kalp durmasını tanıma ve 112'yi arama → İLK YARDIMCI\n• 2. Halka: Erken göğüs basısı / Temel Yaşam Desteği (TYD) → İLK YARDIMCI\n• 3. Halka: OED (otomatik şok cihazı) ile erken şok verme → İLK YARDIMCI\n• 4. Halka: İleri yaşam desteği ve hastane bakımı → SAĞLIK EKİBİ\n\nEski kaynaklarda zincir '112 → TYD → ambulans → hastane' diye geçer ve yalnızca ilk iki halka ilk yardımcıya yazılır.",
        gorsel: "yasam-zinciri",
        sinavTuzagi:
          "Zincirin ilk halkası her zaman kalp durmasını tanıyıp 112'yi aramaktır. İleri yaşam desteği ve hastane tedavisi ise yalnızca sağlık ekibinin işidir!",
      },
      {
        baslik: "İlk Yardımcının Özellikleri ve Zehirlenmelerde İlk Yardım",
        metin:
          "İyi bir ilk yardımcı; insan vücudu hakkında temel bilgiye sahip, önce kendi can güvenliğini koruyan, sakin, kendine güvenli, pratik, eldeki olanakları değerlendirebilen, çevredeki kişileri organize edebilen ve iyi iletişim kurabilen kişidir.\n\nZehirlenmelerde Temel Kurallar (MEB Sık Sorulanlar):\n• Solunum Yolu Zehirlenmesi (karbonmonoksit / egzoz gazı): Hasta derhal temiz havaya çıkarılır, yarı oturur pozisyon verilir, bilinci kapalıysa koma pozisyonuna alınır ve 112 aranır.\n• Sindirim Yolu Zehirlenmesi: Ağız su ile çalkalanır. Kişi KUSTURULMAZ, yiyecek ve içecek verilmez; 112 aranır, 114 Ulusal Zehir Danışma Merkezi'nden bilgi alınır. Yakıcı madde ve petrol ürünlerinde (çamaşır suyu, tuz ruhu, asit, benzin, tiner) kusturmak özellikle tehlikelidir: yemek borusu ikinci kez yanar.\n• Deri Yolu Zehirlenmesi: Yaşam bulguları değerlendirilir, bulaşmış giysiler çıkarılır ve deri bol su ile 15–20 dakika yıkanır.",
      },
    ],
    anahtarNoktalar: [
      "İlk yardım olay yerinde, ilaçsız ve mevcut araç-gereçlerle yapılır.",
      "KBK sırası: Koruma → Bildirme (112) → Kurtarma.",
      "Hayat Kurtarma Zinciri: 112 → TYD → OED ile şok → ileri yaşam desteği. İlk üçünde ilk yardımcı görev alır.",
      "İlk yardımcı her şeyden önce kendi can güvenliğini sağlar.",
      "Zehirlenen kişi kusturulmaz; yakıcı madde ve petrol ürünlerinde bu özellikle tehlikelidir.",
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
          "Kaza yerine ulaşıldığında ikinci bir kazayı (zincirleme çarpışma, yangın, patlama) önlemek için sırasıyla şu adımlar uygulanır:\n1. Kazaya uğrayan araç mümkünse yolun güvenli kenarına alınır, KONTAK KAPATILIR, EL FRENİ ÇEKİLİR; araç LPG'li ise tüpün vanası kapatılır.\n2. Dörtlü flaşörler yakılır, aracın ön ve arkasına diğer sürücülerin 150 m'den görebileceği şekilde üçgen reflektör konur (viraj ve tepe üstünde araçtan en az 30'ar metre uzağa).\n3. Olay yerinde sigara içilmesine, kibrit/çakmak yakılmasına ve kıvılcım oluşturacak davranışlara kesinlikle izin verilmez.\n4. Meraklı kalabalık uzaklaştırılır; yaralılar hayati tehlike (yangın/patlama) yoksa yerinden oynatılmaz.",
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
          "Yaralının önce BİLİNÇ durumu kontrol edilir: yetişkinde omuzlara hafifçe dokunup 'İyi misiniz?' diye sorulur (bebekte ayak tabanına hafifçe vurulur, gözle takip ve sese yönelme izlenir). Bilinç yoksa derhal ilk yardımın ABC'sine geçilir:\n\n• A — Hava Yolu Açıklığı (Airway): Ağız içi gözle kontrol edilir; görünen yabancı cisim varsa çıkarılır (körlemesine parmak sokulmaz!). Baş geri-çene yukarı pozisyonu verilerek dilin geriye kaçması önlenir. (Boyun/omurga travması şüphesinde baş geriye itilmez, yalnızca alt çene itme manevrası uygulanır.)\n• B — Solunumun Değerlendirilmesi (Breathing): 'Bak-Dinle-Hisset' yöntemiyle EN FAZLA 10 SANİYE boyunca göğüs hareketine bakılır, soluk sesi dinlenir ve yanakta nefes sıcaklığı hissedilir.\n• C — Dolaşımın Değerlendirilmesi (Circulation): Ağır kanama ve şok bulguları kontrol edilir. Solunum yoksa nabız aramakla zaman kaybedilmez, hemen TYD'ye başlanır. (Nabız bakılacaksa yetişkin ve çocukta şah damarı, bebekte kol atardamarı kullanılır.)",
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
      "Yetişkin, çocuk ve bebekte 30:2 göğüs basısı ve suni solunum; derinlik, hız ve 112'yi arama.",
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
          "1. Bilinç yoksa 112 aratılır; yalnızsan 112'Yİ KENDİN ARA ve telefonu hoparlöre al. 10 sn Bak-Dinle-Hisset ile normal solunum yoksa hemen TYD'ye başla.\n2. Göğüs kemiğinin (sternum) üst ve alt ucu tespit edilip ALT YARISINA bir elin topuğu konur, diğer el üzerine kenetlenir.\n3. Kollar gövdeye dik (90°), dirsekler bükülmeden göğüs kafesi 5 CM aşağı inecek şekilde (göğüs yüksekliğinin 1/3'ü) dakikada 100–120 BASI hızında 30 göğüs basısı yapılır.\n4. Baş geri-çene yukarı pozisyonu verilir, burun delikleri kapatılır ve her biri 1 saniye sürecek, göğsü yükseltmeye yetecek 2 KURTARICI NEFES verilir.\n5. 30 bası + 2 solunum döngüsü; hasta normal nefes almaya başlayana, 112 ekibi devralana kadar kesintisiz sürdürülür; yorulunca başka bir ilk yardımcıyla yer değiştirilir. OED (otomatik şok cihazı) gelince hemen bağlanır, sesli komutları izlenir ve basılara devam edilir.",
        gorsel: "tyd-30-2",
        sinavTuzagi:
          "Güncel eğitimde yaş farkı yok: yalnızsan her yaşta 112'yi hemen ara, telefonu hoparlöre al ve TYD'ye başla. Eski kaynaklarda çocuk ve bebekte 'önce 5 tur TYD, sonra 112' yazar; karşına çıkarsa şaşırma.",
      },
      {
        baslik: "Yetişkin, Çocuk ve Bebekte TYD Karşılaştırması",
        metin:
          "Tek ilk yardımcı her yaşta 30 göğüs basısı + 2 suni solunum uygular ve göğüs basısıyla başlar. Çocuk (1–8 yaş) ve bebekte (0–1 yaş) iki ilk yardımcı varsa oran 15:2 olur. Yaşa göre değişen; basının nasıl yapıldığı ve ne kadar derin olduğudur. (Eski kaynaklarda çocuk ve bebekte 2 nefesle başlanır.)",
        tablo: {
          baslik: "Yetişkin · Çocuk · Bebek TYD Farkları",
          kolonlar: ["Kriter", "Yetişkin", "Çocuk (1-8)", "Bebek (0-1)"],
          satirlar: [
            ["Yalnızsan 112", "Hemen ara (hoparlör)", "Hemen ara (hoparlör)", "Hemen ara (hoparlör)"],
            ["TYD Başlangıcı", "30 göğüs basısı", "30 göğüs basısı", "30 göğüs basısı"],
            ["El Kullanımı", "İki el kenetli", "Tek el (gerekirse iki)", "İki parmak"],
            ["Bası Derinliği", "5 cm (1/3)", "5 cm (1/3)", "4 cm (1/3)"],
            ["Oran (tek kişi)", "30:2", "30:2 (iki kişi 15:2)", "30:2 (iki kişi 15:2)"],
            ["Bası Hızı", "100-120/dk", "100-120/dk", "100-120/dk"],
            ["Suni Solunum", "Ağızdan ağıza", "Ağızdan ağıza", "Ağız + burun birlikte"],
          ],
        },
      },
    ],
    anahtarNoktalar: [
      "Kalp durmasında 4–6 dakika içinde beyin hasarı başlar.",
      "Tek ilk yardımcı her yaşta 30:2 uygular, hız 100–120 bası/dk'dır; çocuk ve bebekte iki kişiyle 15:2.",
      "Bası derinliği: yetişkin ve çocukta 5 cm, bebekte 4 cm (göğüs kafesinin 1/3'ü).",
      "El tekniği: yetişkin iki el, çocuk tek el, bebek iki parmak (ağız+burun birlikte nefes).",
      "Yalnızsan her yaşta 112'yi hemen ara, telefonu hoparlöre al ve TYD'ye başla.",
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
          "Bebeklere KESİNLİKLE KARINA BASI (Heimlich) UYGULANMAZ; iç organları zarar görür!\n1. Bebek kurtarıcının bir önkolu üzerine yüzüstü yatırılır, başı gövdesinden AŞAĞIDA olacak şekilde çenesi desteklenir.\n2. İki kürek kemiği arasına elin topuğuyla 5 kez sertçe sırt vuruşu yapılır.\n3. Cisim çıkmazsa bebek diğer kol üzerine sırtüstü çevrilir (baş yine aşağıda), göğüs kemiğinin alt yarısına İKİ PARMAKLA 5 kez göğüs basısı uygulanır.\n4. Cisim çıkana kadar 5 sırt + 5 göğüs basısı dönüşümlü tekrarlanır; bilinç kapanırsa TYD'ye geçilir.",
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
      "Atardamar/toplardamar kanaması, doğru turnike uygulaması, burun-kulak kanaması, kopmuş uzuv ve şok.",
    ikon: "water",
    okumaSuresiDk: 10,
    kapakGorsel: "kanama-turleri",
    bolumler: [
      {
        baslik: "Kanama Türleri ve Kanamayı Durdurma Basamakları",
        metin:
          "Kanamalar damar tipine göre üçe ayrılır:\n• Atardamar Kanaması: En tehlikeli kanamadır. Oksijenli olduğu için AÇIK KIRMIZI renktedir ve kalp atımlarıyla uyumlu olarak FIŞKIRIR ve kesik kesik akar. Kısa sürede hayatı tehdit eder.\n• Toplardamar Kanaması: KOYU KIRMIZI renktedir, taşma ve sızma şeklinde sürekli akar.\n• Kılcal Damar Kanaması: Küçük kabarcıklar hâlinde yavaş sızar, genellikle kolay durur.\n\nDış Kanamalarda Müdahale Sırası:\n1. Temiz bezle kanayan yere en az 5 dakika ara vermeden DOĞRUDAN BASKI yap.\n2. Bez kanla ıslanırsa KALDIRMA, üzerine ikinci temiz bez koy.\n3. Basınçlı bandaj uygula.\n4. Durmayan ağır kol-bacak kanamasında veya uzuv kopmasında TURNİKE uygula.\n(Eski kaynaklarda kanayan yeri kalp seviyesinin üzerine kaldırma ve atardamar baskı noktasına basma adımları da geçer.)",
        gorsel: "kanama-turleri",
        sinavTuzagi:
          "Kanla ıslanan ilk sargı bezi ASLA kaldırılmaz! Kaldırılırsa yeni oluşan pıhtı bozulur ve kanama yeniden başlar; üzerine yeni bez eklenerek baskıya devam edilir.",
      },
      {
        baslik: "Turnike (Boğucu Sargı) Kuralları ve Kopmuş Uzuv Taşıma",
        metin:
          "Turnike; çok sayıda yaralı varken tek ilk yardımcıysan, yaralı güç koşullarda taşınacaksa, uzuv kopması varsa veya doğrudan baskıyla durmayan ağır kol-bacak kanamalarında uygulanır:\n• TEK KEMİKLİ bölgelere (üst kol veya uyluk) bağlanır; uzuv kopmasında ön kol ve bacağa da uygulanabilir.\n• İp, tel, kablo gibi ince kesici malzemeler kullanılmaz; GENİŞ (yaklaşık 8–10 cm) ve esnemeyen bez/kravat/eşarp kullanılır.\n• Takıldıktan sonra 112 ekibi gelene kadar GEVŞETİLMEZ ve AÇILMAZ. (Eski kaynaklardaki '15–20 dakikada bir gevşetme' kuralı güncel Sağlık Bakanlığı eğitiminde kaldırıldı.)\n• Turnikenin üzeri ASLA ÖRTÜLMEZ; bağlandığı saat görünür bir yere mutlaka yazılır.\n\nKopmuş Uzuv (Parmak, El, Kol) Nasıl Taşınır?\nKopmuş parça doğrudan buza veya suya KONULMAZ! Yıkanmaz; temiz bir beze sarılıp ağzı kapalı su geçirmez bir plastik torbaya konur; bu torba da içi buzlu su dolu ikinci bir torbanın içine yerleştirilerek hastayla birlikte EN GEÇ 6 SAAT içinde hastaneye ulaştırılır.",
        egitmenNotu:
          "Burun kanamasında başı GERİYE ATMA — kan boğaza kaçar! Hasta oturtulur, baş hafifçe ÖNE EĞİLİR ve burun kanatları 10–15 dakika sıkılır; 15 dakikadan sonra kanama sürerse 112 aranır. Kafa travması sonrası kulak veya burundan kan/açık sıvı geliyorsa kesinlikle tıkanmaz, sızması sağlanır ve kanayan kulak tarafına yan yatırılır.",
      },
      {
        baslik: "Şok Belirtileri ve Şok Pozisyonu (Ne Zaman Verilmez?)",
        metin:
          "Şok; kalp-damar sisteminin yaşamsal organlara yeterli kan gönderememesi sonucu oluşan ani tansiyon düşüklüğü ve dolaşım yetmezliğidir.\nBelirtileri: Kan basıncında düşme, hızlı ve zayıf nabız, hızlı ve yüzeysel solunum, ciltte soğukluk-solukluk-nemlilik, endişe/huzursuzluk, baş dönmesi, susuzluk hissi ve bilinç bulanıklığı.\n\nŞok Pozisyonu: Hasta sırtüstü yatırılır, bacakları yaklaşık 30 CM YUKARI kaldırılır, üzeri örtülerek vücut ısısı korunur ve yiyecek-içecek (su dahil!) VERİLMEZ.\nŞok Pozisyonunun VERİLMEYECEĞİ Durumlar: Baş, göğüs veya omurga yaralanması, kalça/bacak kırığı, çoklu yaralanma ve kalp krizi şüphesinde ya da hareket ağrıya neden oluyorsa şok pozisyonu verilmez!",
        gorsel: "sok-pozisyonu",
      },
    ],
    anahtarNoktalar: [
      "Atardamar: açık kırmızı, fışkırır (en tehlikeli) · Toplardamar: koyu kırmızı, sızar.",
      "Kanayan bez kaldırılmaz, üstüne yeni temiz bez konur.",
      "Turnike: tek kemikli bölgeye, geniş malzemeyle; saati yazılır, üzeri örtülmez, 112 gelene kadar gevşetilmez.",
      "Kopmuş uzuv direkt buza konmaz: temiz bez → kapalı poşet → buzlu su poşeti (en geç 6 saat).",
      "Burun kanamasında baş hafif ÖNE eğilir ve burun kanatları 10–15 dk sıkılır.",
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
          "MEB sınavlarında son derece sık sorulan üç özel yaralanma kuralı:\n\n• Batan Cisim (bıçak, demir, cam): Vücuda saplanmış cisim KESİNLİKLE ÇIKARILMAZ! Çıkarılırsa kanama artar. Cismin etrafı temiz bezlerle sabitlenerek hasta hastaneye sevk edilir.\n• Delici Göğüs Yaralanması: Bilinci açık hasta YARI OTURUR pozisyonda tutulur. Yara açık bırakılır ya da hava geçişini tıkamayan temiz bezle örtülür, 112 aranır. (Eski kaynaklarda üç kenarı bantlı, bir kenarı açık naylon örtü anlatılır.)\n• Delici Karın Yaralanması: Dışarı çıkmış organlar ASLA İÇERİ İTİLMEZ! Üzeri temiz ve NEMLİ bir bezle örtülür. Yara enine ise bacaklar bükülüp sırtüstü yatırılır; yiyecek-içecek verilmez.",
        egitmenNotu:
          "Üç altın 'ASLA'yı unutma: Batan cismi çıkarma · Çıkan organı içeri itme · Kırık/çıkığı yerine oturtma!",
      },
      {
        baslik: "Yanıklar, Sıcak Çarpması ve Donma",
        metin:
          "Yanık Dereceleri: 1. derece (kızarıklık, ağrı — genellikle bir haftada iyileşir), 2. derece (deride su dolu kabarcıklar — bül), 3. derece (tüm deri katmanları ve sinir uçları etkilenir; beyaz/kahverengi, kuru görünüm, ağrı duyulmaz), 4. derece (kas ve kemik de etkilenir, doku kömürleşir).\n\nYanıkta İlk Yardım: Yanık bölge en az 20 DAKİKA musluk/soğuk su altında tutulur (geniş yanıklarda hipotermi riski yüzünden suya tutulmaz, temiz nemli bezle örtülür). Su toplayan kabarcıklar (bül) ASLA PATLATILMAZ! Yanık üzerine yoğurt, diş macunu, salça, yağ veya merhem sürülmez. Takı/yüzükler şişme olmadan çıkarılır. Kimyasal yanıkta toz madde önce fırçalanır, sonra bölge en az 20 dk bol suyla yıkanır; elektrik yanığında önce AKIM KESİLİR, yüksek gerilimde yaklaşılmaz.\n\nSıcak Çarpması: Cilt sıcak, kırmızı ve kurudur; baş ağrısı ve bilinç bulanıklığı görülür. Kişi serin yere alınır, giysileri gevşetilir, ıslak bezle soğutulur ve 112 aranır. Bilinci açıksa su içirilir; bilinci kapalıysa ağızdan bir şey verilmez.\n\nDonmada ise donmuş bölge sıcak suya sokulmaz, ovulmaz (karla ovmak dokuyu parçalar!); hasta ılık ortama alınır, kuru giysi giydirilir ve bilinci açıksa ılık şekerli içecek verilir.",
      },
      {
        baslik: "Hayvan Isırması, Böcek Sokması ve Yabancı Cisim",
        metin:
          "• Köpek/Kedi Isırması: Yara 10–15 dakika sabun ve soğuk suyla yıkanır, temiz bezle kapatılır. Kuduz ve tetanos aşısı için mutlaka sağlık kuruluşuna gidilir.\n• Arı Sokması: Görünen iğne deri üstünden uzaklaştırılır, bölge yıkanır ve soğuk uygulanır. Nefes darlığı, yüzde ve boğazda şişme varsa ya da ağız içinden sokulmuşsa 112 aranır.\n• Yılan Sokması: Kişi hareket ettirilmez, takılar çıkarılır, 112 aranır. Yara kesilmez, EMİLMEZ ve turnike uygulanmaz.\n• Göze Kaçan Toz: Göz ovulmaz, bol suyla yıkanır. Göze BATAN cisim çıkarılmaz.\n• Kulağa Kaçan Cisim: Sivri bir şeyle çıkarılmaya çalışılmaz, sağlık kuruluşuna gidilir.",
      },
    ],
    anahtarNoktalar: [
      "Kırık, çıkık ve burkulmada uzuv yerine oturtulmaz; bir alt ve bir üst eklemle birlikte atellenir.",
      "Vücuda batan cisim çıkarılmaz, etrafı desteklenerek sabitlenir.",
      "Delici göğüs yaralanmasında yarı oturur pozisyon; yara açık bırakılır veya tıkamayan temiz bezle örtülür.",
      "Delici karın yaralanmasında dışarı çıkan organ içeri itilmez, nemli temiz bezle örtülür.",
      "Yanıkta en az 20 dk soğuk su; su kabarcığı patlatılmaz, yoğurt/diş macunu sürülmez.",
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
          "• Bayılma (Senkop): Beyne giden kan akışının kısa süreli azalmasıyla oluşan geçici bilinç kaybıdır. Kişi sırtüstü yatırılır, ayakları 30 cm yukarı kaldırılır, sıkan giysiler gevşetilir, temiz hava sağlanır. Kusma varsa yan yatırılır; 1–2 dakikada kendine gelmezse 112 aranır.\n• Koma: Yutkunma ve öksürük gibi reflekslerin kaybolduğu, uyaranlara tepkisiz uzun süreli bilinç kaybıdır.\n\nDerlenme (Koma) Pozisyonu — Yarı Yüzükoyun Yan Yatış: Bilinci KAPALI ancak NORMAL SOLUNUMU OLAN hastaya verilir. Amacı dilin geriye kaçarak nefes borusunu tıkamasını ve kusmuğun akciğerlere kaçmasını (aspirasyon) önlemektir. Omurga/boyun yaralanması şüphesinde yaralı gereksiz yere oynatılmaz; bilinci kapalı ve soluyorsa baş-boyun-gövde aynı hizada tutularak bu pozisyona çevrilir, mümkünse yardım alınır.",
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
          "Kaza aracındaki yaralı; YANGIN, PATLAMA, ARAÇ DEVRİLMESİ veya SOLUNUM DURMASI gibi hayati tehlike yoksa kesinlikle araçtan çıkarılmaz, 112 beklenir.\n\n• Rentek (Rautek) Manevrası: Hayati tehlike varsa yaralıyı omuriliğine zarar vermeden (baş-boyun-gövde eksenini bozmadan) araçtan tek kişiyle çıkarma tekniğidir. Ayaklarının pedala sıkışmadığı kontrol edilir, emniyet kemeri açılır, koltuk altından geçilerek baş-boyun omuza yaslanıp eksen düz tutularak dışarı çekilir.\n• Kısa Mesafe Sürükleme/Taşıma Yöntemleri:\n  - İtfaiyeci Yöntemi (Omuzda Taşıma): Tek kurtarıcıyla yürüyemeyen/bilinci kapalı kişiyi taşımada.\n  - Altın Beşik (4 veya 2 Elle): İki kurtarıcının ellerini kenetleyerek bilinci açık yaralıyı taşıması.\n  - Kaşık Tekniği: Yaralıya tek taraftan ulaşılabiliyorsa 3 ilk yardımcıyla; Köprü Tekniği: iki taraftan ulaşılabiliyorsa 4 ilk yardımcıyla sedyeye alma. Omurga şüphesinde baş-boyun-gövde hizası korunur, hareketler tek kişinin komutuyla yapılır.",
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
      "Bilinç kapalı + solunum var → derlenme (koma) pozisyonu; omurga şüphesinde baş-boyun-gövde hizası korunarak çevrilir.",
      "Sara nöbetinde ağza hiçbir şey sokulmaz, kasılmalar engellenmez, çevre güvenliği sağlanır.",
      "Hipoglisemide bilinç açıksa şekerli içecek; göğüs ağrısında yarı oturur pozisyon.",
      "Hayati tehlike (yangın/patlama) yoksa yaralı araçtan çıkarılmaz.",
      "Rentek manevrası: baş-boyun-gövde eksenini bozmadan araçtan acil çıkarma tekniğidir.",
      "Yaralı taşırken yük bel yerine bacak kaslarına verilir.",
    ],
  },
];
