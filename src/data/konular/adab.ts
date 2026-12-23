import type { Konu } from "@/types";

export const ADAB_KONULARI: Konu[] = [
  {
    id: "ad-temel-degerler",
    dersId: "adab",
    baslik: "Trafik Adabı, Hak İhlalleri ve Temel Değerler",
    ozet:
      "Empati, diğerkâmlık, feragat, iç denetim-dış denetim farkı ve trafikteki 5 hak ihlali türü.",
    ikon: "people",
    okumaSuresiDk: 8,
    kapakGorsel: "trafik-degerler",
    bolumler: [
      {
        baslik: "Trafik Adabı Nedir? Temel Değerler (Empati, Diğerkâmlık, Feragat)",
        metin:
          "Trafik adabı; trafik içinde sorumluluk, yardımlaşma, tahammül, saygı, fedakârlık ve sabır gibi değerlere sahip olabilme yetisidir. Kurallar ceza korkusuyla değil, insan hayatına saygı bilinciyle uygulandığında trafik güvenli ve huzurlu hâle gelir.\n\nMEB Trafik Adabı Temel Kavramları:\n• Empati: Kendini karşısındaki yol kullanıcısının (yaya, engelli, acemi sürücü) yerine koyarak onun duygu ve zorluğunu anlayabilmektir.\n• Diğerkâmlık (Özgecilik): Kendi çıkarından önce başkalarının yararını ve güvenliğini gözetmektir.\n• Feragat (Fedakârlık): Bir kaza riskini önlemek veya trafik akışını kolaylaştırmak için kendi geçiş hakkından gönüllü olarak vazgeçmektir.\n• Sorumluluk: Kendi davranışlarının sonuçlarını üstlenmek ve kurallara denetim yokken de uymaktır.\n• İç Denetim vs Dış Denetim: Polis, kamera veya ceza korkusuyla kurala uymak DIŞ DENETİM; kimse görmese bile vicdan ve bilinçle kurala uymak İÇ DENETİMDİR. Trafik adabının amacı sürücüde İÇ DENETİM geliştirmektir.",
        gorsel: "trafik-degerler",
        egitmenNotu:
          "Sınavda sık çıkar: 'Trafik polisi yokken bile kırmızı ışıkta durmak hangi davranışa örnektir?' Cevap: İÇ DENETİM (ve sorumluluk bilinci)!",
      },
      {
        baslik: "Trafikte 5 Temel Hak İhlali Türü (MEB Müfredatı)",
        metin:
          "Trafikte yapılan her kural ihlali aslında doğrudan bir hak ihlalidir:",
        tablo: {
          baslik: "Trafik İhlalleri ve İhlal Edilen Haklar",
          kolonlar: ["Hak Türü", "Somut Trafik Örneği"],
          satirlar: [
            ["Birey Hakkı", "Engelli park yerine park etmek, başkasının aracının önünü kapatmak."],
            ["Toplum Hakkı", "Emniyet şeridini işgal etmek, ambulansa yol vermemek, makas atmak."],
            ["Kamu Hakkı", "Trafik levhalarına, bariyerlere, kaldırıma veya kamu araçlarına zarar vermek."],
            ["Yaşam Hakkı", "Alkollü araç sürmek, aşırı hızla ölümlü kazaya sebep olmak."],
            ["Çevre / Doğa Hakkı", "Araçtan çöp/izmarit atmak, egzoz muayenesi yaptırmamak, gereksiz korna."],
          ],
        },
        sinavTuzagi:
          "Sınavda örnek bir davranış verilip 'hangi hak ihlal edilmiştir?' diye sorulur: Engelli yeri → Birey hakkı; Emniyet şeridi → Toplum hakkı; Bariyer/levha kırma → Kamu hakkı; Çöp/gürültü → Çevre hakkı!",
      },
    ],
    anahtarNoktalar: [
      "Empati karşındakinin yerine kendini koymak; feragat kaza önlemek için hakkından vazgeçmektir.",
      "İç denetim polis/kamera yokken de kurala uymaktır; trafik adabının temel hedefidir.",
      "Engelli yerine park etmek birey hakkı, emniyet şeridi işgali toplum hakkı ihlalidir.",
      "Trafik levhası veya bariyere zarar vermek kamu hakkı ihlalidir.",
      "Araçtan atık atmak ve gereksiz gürültü çevre hakkı ihlalidir.",
    ],
  },
  {
    id: "ad-ofke-stres",
    dersId: "adab",
    baslik: "Trafikte Öfke Yönetimi, Stres ve İletişim",
    ozet:
      "Öfke kontrolü, 'Ben dili' vs 'Sen dili', beden dili, iletişim engelleri ve güvenli sürücü psikolojisi.",
    ikon: "happy",
    okumaSuresiDk: 8,
    kapakGorsel: "ofke-kontrol",
    bolumler: [
      {
        baslik: "Öfke ve Stresin Sürüş Güvenliğine Etkisi",
        metin:
          "Öfkeli veya yoğun stres altındaki bir sürücüde adrenalin yükselir, dikkat daralır, risk alma eğilimi artar ve öndeki aracı aşırı yakın takip etme, ani şerit değiştirme (makas) ve gereksiz korna gibi saldırgan davranışlar ortaya çıkar. Trafikte öfke yalnızca anlık tartışma değil, ölümlü kazaların en önemli insan faktörlerinden biridir.\n\nÖfke Anında 4 Adımlı Kontrol Tekniği:\n1. İlk 6 saniyede derin nefes al ve ani tepki (korna, el-kol hareketi, küfür) verme.\n2. Karşındaki sürücünün hatasını 'kişisel kasıt' olarak değil, insan hatası veya acil bir durum olarak yorumla.\n3. Tartışmayı büyütmek için göz teması kurma, aracını takip etme veya önünü kesme.\n4. Çok gerginsen güvenli bir yerde durup 5 dakika mola ver; sakinleşmeden trafiğe devam etme.",
        gorsel: "ofke-kontrol",
      },
      {
        baslik: "Doğru İletişim: 'Ben Dili', 'Sen Dili' ve Beden Dili",
        metin:
          "Trafikte diğer sürücüler ve yayalarla kurulan iletişimde kullanılan üslup ve jestler çatışmayı ya önler ya da büyütür:\n\n• Sen Dili (Suçlayıcı — Çatışma Çıkarır): 'Sen zaten hiç aynana bakmıyorsun!', 'Sen araba kullanmayı bilmiyorsun!' gibi yargılayıcı ifadeler karşı tarafı savunmaya ve öfkeye iter.\n• Ben Dili (Sakin ve Yapıcı): 'Ani şerit değiştirilince kaza yapacağız diye çok korktum' gibi kendi duygu ve gözlemini ifade eden cümleler empati kurdurur ve gerilimi düşürür.\n• Beden Dili ve Saygı: Teşekkür etmek için kısa el kaldırmak, yayaya geçmesi için nazikçe işaret etmek trafiği yumuşatır. Sert el-kol hareketleri, uzun korna ve sellektör tacizi ise saldırgan beden dilidir ve kesinlikle kaçınılmalıdır.",
        sinavTuzagi:
          "Tipik soru: 'Trafikte iletişimde hangisi çatışmayı önler?' Cevap: Empati kurmak, sakin beden dili ve 'BEN DİLİ' kullanmak!",
        egitmenNotu:
          "Unutma: Direksiyon başındayken karşındaki kişiyi 'eğitmek' ya da ona 'ders vermek' senin görevin değil; senin tek görevin güvenle varacağın yere ulaşmak!",
      },
    ],
    anahtarNoktalar: [
      "Öfke dikkati daraltır, tepki kalitesini düşürür ve riskli manevraları tetikler.",
      "Saldırgan sürücüye korna/selektörle karşılık verilmez, tartışma büyütülmez.",
      "'Sen dili' suçlayıcıdır ve çatışma çıkarır; 'Ben dili' yapıcıdır ve gerilimi düşürür.",
      "Gerginlik yükseldiğinde derin nefes alınır, gerekirse güvenli yerde mola verilir.",
    ],
  },
  {
    id: "ad-takip-mesafesi",
    dersId: "adab",
    baslik: "Güvenli Takip, Kör Nokta ve Savunmacı Sürüş",
    ozet:
      "2 saniye (88-89) kuralı, aynalar ve kör nokta kontrolü, yağışlı/sisli hava ve savunmacı sürüş refleksi.",
    ikon: "resize",
    okumaSuresiDk: 8,
    kapakGorsel: "2-saniye",
    bolumler: [
      {
        baslik: "2 Saniye (88-89) Kuralı ve Durma Mesafesi",
        metin:
          "Güvenli sürüşün temeli, öndeki araç aniden fren yaptığında ona çarpmadan durabilecek mesafeyi korumaktır. Toplam durma mesafesi iki parçadan oluşur: İNTİKAL (TEPKİ) MESAFESİ (tehlikeyi görüp ayağı frene götürene kadar geçen ~0,75–1 saniyede alınan yol) + FREN MESAFESİ (frene basıldıktan aracın tam durmasına kadar alınan yol).\n\n2 Saniye Kuralı: Öndeki araç sabit bir noktayı (ağaç, direk, tabela) geçtikten sonra '88 - 89' sayılır. Sayım bitmeden aynı noktaya ulaşılıyorsa takip mesafesi yetersizdir. Yağmur, sis ve yüklü araçta bu süre en az 3–4 saniyeye, karlı ve buzlu yolda 6–8 saniyeye çıkarılmalıdır.",
        gorsel: "2-saniye",
        egitmenNotu:
          "Hız 2 katına çıktığında fren mesafesi 2 katına değil, 4 KATINA çıkar! (Örneğin 50 km/s'den 100 km/s'ye çıkınca fren mesafesi dört kat uzar.)",
      },
      {
        baslik: "Kör Nokta Kontrolü ve Savunmacı (Defansif) Sürüş",
        metin:
          "• Kör Nokta: İç ve yan aynaların gösteremediği, aracın arka yan çaprazlarında kalan bölgelerdir. Şerit değiştirmeden ve dönüş yapmadan önce ayna kontrolüne ek olarak kısa bir 'omuz üstü bakış' (kör nokta kontrolü) yapılmalıdır; özellikle motosiklet ve bisikletliler kör noktada çok kolay kaybolur.\n• Savunmacı (Defansif) Sürüş: Yalnızca kendinin kurala uymasıyla yetinmeyip, diğer sürücülerin veya yayaların hata yapabileceğini önceden öngörerek hız ve konumunu buna göre ayarlamaktır. Kavşaklarda yeşil yansa dahi sağı-solu süzmek, park etmiş araçların arasından çocuk çıkabileceğini hesaba katmak savunmacı sürüş örneğidir.\n• Dikkat Dağıtıcılar: Seyir hâlinde cep telefonuyla konuşmak veya mesajlaşmak refleksleri alkollü sürüş kadar bozar ve yasaktır.",
      },
    ],
    anahtarNoktalar: [
      "Durma mesafesi = Tepki (intikal) mesafesi + Fren mesafesi.",
      "Hız 2 katına çıkınca fren mesafesi yaklaşık 4 katına çıkar.",
      "2 saniye (88-89) kuralı kuru zeminde asgari güvenli takip süresidir; yağışta 3-4, kar ve buzda 6-8 saniyedir.",
      "Şerit değiştirmeden önce aynalara ek olarak kör nokta (omuz üstü) kontrol edilir.",
      "Savunmacı sürüş, diğerlerinin olası hatalarını önceden öngörerek güvenli pay bırakmaktır.",
    ],
  },
  {
    id: "ad-alkol-yorgunluk",
    dersId: "adab",
    baslik: "Alkol, Uyuşturucu, Yorgunluk ve Sürüş Süreleri",
    ozet:
      "Alkolün beyin ve görmeye etkileri, yasal sınırlar, ticari sürüş-dinlenme süreleri (9 saat / 4.5 saat) ve uyku.",
    ikon: "wine",
    okumaSuresiDk: 8,
    kapakGorsel: "alkol-etki",
    bolumler: [
      {
        baslik: "Alkol ve Uyuşturucunun Sürüşe Etkileri ve Yasal Sınırlar",
        metin:
          "Alkol, merkezi sinir sistemini baskılayan bir maddedir ve çok düşük düzeylerde dahi sürüş güvenliğini ciddi biçimde bozar:\n• Refleks ve tepki süresi uzar, fren yapmak gecikir.\n• Görme keskinliği azalır, yan görüş daralır (tünel görüşü), mesafe ve hız algısı bozulur.\n• Risk değerlendirme yetisi zayıflar ve tehlikeli bir 'sahte özgüven' oluşturur.\n\nYasal Sınırlar ve Yaptırımlar:\n• Hususi otomobil: 0.50 promil üstü yasak.\n• Hususi otomobil dışındaki bütün araçlar (motosiklet, kamyonet, traktör, taksi, otobüs…) ve Aday Sürücü: 0.20 promil üstü yasak.\n• 5 yıl içinde yakalanmada: 1. kez 6 AY, 2. kez 2 YIL, 3. ve üzeri kez 5 YIL belgeye el konur.\n• Alkol/uyuşturucu ölçümünü REDDETMEK: Belge 5 YIL geri alınır (Şubat 2026'da değişti; eski kaynaklarda 2 yıl yazar).\n• Uyuşturucu etkisinde araç kullanmak: Belge İPTAL edilir.\n• Kahve içmek, soğuk duş almak veya yürümek kandaki alkolü hızla düşürmez; alkol yalnızca zamanla karaciğer tarafından metabolize edilir.",
        gorsel: "alkol-etki",
        sinavTuzagi:
          "Sınav sorusu: 'Kandaki alkol oranını hızlıca düşürmek için hangisi etkilidir?' Cevap: HİÇBİRİ (ne kahve, ne soğuk duş, ne egzersiz) — yalnızca ZAMAN etkilidir!",
      },
      {
        baslik: "Yorgunluk, Uykusuzluk ve Ticari Araç Sürüş Süreleri",
        metin:
          "Uykusuzluk ve yorgunluk, mikrouyku (direksiyon başında 2–4 saniyelik fark edilmeyen dalmalar) yaratarak yüksek hızda onlarca metrenin göz kapalı geçilmesine neden olur. 18–24 saat uykusuz araç kullanmak, yaklaşık 0.50–1.00 promil alkollü sürmekle eşdeğer performans kaybı yaratır.\n\nTicari Araç Sürücüleri İçin Yasal Çalışma ve Dinlenme Süreleri (KTK / Takoğraf Kuralları — MEB Klasiği!):\n• 24 saatlik bir günde toplam araç kullanma süresi EN FAZLA 9 SAAT olabilir.\n• Devamlı (kesintisiz) araç kullanma süresi EN FAZLA 4,5 SAAT olabilir.\n• 4,5 saat kesintisiz sürüşten sonra EN AZ 45 DAKİKA mola (dinlenme) zorunludur (veya bu süre 4,5 saat içinde 15'er dakikalık molalarla bölünebilir).\n• Günlük kesintisiz dinlenme süresi en az 11 saattir.",
        tablo: {
          baslik: "Ticari Sürücü Yasal Çalışma ve Dinlenme Süreleri",
          kolonlar: ["Kural", "Yasal Süre"],
          satirlar: [
            ["24 saatte toplam sürüş", "En fazla 9 saat"],
            ["Kesintisiz (devamlı) sürüş", "En fazla 4,5 saat"],
            ["4,5 saat sonrası mola", "En az 45 dakika"],
            ["Günlük kesintisiz dinlenme", "En az 11 saat"],
          ],
        },
        egitmenNotu:
          "Uzun yolculuklarda her 2 saatte bir en az 15 dakika mola vermek, camı açıp yürümek ve uyku bastırdığında güvenli yerde 20 dk uyumak en etkili önlemdir.",
      },
    ],
    anahtarNoktalar: [
      "Alkol refleksleri yavaşlatır, yan görüşü daraltır (tünel görüşü) ve sahte özgüven yaratır.",
      "Sınır hususi otomobilde 0.50, diğer bütün araçlarda ve aday sürücüde 0.20 promildir.",
      "5 yılda alkol tekrarları: 1. kez 6 ay · 2. kez 2 yıl · 3. kez 5 yıl. Ölçümü reddetme 5 yıl geri alma, uyuşturucu ise iptaldir.",
      "Ticari sürücü 24 saatte en fazla 9 saat, kesintisiz en fazla 4,5 saat sürebilir (sonrası 45 dk mola).",
      "Uyku geldiğinde cam açmak veya müzik açmak geçicidir; tek çözüm durup dinlenmektir.",
    ],
  },
  {
    id: "ad-kaza-davranis",
    dersId: "adab",
    baslik: "Kaza Anında Doğru Davranış ve Tutanak İşlemleri",
    ozet:
      "Kaza yeri güvenliği, 112 ve ilk yardım, maddi hasarlı kaza tutanağı şartları, polis çağrılması gereken hâller ve sigortaya bildirim.",
    ikon: "construct",
    okumaSuresiDk: 8,
    kapakGorsel: "ilk-yardim-oncelik",
    bolumler: [
      {
        baslik: "Kaza Sonrası İlk Adımlar ve Olay Yerinden Ayrılmama",
        metin:
          "Bir trafik kazasına karışıldığında soğukkanlı kalmak ve sırasıyla şu adımları uygulamak hem yasal hem vicdani sorumluluktur:\n1. Güvenliği Sağla: Dörtlü flaşörleri yak, motoru durdur, el frenini çek, araç LPG'li ise vanayı kapat ve üçgen reflektörü 150 m'den görülebilecek şekilde yerleştir (viraj ve tepe üstünde aracın önüne ve arkasına en az 30'ar metre uzağa).\n2. Yaralı Kontrolü: Herhangi bir yaralanma veya ölüm varsa KESİNLİKLE araçlar hareket ettirilmez, 112 Acil Çağrı Merkezi aranır ve eğitimliysen temel ilk yardım uygulanır.\n3. Olay Yerini Terk Etme Yasağı: Maddi hasarlı veya yaralanmalı bir kazadan sonra durmadan kaçmak (olay yerini terk etmek) ağır para cezası getirir. Kaza ölümlü veya yaralanmalıysa 1–3 yıl HAPİS cezası verilir ve belge 2 YIL geri alınır.",
        egitmenNotu:
          "Sadece maddi hasarlı bir kazada taraflar anlaşıyorsa trafiği tıkamamak için araçların kaza konumunun fotoğrafları çekildikten sonra araçlar güvenli kenara alınabilir!",
      },
      {
        baslik: "Maddi Hasarlı Kaza Tespit Tutanağı ve Tutulamayacağı İstisnalar",
        metin:
          "Yalnızca maddi hasarla sonuçlanan kazalarda sürücüler anlaşırlarsa trafik polisi çağırmadan 'Maddi Hasarlı Trafik Kazası Tespit Tutanağı' doldurabilirler. Tutanakla birlikte her iki tarafın ehliyet, ruhsat, sigorta poliçesi ve olay yeri/hasar fotoğrafları alınır. Kaza, sigorta şirketine gecikmeden ve EN GEÇ 10 GÜN içinde bildirilir (kayıtlar SBM / Tramer sistemine işlenir).\n\nKaza Tespit Tutanağının TUTULAMAYACAĞI (Mutlaka Polis/Jandarma Çağrılması Gereken) Hâller:\n1. Kazada ÖLÜM veya YARALANMA varsa\n2. Kazaya TEK ARAÇ karışmışsa\n3. Sürücülerden birinde ALKOL veya UYUŞTURUCU şüphesi varsa\n4. Sürücülerden birinin EHLİYETİ yoksa veya sınıfı yetersizse\n5. Araçlardan birinin ZORUNLU TRAFİK SİGORTASI yoksa\n6. Araçlardan biri KAMU KURUMUNA aitse (Sağlık Bakanlığı ambulansları hariç)\n7. KAMU MALINA (bariyer, direk, trafik lambası) veya ÜÇÜNCÜ KİŞİNİN EŞYASINA zarar verilmişse\n8. Sürücüler tutanak konusunda ANLAŞAMIYORSA.",
        tablo: {
          baslik: "Kaza Durumuna Göre İşlem Özeti",
          kolonlar: ["Kaza Durumu", "Yapılacak İşlem"],
          satirlar: [
            ["Sadece maddi hasar + taraflar anlaştı", "Fotoğraf çek, kenara al, Kaza Tespit Tutanağı doldur"],
            ["Yaralanma / ölüm / alkol / ehliyetsiz", "Araçları oynatma, derhal 112 (Polis/Jandarma/Sağlık)"],
            ["Kamu malına (direk/bariyer) zarar", "Tutanak tutulmaz, trafik polisi çağrılır"],
            ["Sigorta şirketine bildirim süresi", "Gecikmeden, en geç 10 gün içinde"],
          ],
        },
        sinavTuzagi:
          "Kaza yaptığın kişi 'ehliyetim yok' veya 'sigortam geçen hafta bitti' derse kendi aranızda kaza tutanağı DOLDURULMAZ — mutlaka polis/jandarma çağrılır!",
      },
    ],
    anahtarNoktalar: [
      "Kaza sonrası önce reflektör (150 m'den görülecek), kontak kapatma ve dörtlü flaşörle güvenlik sağlanır.",
      "Yaralanma/ölüm varsa araçlar oynatılmaz ve derhal 112 aranır.",
      "Yalnızca maddi hasarlı kazada taraflar anlaşırsa Kaza Tespit Tutanağı doldurabilir.",
      "Ölüm/yaralanma, tek araçlı kaza, alkol, ehliyetsizlik, sigortasızlık, kamu aracı veya kamu malı zararında polis çağrılır.",
      "Kaza sigorta şirketine gecikmeden, en geç 10 gün içinde bildirilir.",
    ],
  },
];
