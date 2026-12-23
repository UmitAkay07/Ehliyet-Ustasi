/**
 * MEB Araç Tekniği — 22 Otantik Gösterge Paneli İkaz Lambası.
 * Saf veri modülü (sıfır runtime import).
 */

export type GostergeRenk = "kirmizi" | "sari" | "yesil" | "mavi";

export interface GostergeLambasi {
  id: string;
  ad: string;
  renk: GostergeRenk;
  anlam: string;
  eylem: string;
}

export const GOSTERGE_LAMBALARI: GostergeLambasi[] = [
  // ═══ KIRMIZI — ACİL / DURDUR (7) ═══
  {
    id: "gs-yag",
    ad: "Motor yağ basıncı düşük",
    renk: "kirmizi",
    anlam: "Yağlama sisteminde basınç kaybı var; motor derhal durdurulup kontak kapatılmalıdır.",
    eylem: "Motoru derhal durdur",
  },
  {
    id: "gs-hararet",
    ad: "Motor hararet (aşırı ısınma)",
    renk: "kirmizi",
    anlam: "Soğutma suyu aşırı ısınmıştır; araç güvenli yere çekilip motor soğutulmalıdır.",
    eylem: "Güvenli yere çek, soğut",
  },
  {
    id: "gs-aku",
    ad: "Akü / şarj sistemi arızası",
    renk: "kirmizi",
    anlam: "Alternatör aküyü şarj etmiyor veya V kayışı kopmuş olabilir; araç durdurulmalıdır.",
    eylem: "Motoru durdur, kontrol et",
  },
  {
    id: "gs-fren",
    ad: "Fren sistemi / el freni ikazı",
    renk: "kirmizi",
    anlam: "El freni çekili ya da fren hidroliği kritik seviyede düşüktür; sürüşe devam edilmez.",
    eylem: "El freni ve hidroliği kontrol et",
  },
  {
    id: "gs-kemer",
    ad: "Emniyet kemeri takılı değil",
    renk: "kirmizi",
    anlam: "Sürücü veya yolcu emniyet kemeri takılmamıştır; hareket etmeden kemer bağlanmalıdır.",
    eylem: "Kemeri hemen bağla",
  },
  {
    id: "gs-airbag",
    ad: "Hava yastığı (Airbag) arızası",
    renk: "kirmizi",
    anlam: "Hava yastığı veya kemer gergi sisteminde arıza var; kaza anında açılmayabilir.",
    eylem: "En kısa sürede servise git",
  },
  {
    id: "gs-kapi",
    ad: "Kapı veya bagaj açık",
    renk: "kirmizi",
    anlam: "Araç kapılarından biri tam kapanmamıştır; güvenli yerde durup kapatılmalıdır.",
    eylem: "Kapıları kontrol et",
  },

  // ═══ SARI / TURUNCU — UYARI / SERVİS (10) ═══
  {
    id: "gs-motor",
    ad: "Motor arıza (Check Engine)",
    renk: "sari",
    anlam: "Motor yönetim veya emisyon sisteminde arıza tespit edildi; en kısa sürede servise gidilmelidir.",
    eylem: "Servise başvur",
  },
  {
    id: "gs-abs",
    ad: "ABS fren sistemi arızası",
    renk: "sari",
    anlam: "Normal fren çalışır ancak kilitlenmeyi önleyen ABS devre dışıdır; sert frende teker kilitlenebilir.",
    eylem: "Dikkatli sür, servise git",
  },
  {
    id: "gs-esp",
    ad: "ESP / savrulma kontrol uyarısı",
    renk: "sari",
    anlam: "Yanıp sönüyorsa kayma önleyici devrede; sürekli yanıyorsa ESP arızalı veya kapalıdır.",
    eylem: "Hızını düşür",
  },
  {
    id: "gs-tpms",
    ad: "Lastik basıncı düşük (TPMS)",
    renk: "sari",
    anlam: "Bir veya daha fazla lastiğin havası düşmüştür; lastikler soğukken basınç kontrol edilmelidir.",
    eylem: "Lastik havasını ölç",
  },
  {
    id: "gs-kizdirma",
    ad: "Kızdırma bujisi (dizel ön ısıtma)",
    renk: "sari",
    anlam: "Dizel araçta motor ön ısıtması yapılıyor; bu lamba sönene kadar marşa basılmaz.",
    eylem: "Sönmesini bekle",
  },
  {
    id: "gs-yakit",
    ad: "Yakıt seviyesi düşük",
    renk: "sari",
    anlam: "Yakıt deposu yedek seviyeye inmiştir; özellikle dizelde hava yapmaması için yakıt alınmalıdır.",
    eylem: "Yakıt al",
  },
  {
    id: "gs-arka-sis",
    ad: "Arka sis lambası açık",
    renk: "sari",
    anlam: "Yalnızca yoğun sis, kar veya şiddetli yağmurda açılır; açık havada arkadakini kamaştırır.",
    eylem: "Hava açıksa kapat",
  },
  {
    id: "gs-rezistans",
    ad: "Arka cam rezistansı (buğu çözücü)",
    renk: "sari",
    anlam: "Arka cam ısıtıcısı çalışıyor; buğu çözülünce akü ve yakıt tasarrufu için kapatılmalıdır.",
    eylem: "Buğu bitince kapat",
  },
  {
    id: "gs-silecek",
    ad: "Cam yıkama suyu düşük",
    renk: "sari",
    anlam: "Ön cam silecek suyu deposu azalmıştır; görüş güvenliği için cam suyu eklenmelidir.",
    eylem: "Cam suyu ekle",
  },
  {
    id: "gs-balata",
    ad: "Fren balataları aşınmış",
    renk: "sari",
    anlam: "Fren balataları aşınma sınırına yaklaşmıştır; gecikmeden değiştirilmelidir.",
    eylem: "Balataları değiştir",
  },

  // ═══ YEŞİL / MAVİ — BİLGİ / AKTİF SİSTEM (5) ═══
  {
    id: "gs-kisa-far",
    ad: "Yakını gösteren farlar (kısa far)",
    renk: "yesil",
    anlam: "Kısa farlar aktiftir (25 m aydınlatır); yerleşim içi ve karşı araç varken kullanılır.",
    eylem: "Sistem aktif",
  },
  {
    id: "gs-uzun-far",
    ad: "Uzağı gösteren farlar (uzun far)",
    renk: "mavi",
    anlam: "Uzun farlar aktiftir (100 m aydınlatır); karşıdan veya önden araç gelince kısaya geçilir.",
    eylem: "Karşı araçta kısaya geç",
  },
  {
    id: "gs-on-sis",
    ad: "Ön sis farları açık",
    renk: "yesil",
    anlam: "Ön sis farları yanıyor; yalnızca görüşü azaltan sis, kar ve sağanakta kullanılmalıdır.",
    eylem: "Sis bitince kapat",
  },
  {
    id: "gs-sinyal",
    ad: "Dönüş sinyali",
    renk: "yesil",
    anlam: "Sağ veya sol dönüş sinyali ya da dörtlü flaşör aktiftir (dörtlüde iki ok birlikte yanıp söner); manevra bitince kapatılır.",
    eylem: "Manevra bitince kapat",
  },
  {
    id: "gs-park",
    ad: "Park (konum) lambaları açık",
    renk: "yesil",
    anlam: "Ön ve arka konum lambaları yanmaktadır; gece yerleşim dışında parkta görünürlük sağlar.",
    eylem: "Konum ışığı aktif",
  },
];
