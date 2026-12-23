import type { Konu } from "@/types";

export const MOTOR_KONULARI: Konu[] = [
  {
    id: "mt-motor-calisma",
    dersId: "motor",
    baslik: "Motorun Yapısı ve 4 Zamanlı Çalışma Prensibi",
    ozet:
      "İçten yanmalı motorun ana parçaları, 4 zamanlı çalışma çevrimi, benzinli ve dizel motor farkları.",
    ikon: "cog",
    okumaSuresiDk: 9,
    kapakGorsel: "dort-zaman",
    bolumler: [
      {
        baslik: "Motor Nedir ve Temel Parçaları Nelerdir?",
        metin:
          "Motor; yakıttan elde ettiği ISI ENERJİSİNİ MEKANİK ENERJİYE (harekete) çeviren makinedir. İçten yanmalı motorlarda yakıt silindirlerin içinde yanar.\n\nMotorun Temel Parçaları:\n• Silindir Bloğu (Motor Bloğu): Pistonların içinde aşağı-yukarı hareket ettiği ana gövdedir.\n• Silindir Kapağı: Bloğun üstünü kapatır; emme-egzoz supaplarını, bujileri (veya enjektörleri) ve yanma odasını taşır. Blokla arasında sızdırmazlık sağlayan SİLİNDİR KAPAK CONTASI bulunur.\n• Piston ve Biyel Kolu (Piston Kolu): Yanma basıncını krank miline ileten hareketli parçalardır.\n• Krank Mili: Pistonun doğrusal (aşağı-yukarı) hareketini DÖNME hareketine çevirir.\n• Eksantrik (Kam) Mili: Supapların zamanında açılıp kapanmasını sağlar (hareketini krank milinden triger kayışı/zinciriyle alır).\n• Karter: Motorun en altındaki YAĞ DEPOSUDUR.",
        egitmenNotu:
          "Sınavda en sık çıkan 2 parça: Karter = motor yağının deposu · Krank mili = doğrusal hareketi dönme hareketine çeviren ana mil!",
      },
      {
        baslik: "4 Zamanlı Motor Çevrimi (Emme · Sıkıştırma · Ateşleme · Egzoz)",
        metin:
          "Günümüz otomobil motorlarının büyük çoğunluğu 4 zamanlıdır (krank mili 2 tam tur döner, 1 iş üretilir):\n\n1. EMME ZAMANI: Emme supabı açılır, piston aşağı iner. Benzinli motorda HAVA + YAKIT karışımı, dizel motorda ise YALNIZCA TEMİZ HAVA silindire emilir.\n2. SIKIŞTIRMA ZAMANI: Her iki supap da kapalıdır. Piston yukarı çıkarak silindir içindeki gazı yüksek basınç ve sıcaklığa sıkıştırır.\n3. ATEŞLEME (İŞ / YANMA) ZAMANI: Motorun güç ürettiği tek zamandır! Benzinli motorda BUJİ kıvılcım çakarak karışımı ateşler; dizel motorda ise yüksek sıcaklıktaki sıkışmış havanın üzerine ENJEKTÖRLE MAZOT püskürtülerek kendiliğinden yanma gerçekleşir. Basınç pistonu hızla aşağı iter.\n4. EGZOZ ZAMANI: Egzoz supabı açılır, piston yukarı çıkarken yanmış gazları egzoz borusundan dışarı atar.",
        gorsel: "dort-zaman",
        tablo: {
          baslik: "Benzinli ve Dizel Motor Karşılaştırması",
          kolonlar: ["Özellik", "Benzinli (LPG) Motor", "Dizel Motor"],
          satirlar: [
            ["Emme zamanında alınan", "Hava + Benzin karışımı", "Sadece temiz hava"],
            ["Ateşleme yöntemi", "Buji kıvılcımı ile", "Sıkışmış sıcak havaya mazot püskürterek"],
            ["Soğuk hava yardımcısı", "Jikle / elektronik enjeksiyon", "Kızdırma (ısıtma) bujisi (spiral simge)"],
            ["Tork ve yakıt tüketimi", "Sessiz, yüksek devir", "Yüksek tork, düşük yakıt tüketimi"],
          ],
        },
        sinavTuzagi:
          "Dizel motorlarda ATEŞLEME BUJİSİ YOKTUR! Dizelde yalnızca soğuk havada ön ısıtma yapan 'kızdırma bujisi' bulunur; yanma yüksek basınçlı sıcak havaya motorin püskürtülerek gerçekleşir.",
      },
      {
        baslik: "Elektrikli ve Hibrit Araçların Farkı",
        metin:
          "Tam elektrikli (BEV) araçlarda içten yanmalı motor, egzoz, motor yağı ve klasik çok kademeli şanzıman bulunmaz; yüksek voltajlı batarya elektrik motorunu besler ve egzoz emisyonu sıfırdır. Hibrit (HEV/PHEV) araçlar ise hem içten yanmalı motoru hem de elektrik motorunu birlikte kullanarak yakıt tasarrufu sağlar; frenleme sırasında enerjiyi geri kazanarak (rejeneratif frenleme) bataryayı şarj eder.",
      },
    ],
    anahtarNoktalar: [
      "Motor, ısı enerjisini mekanik enerjiye çevirir.",
      "4 zaman sırası: Emme → Sıkıştırma → Ateşleme (İş) → Egzoz.",
      "Benzinli motorda emmede hava+yakıt alınır ve buji ile ateşlenir.",
      "Dizel motorda emmede sadece hava alınır ve enjektörle mazot püskürtülerek ateşlenir.",
      "Karter motor yağının deposudur; krank mili doğrusal hareketi dönme hareketine çevirir.",
    ],
  },
  {
    id: "mt-yaglama-sogutma",
    dersId: "motor",
    baslik: "Yağlama ve Soğutma Sistemleri",
    ozet:
      "Yağ çubuğu kontrolü, kırmızı yağ ve hararet lambası, V kayışı kopması, termostat, antifriz ve radyatör.",
    ikon: "thermometer",
    okumaSuresiDk: 10,
    kapakGorsel: "gosterge-renkler",
    bolumler: [
      {
        baslik: "Yağlama Sisteminin Görevleri ve Yağ Seviyesi Kontrolü",
        metin:
          "Motor yağı sürtünen metal parçalar arasında ince bir film tabakası oluşturarak: 1) Sürtünmeyi ve aşınmayı azaltır, 2) Parçaların soğumasına yardımcı olur, 3) Metal talaşlarını ve kiri temizler (yağ filtresinde tutar), 4) Segmanlar arasında sızdırmazlık sağlar.\n\nMotor Yağı Nasıl Kontrol Edilir? Araç DÜZ BİR ZEMİNE park edilir, motor stop edildikten sonra yağın kartere süzülmesi için 4–5 DAKİKA beklenir. Yağ çubuğu çıkarılıp temiz bir bezle silinir, tekrar yerine takılıp çıkarılır. Yağ izi çubuktaki iki çizgi (MIN – MAX) arasında olmalıdır. Yağ eksilmişse aynı özellikte yağ eklenir; yağ rengi sütlü kahverengi/köpüklü ise motora SOĞUTMA SUYU KARIŞMIŞ (silindir kapak contası yanık) demektir!",
        sinavTuzagi:
          "Seyir hâlindeyken gösterge panelinde KIRMIZI YAĞ BASINCI LAMBASI (yağdanlık) yanarsa motor DERHAL güvenli yerde durdurulur ve kontak kapatılır! Yağsız çalışan motor saniyeler içinde yatak sarar (kilitlenir).",
      },
      {
        baslik: "Soğutma Sistemi, Termostat, Antifriz ve V Kayışı",
        metin:
          "Soğutma sistemi, motorun aşırı ısınmasını önleyerek ideal çalışma sıcaklığında (yaklaşık 90°C) kalmasını sağlar. Temel parçaları: radyatör, su pompası (devirdaim), soğutma fanı, termostat ve su kanallarıdır.\n\n• Termostat: Motor soğukken kapalı kalarak motorun çabuk ısınmasını sağlar; motor çalışma sıcaklığına ulaşınca açılarak suyun radyatörden dolaşmasını sağlar. Termostat KAPALI takılı kalırsa motor HARARET yapar; AÇIK takılı kalırsa motor geç ısınır ve yakıt tüketimi artar.\n• Antifriz: Soğutma suyunun kışın DONMASINI, yazın KAYNAMASINI önler ve paslanmayı (korozyonu) engeller; DÖRT MEVSİM kullanılmalıdır.\n• V (Vantilatör) Kayışı Koparsa: Alternatör ve (çoğu araçta) su pompası dönmeyeceği için gösterge panelinde HEM ŞARJ (AKÜ) HEM HARARET LAMBASI yanar; araç derhal durdurulmalıdır!",
        tablo: {
          baslik: "Motor Hararet Yaptığında Ne Yapılır / Ne Yapılmaz?",
          kolonlar: ["DOĞRU UYGULAMA", "KESİNLİKLE YASAK (TEHLİKELİ)"],
          satirlar: [
            ["Aracı güvenli kenara çek, klimayı kapat", "Sıcak radyatör kapağını hemen açma (buhar yakar!)"],
            ["Motoru durdur, kaputu açıp kendiliğinden soğumasını bekle", "Aşırı sıcak motora soğuk su dökme (blok çatlar!)"],
            ["Kapağı kalın bezle, motor soğuyunca kademeli aç", "Hararet lambası kırmızıdayken sürmeye devam etme"],
          ],
        },
        egitmenNotu:
          "Kural: Sıcak motora soğuk su koyarsan silindir bloğu veya kapağı çatlar! Su ilave etmek için motorun ılınmasını bekle ve ılık-temiz su/antifriz karışımı ekle.",
      },
    ],
    anahtarNoktalar: [
      "Yağ seviyesi düz zeminde, motor durduktan 4-5 dk sonra çubuktaki iki çizgi arasında ölçülür.",
      "Yağ basıncı (yağdanlık) kırmızı lambası yanarsa motor DERHAL durdurulur.",
      "Termostat motoru ideal çalışma sıcaklığında (90°C) tutar; kapalı takılırsa hararet yapar.",
      "Antifriz hem donmayı hem paslanmayı/kaynamayı önlediği için dört mevsim kullanılır.",
      "V kayışı koparsa hem şarj (akü) hem hararet lambası birlikte yanar.",
      "Hararet yapmış sıcak radyatör kapağı hemen açılmaz ve sıcak motora soğuk su eklenmez.",
    ],
  },
  {
    id: "mt-yakit-atesleme",
    dersId: "motor",
    baslik: "Yakıt, Ateşleme ve Egzoz Sistemleri",
    ozet:
      "Hava-yakıt filtreleri, egzoz duman renklerinin anlamı, LPG %80 kuralı, yanlış yakıt ve katalitik konvertör.",
    ikon: "flame",
    okumaSuresiDk: 9,
    kapakGorsel: "egzoz-renkler",
    bolumler: [
      {
        baslik: "Yakıt ve Ateşleme Sistemi Parçaları",
        metin:
          "Yakıt sistemi, motorun ihtiyaç duyduğu temiz yakıt ve havayı doğru oranda yanma odasına ulaştırır. Başlıca parçaları: yakıt deposu, yakıt pompası, yakıt filtresi, hava filtresi ve enjektörlerdir.\n\n• Hava Filtresi Tıkanırsa: Motora yeterli hava girmez, yakıt karışımı ZENGİNLEŞİR, çekiş düşer, yakıt tüketimi artar ve egzozdan SİYAH DUMAN çıkar.\n• Yakıt Filtresi Tıkanırsa: Motora yakıt düzenli gitmez, araç tekleme yapar, gaz yemez ve stop edebilir.\n• Ateşleme Sistemi (Benzinli): Akü → Kontak anahtarı → Endüksiyon (ateşleme) bobini (12 voltu 15.000–25.000 volta yükseltir) → Buji kabloları → Bujiler sırasıyla çalışır. Aşınmış veya kurum bağlamış bujiler zor çalışmaya, tekleme yapmaya ve fazla yakıt tüketimine yol açar.",
        egitmenNotu:
          "Dizel araçlarda yakıt tamamen biterse yakıt hattı HAVA YAPAR ve depo dolsa bile motor hemen çalışmaz; sistemin havasının alınması gerekir!",
      },
      {
        baslik: "Egzoz Duman Renklerine Göre Arıza Teşhisi",
        metin:
          "Egzozdan çıkan dumanın rengi, motordaki mekanik arızalar hakkında doğrudan ipucu verir ve MEB sınavlarında en çok sorulan araç tekniği konularından biridir:\n\n• Siyah Duman: Yakıt karışımı aşırı zengindir (yanmamış yakıt fazladır). Genellikle tıkalı hava filtresi, arızalı enjektör veya sensör kaynaklıdır.\n• Mavi Duman: Motor YAĞ YAKIYOR demektir. Aşınmış piston segmanları, silindir duvarı veya supap lastiklerinden yanma odasına yağ sızmaktadır.\n• Yoğun Beyaz Duman (motor sıcakken sürekli): Yanma odasına SOĞUTMA SUYU karışıyor demektir; en yaygın sebebi yanmış SİLİNDİR KAPAK CONTASIDIR. (Kışın motor ilk çalıştığında birkaç dakika görülen ince beyaz buhar ise normal su buharıdır.)",
        gorsel: "egzoz-renkler",
      },
      {
        baslik: "LPG Güvenliği, Yanlış Yakıt ve Katalitik Konvertör",
        metin:
          "• LPG Tankı %80 Doluluk Kuralı: LPG gazı sıcakta genleştiği için güvenlik şamandırası tankın en fazla %80'inin dolmasına izin verir; bu sınır aşılmamalıdır. Gaz kokusu alınırsa araç hemen stop edilir, kıvılcım/sigara yakılmaz ve bagajdaki tank vanası kapatılır.\n• Yanlış Yakıt Konulursa (örneğin dizel araca benzin): Araç KESİNLİKLE ÇALIŞTIRILMAZ, kontak bile açılmaz! Çekiciyle servise götürülüp depo boşaltılıp temizlenir.\n• Katalitik Konvertör & DPF & AdBlue: Egzoz gazındaki zararlı maddeleri (CO, NOx, partikül) azaltan çevre sistemleridir. Dizel araçlarda AdBlue sıvısı yakıt deposuna değil, kendi ayrı mavi kapaklı deposuna doldurulur.",
        sinavTuzagi:
          "Egzoz duman renklerini karıştırma: SİYAH = zengin yakıt/hava filtresi · MAVİ = motor yağ yakıyor · BEYAZ = silindir kapak contası/su kaçağı!",
      },
    ],
    anahtarNoktalar: [
      "Hava filtresi tıkanırsa karışım zenginleşir, yakıt artar ve siyah duman çıkar.",
      "Egzoz renkleri: Siyah = zengin yakıt · Mavi = yağ yakma · Beyaz = soğutma suyu/conta.",
      "Endüksiyon bobini aküden aldığı 12V akımı yüksek gerilime çevirip bujilere iletir.",
      "LPG tankı genleşme payı için en fazla %80 doldurulur.",
      "Yanlış yakıt konulursa araç kesinlikle çalıştırılmaz, depo boşaltılır.",
    ],
  },
  {
    id: "mt-aktarma",
    dersId: "motor",
    baslik: "Güç Aktarma Organları, Debriyaj ve Şanzıman",
    ozet:
      "Motor → Debriyaj → Şanzıman → Şaft → Diferansiyel → Aks → Tekerlek sırası, debriyaj kaçırma ve vites kuralları.",
    ikon: "options",
    okumaSuresiDk: 8,
    kapakGorsel: "vites-akisi",
    bolumler: [
      {
        baslik: "Güç Aktarma Organlarının Sırası ve Görevleri",
        metin:
          "Motorun ürettiği dönme hareketinin tekerleklere iletilmesini sağlayan sisteme güç aktarma organları denir. Sıralama şöyledir:\nMotor → Kavrama (Debriyaj) → Vites Kutusu (Şanzıman) → Şaft (Kardan Mili) → Diferansiyel → Akslar → Tekerlekler.\n\n• Kavrama (Debriyaj): Motor ile vites kutusu arasındaki güç aktarımını isteğe bağlı olarak keser veya iletir (kalkış ve vites değişimi için).\n• Vites Kutusu (Şanzıman): Araca ileri/geri hareket, ilk kalkışta yüksek çekiş gücü (tork) ve hızlandıkça ekonomik sürüş sağlar.\n• Şaft (Kardan Mili): Vites kutusundan aldığı hareketi diferansiyele iletir.\n• Diferansiyel: Şafttan gelen hareketi 90 derece çevirerek akslara iletir ve özellikle VİRAJLARDA DIŞ TEKERLEĞİN İÇ TEKERLEKTEN DAHA FAZLA DÖNMESİNİ sağlayarak aracın savrulmadan dönmesini mümkün kılar.\n• Akslar: Diferansiyelden aldığı hareketi tekerleklere aktarır.\n\nBu sıralama motoru önde olan, arkadan itişli araçlar içindir. Önden çekişli araçlarda şaft bulunmaz; vites kutusu ile diferansiyel aynı gövdededir.",
        gorsel: "vites-akisi",
        sinavTuzagi:
          "MEB sorusu: 'Virajlarda tekerleklerin farklı hızlarda dönmesini sağlayan güç aktarma organı hangisidir?' Cevap: DİFERANSİYEL!",
      },
      {
        baslik: "Doğru Debriyaj ve Vites Kullanımı (Balata Kaçırma Belirtisi)",
        metin:
          "• Sürüş sırasında sol ayak debriyaj pedalı üzerinde sürekli bekletilmez (yarım debriyaj alışkanlığı baskı-balatayı hızla yakar).\n• Debriyaj Balatası Aşındığında (Kaçırdığında): Gaza basılınca motor devri (RPM) yükselir, ses artar ancak araç aynı oranda hızlanmaz (özellikle yokuş çıkarken).\n• Geri Vites (R): Araç TAMAMEN DURMADAN geri vitese asla takılmaz; aksi hâlde şanzıman dişlileri kırılır.\n• Yokuş İnerken Vites Boşa Alınmaz: Aracı boşa almak motor frenini ortadan kaldırır, fren balatalarını aşırı ısıtır ve kontrolü tehlikeye atar; yokuş hangi viteste çıkılıyorsa benzer viteste inilmelidir.",
        egitmenNotu:
          "Ani ve sert kalkışlar (patinaj) hem debriyaj balatasını hem de lastikleri ve yakıt ekonomisini hızla tüketir; debriyajı kavrama noktasında yumuşak bırak!",
      },
    ],
    anahtarNoktalar: [
      "Güç aktarma sırası: Motor → Debriyaj → Vites kutusu → Şaft → Diferansiyel → Aks → Tekerlek.",
      "Diferansiyel virajlarda dış tekerleğin daha hızlı dönmesini sağlar.",
      "Debriyaj balatası kaçırıyorsa motor devri yükselir ama araç hızlanmaz.",
      "Araç tam durmadan geri vitese (R) takılmaz; yokuş inerken vites boşa alınmaz.",
      "Sürüşte ayak debriyaj pedalında sürekli bekletilmez.",
    ],
  },
  {
    id: "mt-fren",
    dersId: "motor",
    baslik: "Fren Sistemi, ABS, ESP ve Motor Freni",
    ozet:
      "Hidrolik fren, fren havası/nem tehlikesi, ABS-ESP-TCS farkı, el freni, fren müşiri ve uzun inişte motor freni.",
    ikon: "hand-left",
    okumaSuresiDk: 8,
    kapakGorsel: "abs-sema",
    bolumler: [
      {
        baslik: "Hidrolik Fren Sistemi, Fren Havası ve Fren Hidroliği",
        metin:
          "Ayak freni (servis freni) dört tekerleğe birden etki ederek aracı yavaşlatır ve durdurur; el freni (park freni) ise genellikle arka tekerleklere etki ederek duran aracı sabitler.\n\n• Fren Hidroliği: Pedal gücünü basınca çevirip balata/disklere iletir. Hidrolik sıvısı zamanla nem emer; nem arttıkça kaynama noktası düşer ve fren performansı azalır (2 yılda bir değiştirilmelidir). Hidrolik seviyesi eksilirse fren tutmaz ve kırmızı fren ikaz lambası yanar.\n• Fren Sisteminin Hava Yapması: Borulara hava karışırsa fren pedalı SÜNGERİMSİ/YUMUŞAK hisseder, pedal dibe kadar iner ve frenleme ciddi biçimde zayıflar.\n• Fren Müşiri Arızası: Fren pedalına basıldığında arka STOP LAMBALARI yanmıyorsa fren müşiri (anahtarı) veya sigortası/ampulü arızalıdır.\n• Westinghouse (Servo Fren): Motor vakumuyla pedal basma kuvvetini azaltır; motor stop hâldeyken birkaç basıştan sonra fren pedalı sertleşir.",
        sinavTuzagi:
          "Fren ayarları sıkı veya dengesizse frenleme sırasında araç bir tarafa ÇEKER; fren sisteminde hava varsa pedal yumuşar ve tutma azalır!",
      },
      {
        baslik: "ABS, ESP ve Uzun İnişlerde Motor Freni",
        metin:
          "• ABS (Kilitlenmeyi Önleyici Fren Sistemi): Sert veya kaygan zeminde fren yapıldığında tekerleklerin kilitlenmesini önleyerek DİREKSİYON HÂKİMİYETİNİ korur ve engelden kaçış manevrasına imkân tanır. ABS devreye girdiğinde pedalda titreşim ve tıkırtı hissedilir — bu normaldir; pedal pompalanmaz, SONUNA KADAR BASILI TUTULUR.\n• ESP / ESC (Elektronik Stabilite Programı): Virajda veya ani manevrada aracın savrulmasını algılayıp ilgili tekerleklere bağımsız fren uygulayarak aracı yolda tutar.\n• ASR / TCS (Çekiş Kontrolü): Kalkışta tekerleklerin patinaj yapmasını önler.\n• Motor Freni ve Fading (Isınan Frenin Zayıflaması): Uzun ve dik yokuşlardan inerken sürekli ayak frenine basmak disk ve balataları aşırı ısıtıp frenin tutmamasına (fading) yol açar. Bunun yerine vites küçültülerek MOTOR FRENİ kullanılmalı, fren kısa ve aralıklı yapılmalıdır.",
        gorsel: "abs-sema",
        egitmenNotu:
          "Sınav tuzağına düşme: ABS'nin birincil amacı 'her zeminde durma mesafesini sıfırlamak' değil, tekerlek kilitlenmesini önleyip DİREKSİYON KONTROLÜNÜ korumaktır!",
      },
    ],
    anahtarNoktalar: [
      "ABS tekerlek kilitlenmesini önler ve fren anında direksiyon hâkimiyetini korur; pedal pompalanmaz.",
      "ESP virajlarda savrulmayı, ASR/TCS kalkışta patinajı önler.",
      "Fren sisteminde hava varsa pedal yumuşak (süngerimsi) olur ve fren zayıflar.",
      "Fren müşiri arızalanırsa frene basınca arka stop lambaları yanmaz.",
      "Uzun yokuş inişlerinde vites boşa alınmaz; düşük viteste motor freni kullanılır.",
    ],
  },
  {
    id: "mt-elektrik-aku",
    dersId: "motor",
    baslik: "Elektrik, Marş, Şarj Sistemi ve Akü Bakımı",
    ozet:
      "12V akü yapısı, marş basma süresi (10-15 sn), alternatör, takviye sırası, kutup başı bakımı ve sigortalar.",
    ikon: "flash",
    okumaSuresiDk: 9,
    kapakGorsel: "gosterge-renkler",
    bolumler: [
      {
        baslik: "Akü (Akümülatör), Alternatör ve Marş Sistemi",
        metin:
          "• Akü (12 Volt): Kimyasal enerjiyi elektrik enerjisine çevirerek depolar. Binek araç aküleri her biri 2 volt olan 6 HÜCREDEN (eleman) oluşur (6 × 2V = 12V). İçindeki sıvıya ELEKTROLİT (saf su + sülfürik asit) denir; seviyesi plakaların 1 CM üzerinde olmalıdır. Seviye azalırsa yalnızca SAF SU eklenir (asit veya çeşme suyu eklenmez!).\n• Marş Motoru: Aküden aldığı elektrikle motora ilk hareketi verir. Marşa basma süresi EN FAZLA 10–15 SANİYE olmalıdır! Motor çalışmazsa akü ve marş motorunun dinlenmesi için 15–30 saniye beklenip tekrar denenir. Çalışır durumdaki motora tekrar marş basılırsa marş dişlisi ve volan dişlisi zarar görür.\n• Alternatör (Şarj Dinamosu): Motor çalıştıktan sonra hareketini V kayışıyla motordan alarak aracın elektrik ihtiyacını karşılar ve aküyü şarj eder. Seyir hâlinde KIRMIZI AKÜ (ŞARJ) LAMBASI yanarsa alternatör aküyü şarj etmiyordur (V kayışı kopmuş/gevşemiş veya alternatör arızalıdır).",
        sinavTuzagi:
          "Akünün elektrolit seviyesi azaldığında ne eklenir? Cevap: Yalnızca SAF SU! Ve marşa en fazla 10-15 saniye basılır.",
      },
      {
        baslik: "Kutup Başı Bakımı, Akü Takviyesi ve Sigortalar",
        metin:
          "• Akü Kutup Başları: Sökülürken ÖNCE EKSİ (−) sonra ARTI (+) kutup sökülür; takılırken ÖNCE ARTI (+) sonra EKSİ (−) kutup takılır (anahtarın şasiye değip kısa devre yapmaması için). Oksitlenmiş (korozyonlu) kutup başları sıcak su veya sodalı/karbonatlı suyla temizlenip kurulandıktan sonra ince bir tabaka vazelin/gres sürülür.\n• Akü Takviyesi (Kablo ile): Kırmızı kablo her iki akünün ARTI (+) kutbuna, siyah kablo dolu akünün EKSİ (−) kutbundan boş aracın boyasız şasi/motor metal bloğuna bağlanır (akülerin voltajı aynı olmalıdır).\n• Sigortalar: Elektrik devresini aşırı akım ve kısa devre yangınından korur. Atan bir sigorta KESİNLİKLE daha yüksek amperli sigortayla veya tel sararak değiştirilmez — AYNI AMPER değerinde yeni sigorta takılır!\n• Kızdırma Bujisi (Spiral Lamba): Dizel araçlarda kontak açıldığında sarı spiral simge sönene kadar beklenip sonra marşa basılır.",
        tablo: {
          baslik: "Elektrik Sistemi Altın Kuralları",
          kolonlar: ["İşlem", "Doğru Sıra / Değer"],
          satirlar: [
            ["Marşa basma süresi", "En fazla 10–15 saniye (çalışmazsa bekle)"],
            ["Akü sökme sırası", "Önce EKSİ (−), sonra ARTI (+)"],
            ["Akü takma sırası", "Önce ARTI (+), sonra EKSİ (−)"],
            ["Atan sigorta değişimi", "Aynı amper değerinde yeni sigorta"],
            ["Akü sıvı eksilmesi", "Plakaların 1 cm üstüne kadar SAF SU"],
          ],
        },
        egitmenNotu:
          "Kutup başı kuralını unutma: Sökerken önce EKSİ (Eksi gider), takarken önce ARTI (Artı gelir)!",
      },
    ],
    anahtarNoktalar: [
      "Otomobil aküsü 12V (6 hücre × 2V); sıvı eksilirse yalnızca saf su eklenir.",
      "Marşa en fazla 10–15 saniye basılır; çalışan motora marş yapılmaz.",
      "Alternatör motor çalışırken elektrik üretir ve aküyü şarj eder.",
      "Akü sökülürken önce (−), takılırken önce (+) kutup başı bağlanır.",
      "Atan sigorta daima aynı amper değerinde yeni sigorta ile değiştirilir.",
    ],
  },
  {
    id: "mt-lastik-bakim",
    dersId: "motor",
    baslik: "Lastikler, Rot-Balans ve Periyodik Bakım",
    ozet:
      "1.6 mm yasal diş derinliği, düşük/yüksek basınç aşınması, lastik ebatı ve DOT kodu, kış lastiği (+7°C) ve bakım.",
    ikon: "disc",
    okumaSuresiDk: 9,
    kapakGorsel: "lastik-basinc",
    bolumler: [
      {
        baslik: "Lastik Basıncı, Diş Derinliği ve Aşınma Belirtileri",
        metin:
          "Lastikler aracın yolla temas eden tek parçasıdır ve fren mesafesi ile yol tutuşunu doğrudan belirler:\n\n• Yasal Asgari Diş Derinliği: Binek araçlarda 1.6 MM'dir (güvenli ıslak zemin tutuşu için 3 mm altında değişim önerilir). Aşınmış lastik yağmurda 'su yastıklaması (aquaplaning)' yaparak direksiyon ve fren kontrolünü kaybettirir.\n• Lastik Basıncı Ne Zaman Ölçülür? Lastikler SOĞUKKEN ölçülür (sıcak lastikte hava genleştiği için basınç yüksek görünür).\n• Düşük Basınç (Havası Az): Lastik KENARLARINDAN (omuzlardan) aşınır, yakıt tüketimi artar, lastik aşırı ısınır ve direksiyon ağırlaşır.\n• Yüksek Basınç (Havası Fazla): Lastik ORTA KISMINDAN aşınır, yola temas yüzeyi küçüldüğü için fren mesafesi uzar ve süspansiyon sarsıntıyı daha çok iletir.",
        gorsel: "lastik-basinc",
        sinavTuzagi:
          "MEB sorusu: 'Lastik havası normalden FAZLA ise lastik nereden aşınır?' Cevap: ORTADAN! 'Normalden AZ ise?' Cevap: KENARLARDAN (dış omuzlardan)!",
      },
      {
        baslik: "Lastik Ebatı Okuma, DOT Tarihi, Rot-Balans ve Kış Lastiği",
        metin:
          "• Lastik Ebatı (Örnek: 205 / 55 R 16): 205 = taban genişliği (mm), 55 = yanak yüksekliğinin tabana yüzdesi, R = radyal yapı, 16 = jant çapı (inç).\n• DOT Üretim Tarihi: Yanakta bulunan 4 haneli koddur (örneğin '2423' → 2023 yılının 24. haftası). Dişi bitmese bile 5–6 yaşını aşan lastiklerin kauçuğu sertleştiği için tutuşu düşer.\n• Balans Ayarı Bozuksa: Belirli hızlarda (genellikle 80–100 km/s) DİREKSİYONDA TİTREŞİM oluşur.\n• Rot (Ön Düzen) Ayarı Bozuksa: Araç düz yolda sağa veya sola ÇEKER ve lastikler tek taraflı düzensiz aşınır.\n• Kış Lastiği: Hava sıcaklığı +7°C'nin altına düştüğünde yaz lastiği sertleşir; kış lastiği (M+S ve kar tanesi/3PMSF işareti) çok daha iyi tutunma sağlar. Şehirler arası yolcu ve eşya taşıyan araçlarda kış lastiği 15 KASIM – 15 NİSAN arasında ZORUNLUDUR; hususi otomobilde zorunlu değil ama önerilir.\n• Kar zinciri YALNIZCA karlı/buzlu zeminde ve aracın ÇEKİŞ YAPAN TEKERLEKLERİNE takılır (kuru asfaltta takılmaz).",
        egitmenNotu:
          "Lastik değiştirme (stepne) sırası: Düz zemine çek → El freni çek + takoz koy → Bijonları araç yerdeyken hafifçe gevşet → Krikoyla kaldır → Lastiği değiştir → İndirip bijonları çapraz sırayla sık!",
      },
      {
        baslik: "Direksiyon Sistemi ve Süspansiyon (Amortisör, Yay)",
        metin:
          "Direksiyon sistemi, sürücünün direksiyona verdiği dönüşü ön tekerleklere iletir. Süspansiyon sistemi ise yoldan gelen darbeleri yumuşatır ve tekerleklerin yolla temasını korur.\n\n• Hidrolik / Elektrikli Direksiyon: Direksiyonu çevirmek için gereken kuvveti azaltır. Destek kesilirse direksiyon kilitlenmez ama belirgin biçimde AĞIRLAŞIR.\n• Direksiyon Boşluğu: Direksiyon çevrildiği hâlde tekerlekler geç dönüyorsa rot, rotil veya direksiyon kutusunda aşınma vardır; araç servise götürülür.\n• Yaylar: Yoldan gelen darbeleri karşılar ve aracın yükünü taşır.\n• Amortisör: Yayların salınımını SÖNÜMLER, yani aracın sürekli zıplamasını önler. Bozuk amortisörde fren mesafesi uzar, araç virajda fazla yatar ve lastikler düzensiz aşınır.",
        egitmenNotu:
          "Park hâlindeki aracın bir köşesine bastırıp bırak: araç bir iki kez değil de sürekli sallanıyorsa o köşedeki amortisör zayıflamış olabilir.",
      },
      {
        baslik: "Periyodik Bakım ve Günlük / Haftalık Kontroller",
        metin:
          "Her sürüş öncesinde (günlük): lastik gözle kontrolü, far-stop-sinyal lambaları, cam/ayna temizliği ve aracın altında yağ/su sızıntısı olup olmadığı kontrol edilir. Periyodik bakımda motor yağı, yağ-hava-polen-yakıt filtreleri, fren balata ve hidroliği, triger kayışı/zinciri, bujiler ve soğutma suyu üretici kilometre/yıl aralığına göre yenilenir.",
      },
    ],
    anahtarNoktalar: [
      "Yasal asgari lastik diş derinliği 1.6 mm'dir; basınç lastikler soğukken ölçülür.",
      "Düşük basınç kenarlardan aşındırır ve yakıtı artırır; yüksek basınç ortadan aşındırır.",
      "Balans bozuksa direksiyon titrer; rot ayarı bozuksa araç sağa/sola çeker.",
      "Kış lastiği +7°C altında kullanılır; zincir sadece kar/buzda çekiş tekerlerine takılır.",
      "Stepne değişiminde bijonlar kriko kaldırmadan önce gevşetilir, indirince çapraz sıkılır.",
    ],
  },
  {
    id: "mt-gosterge-guvenlik",
    dersId: "motor",
    baslik: "Gösterge Paneli İkazları ve Güvenlik Donanımları",
    ozet:
      "Kırmızı-sarı-yeşil/mavi gösterge renk mantığı, derhal durdurulması gereken 3 ikaz, aktif ve pasif güvenlik.",
    ikon: "speedometer-outline",
    okumaSuresiDk: 8,
    kapakGorsel: "gosterge-renkler",
    bolumler: [
      {
        baslik: "Gösterge Paneli Renk Kodlaması ve Derhal Durma İkazları",
        metin:
          "Gösterge panelindeki ikaz ışıkları evrensel renk diliyle sürücüyü uyarır:\n• KIRMIZI (Acil Tehlike): Sürüş güvenliği veya motor sağlığı ciddi risk altındadır; araç derhal güvenli yere çekilip durdurulmalıdır.\n• SARI / TURUNCU (Uyarı / Kontrol): Acil durma gerektirmez ancak en kısa sürede arıza giderilmeli veya servise başvurulmalıdır (motor arıza, ABS, lastik basıncı TPMS, düşük yakıt, kızdırma bujisi).\n• YEŞİL / MAVİ (Bilgi / Aktif Sistem): Bir donanımın açık olduğunu bildirir; arıza değildir (kısa far = yeşil, uzun far = mavi, sinyal = yeşil).\n\nSürüş Sırasında Yandığında Motorun DERHAL Durdurulması Gereken 3 Kritik Kırmızı Lamba (MEB Klasik Sorusu!):\n1. YAĞ BASINCI LAMBASI (Yağdanlık)\n2. HARARET LAMBASI (Termometre / Motor Sıcaklığı)\n3. ŞARJ / AKÜ LAMBASI (Akü Sembolü)\n*(Ayrıca Kırmızı Fren Sistemi ikazı yandığında da fren hidroliği veya el freni acilen kontrol edilir.)*",
        gorsel: "gosterge-renkler",
        sinavTuzagi:
          "MEB sorusu: 'Seyir hâlinde aşağıdakilerden hangisi yanarsa araç derhal durdurulup kontak kapatılır?' Şıklarda YAĞ, HARARET veya AKÜ (ŞARJ) lambasını ara — yakıt lambası veya ABS değil!",
      },
      {
        baslik: "Aktif ve Pasif Güvenlik Sistemlerinin Farkı",
        metin:
          "• Aktif Güvenlik Sistemleri (KAZAYI ÖNLEMEYE YÖNELİK): Kaza olmadan önce sürücüye yardımcı olarak kontrol kaybını engellerler. Örnekler: ABS (kilitlenmeyi önleyen fren), ESP/ESC (savrulma önleyici), ASR/TCS (patinaj önleyici), şerit takip sistemi, kör nokta uyarısı, adaptif farlar ve iyi yol tutan lastikler.\n• Pasif Güvenlik Sistemleri (KAZA ANINDA YARALANMAYI AZALTMAYA YÖNELİK): Kaza gerçekleştiğinde devreye girerler. Örnekler: Emniyet kemeri, hava yastığı (airbag), baş desteği (kafalık), darbe emici şasi/kaporta kafesi, lamine ön cam ve çocuk koltuğu (ISOFIX).",
        tablo: {
          baslik: "Aktif vs Pasif Güvenlik Donanımları",
          kolonlar: ["Aktif (Kazayı Önler)", "Pasif (Kaza Anında Korur)"],
          satirlar: [
            ["ABS (Fren kilitlenme önleyici)", "Emniyet kemeri (ön ve arka)"],
            ["ESP / ESC (Savrulma kontrolü)", "Hava yastığı (Airbag)"],
            ["ASR / TCS (Çekiş kontrolü)", "Baş desteği (Kafalık)"],
            ["Şerit takip & Acil fren desteği", "Darbe emici gövde & ISOFIX koltuk"],
          ],
        },
        egitmenNotu:
          "Devir göstergesindeki (RPM) kırmızı bölge (redline) motorun tehlikeli aşırı devir sınırıdır; motoru o bölgede zorlamak hem yakıtı katlar hem de motor ömrünü kısaltır.",
      },
    ],
    anahtarNoktalar: [
      "Kırmızı ikaz = acil durdur · Sarı ikaz = servise git · Yeşil/Mavi = sistem aktif (bilgi).",
      "Seyirde yanarsa motoru derhal durdur: Yağ basıncı, Hararet ve Şarj (Akü) lambaları.",
      "Kısa far göstergesi YEŞİL, uzun far göstergesi MAVİ yanar.",
      "Aktif güvenlik (ABS, ESP, TCS) kazayı önler; pasif güvenlik (kemer, airbag, başlık) kaza anında korur.",
      "Hava yastığı yalnızca emniyet kemeri takılıyken tam koruma sağlar.",
    ],
  },
];
