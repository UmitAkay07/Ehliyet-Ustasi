/**
 * Bölüm İçi Premium Eğitici İnfografikler ve Gerçek Hayat Animasyonları Motoru.
 * Saf TypeScript (sıfır runtime import): hem React Native (SvgXml) hem Node (test/sharp) çalıştırır.
 */

export const GORSEL_GENISLIK = 340;

export interface GorselMeta {
  id: string;
  baslik: string;
  altBaslik: string;
  yukseklik: number;
  animasyonlu: boolean;
  sureMs?: number;
}

export const KONU_GORSEL_META: Record<string, GorselMeta> = {
  // ═══ ANİMASYONLU GERÇEK HAYAT SAHNELERİ (16) ═══
  "takip-mesafesi": { id: "takip-mesafesi", baslik: "Takip Mesafesi (Hız / 2)", altBaslik: "90 km/s hızda en az 45 m · tehlikeli madde 50 m", yukseklik: 168, animasyonlu: true, sureMs: 4200 },
  "2-saniye": { id: "2-saniye", baslik: "2 Saniye (88 - 89) Kuralı", altBaslik: "Sabit noktadan geçerken '88 - 89' say, erken varma", yukseklik: 168, animasyonlu: true, sureMs: 4400 },
  "yaya-gecit-diyagram": { id: "yaya-gecit-diyagram", baslik: "Yaya Geçidinde İlk Geçiş Hakkı", altBaslik: "Yaya geçidine yaklaşırken yavaşla ve tam dur", yukseklik: 168, animasyonlu: true, sureMs: 4600 },
  "sollama-kural": { id: "sollama-kural", baslik: "Güvenli Sollama Aşamaları", altBaslik: "Ayna kontrolü → Sol sinyal → Geçiş → Sağ sinyal", yukseklik: 174, animasyonlu: true, sureMs: 5200 },
  "gecis-onceligi": { id: "gecis-onceligi", baslik: "Kavşakta Öncelik Hiyerarşisi", altBaslik: "1. Polis → 2. Işık → 3. Levha → 4. Yer Çizgisi", yukseklik: 168, animasyonlu: true, sureMs: 4800 },
  "polis-isaretleri": { id: "polis-isaretleri", baslik: "Trafik Polisi El-Kol İşaretleri", altBaslik: "Omuz yönü GEÇER · Ön ve arka yön DURUR", yukseklik: 176, animasyonlu: true, sureMs: 5400 },
  "isik-sirasi": { id: "isik-sirasi", baslik: "Işıklı İşaret Döngüsü ve Fasılalı Işık", altBaslik: "Fasılalı Kırmızı = DUR · Fasılalı Sarı = YOL VER", yukseklik: 168, animasyonlu: true, sureMs: 5200 },
  "park-egim": { id: "park-egim", baslik: "Eğimli Yolda Park ve Tekerlek Yönü", altBaslik: "Yokuş aşağı kaldırıma · Yokuş yukarı yola çevir", yukseklik: 168, animasyonlu: true, sureMs: 4600 },
  "far-turleri": { id: "far-turleri", baslik: "Far Kullanımı ve Gece Sürüşü", altBaslik: "Kısa far 25 m · Uzun far 100 m · Karşı araçta kısaya geç", yukseklik: 168, animasyonlu: true, sureMs: 4800 },
  "tyd-30-2": { id: "tyd-30-2", baslik: "Temel Yaşam Desteği (30 : 2)", altBaslik: "30 göğüs basısı (5 cm, 100-120/dk) + 2 suni solunum", yukseklik: 172, animasyonlu: true, sureMs: 3600 },
  heimlich: { id: "heimlich", baslik: "Heimlich Manevrası (Tam Tıkanma)", altBaslik: "Göbek ile göğüs kemiği arasına yumrukla içe ve yukarı", yukseklik: 172, animasyonlu: true, sureMs: 3200 },
  "dort-zaman": { id: "dort-zaman", baslik: "4 Zamanlı Motor Çevrimi", altBaslik: "Emme → Sıkıştırma → Ateşleme (İş) → Egzoz", yukseklik: 178, animasyonlu: true, sureMs: 5200 },
  "vites-akisi": { id: "vites-akisi", baslik: "Güç Aktarma Organları Akışı", altBaslik: "Motor → Debriyaj → Şanzıman → Şaft → Diferansiyel → Teker", yukseklik: 160, animasyonlu: true, sureMs: 4500 },
  "abs-sema": { id: "abs-sema", baslik: "ABS ile Frenleme Karşılaştırması", altBaslik: "ABS tekerleği kilitlemez · direksiyon hâkimiyetini korur", yukseklik: 174, animasyonlu: true, sureMs: 4600 },
  "sok-pozisyonu": { id: "sok-pozisyonu", baslik: "Şok Pozisyonu Uygulaması", altBaslik: "Ayaklar 30 cm yukarı · Üzeri örtülür · Baş/göğüs travmasında VERİLMEZ", yukseklik: 164, animasyonlu: true, sureMs: 4200 },
  "koma-pozisyonu": { id: "koma-pozisyonu", baslik: "Koma (Yarı Yüzükoyun Yan Yatış)", altBaslik: "Bilinç kapalı + solunum var → Dil kaçmasını ve kusmuğu önler", yukseklik: 164, animasyonlu: true, sureMs: 4200 },

  // ═══ STATİK PREMIUM İNFOGRAFİKLER (19) ═══
  "hiz-tablosu": { id: "hiz-tablosu", baslik: "Otomobil Yasal Hız Sınırları (km/s)", altBaslik: "KGM otoyol 130 · YİD otoyol 140 · Okul önü 30 km/s", yukseklik: 168, animasyonlu: false },
  "levha-sekilleri": { id: "levha-sekilleri", baslik: "Trafik Levhası Şekil ve Renk Kodları", altBaslik: "Şekle bakarak levha grubunu 1 saniyede tanı", yukseklik: 160, animasyonlu: false },
  "yol-cizgileri": { id: "yol-cizgileri", baslik: "Yol Çizgileri ve Anlamları", altBaslik: "Devamlı: geçme · Kesik: serbest · Taralı alan: girilmez", yukseklik: 166, animasyonlu: false },
  "yol-kesit": { id: "yol-kesit", baslik: "Karayolu Platform Kesiti", altBaslik: "Banket, taşıt yolu, şerit ve ayırıcı (refüj)", yukseklik: 158, animasyonlu: false },
  "park-yasak": { id: "park-yasak", baslik: "Duraklama ve Park Mesafe Kuralları", altBaslik: "5 m kavşak/yangın · 15 m durak · 30 m / 150 m reflektör", yukseklik: 162, animasyonlu: false },
  "emniyet-kemeri": { id: "emniyet-kemeri", baslik: "Emniyet Kemeri + Hava Yastığı + Çocuk Koltuğu", altBaslik: "Kemer ön-arka zorunlu · Airbag tek başına korumaz", yukseklik: 156, animasyonlu: false },
  "belge-kontrol": { id: "belge-kontrol", baslik: "Araçta Bulunması Zorunlu Belgeler", altBaslik: "Ehliyet, ruhsat, trafik sigortası ve geçerli muayene", yukseklik: 158, animasyonlu: false },
  "cips-sirasi": { id: "cips-sirasi", baslik: "Geçiş Üstünlüğü CİPS Sırası", altBaslik: "Aynı anda kavşakta karşılaşılırsa öncelik sırası", yukseklik: 160, animasyonlu: false },
  "abc-diyagram": { id: "abc-diyagram", baslik: "İlk Yardımın ABC'si", altBaslik: "A: Hava Yolu · B: Solunum (Bak-Dinle-Hisset 10 sn) · C: Dolaşım", yukseklik: 156, animasyonlu: false },
  "ilk-yardim-oncelik": { id: "ilk-yardim-oncelik", baslik: "KBK — İlk Yardımcının Öncelik Zinciri", altBaslik: "Koruma (Olay Yeri) → Bildirme (112) → Kurtarma (Müdahale)", yukseklik: 162, animasyonlu: false },
  "yasam-zinciri": { id: "yasam-zinciri", baslik: "Hayat Kurtarma (Yaşam) Zinciri", altBaslik: "İlk 2 halka ilk yardımcı, son 2 halka profesyonel sağlık ekibi", yukseklik: 154, animasyonlu: false },
  "kanama-turleri": { id: "kanama-turleri", baslik: "Kanama Türleri Karşılaştırması", altBaslik: "Atardamar (fışkıran açık kırmızı) en tehlikelisidir", yukseklik: 160, animasyonlu: false },
  "kirik-turleri": { id: "kirik-turleri", baslik: "Kırık, Çıkık ve Burkulma Farkları", altBaslik: "Hiçbiri yerine oturtulmaz · Olduğu gibi tespit edilir", yukseklik: 158, animasyonlu: false },
  "gosterge-renkler": { id: "gosterge-renkler", baslik: "Gösterge Paneli İkaz Renk Kodları", altBaslik: "Kırmızı = Hemen durdur · Sarı = Servise git · Yeşil/Mavi = Bilgi", yukseklik: 156, animasyonlu: false },
  "lastik-basinc": { id: "lastik-basinc", baslik: "Lastik Basıncı ve Aşınma Bölgeleri", altBaslik: "Düşük basınç kenarlardan · Yüksek basınç ortadan aşındırır", yukseklik: 162, animasyonlu: false },
  "egzoz-renkler": { id: "egzoz-renkler", baslik: "Egzoz Duman Rengine Göre Arıza Teşhisi", altBaslik: "Siyah: yakıt zengin · Mavi: yağ yakma · Beyaz: su/conta", yukseklik: 158, animasyonlu: false },
  "trafik-degerler": { id: "trafik-degerler", baslik: "Trafik Adabı ve Hak İhlalleri", altBaslik: "Birey, toplum, kamu, yaşam ve çevre haklarını koru", yukseklik: 158, animasyonlu: false },
  "ofke-kontrol": { id: "ofke-kontrol", baslik: "Trafikte Öfke Yönetimi — 4 Adım", altBaslik: "Sen dili çatışma çıkarır · Ben dili ve nefes sakinleştirir", yukseklik: 158, animasyonlu: false },
  "alkol-etki": { id: "alkol-etki", baslik: "Alkol ve Yorgunluğun Sürüşe Etkisi", altBaslik: "Hususi 0.50 · Ticari/Aday 0.20 promil · 5 yılda 6ay/2yıl/5yıl", yukseklik: 160, animasyonlu: false },
};

export const KONU_ANIM_IDS = new Set(
  Object.values(KONU_GORSEL_META)
    .filter((m) => m.animasyonlu)
    .map((m) => m.id)
);

export const KONU_GORSEL_IDS = Object.keys(KONU_GORSEL_META);

function r1(n: number): number {
  return Math.round(n * 10) / 10;
}

function clamp01(t: number): number {
  if (!Number.isFinite(t)) return 0;
  return ((t % 1) + 1) % 1;
}

/** Üstten görünüm detaylı mini araç (yatay sağa bakar, merkez cx,cy) */
function ustAraba(cx: number, cy: number, renk: string, aci = 0, sinyalSol = false, sinyalSag = false, fren = false): string {
  return `
    <g transform="translate(${r1(cx)},${r1(cy)}) rotate(${r1(aci)})">
      <rect x="-23" y="-11" width="46" height="24" rx="7" fill="#000000" opacity="0.25"/>
      <rect x="-24" y="-12" width="48" height="24" rx="7" fill="${renk}"/>
      <rect x="-12" y="-9.5" width="22" height="19" rx="4" fill="#0F172A" opacity="0.24"/>
      <!-- Ön cam -->
      <path d="M5 -9 L14 -8 L14 8 L5 9 Z" fill="#BAE6FD" opacity="0.9"/>
      <!-- Arka cam -->
      <path d="M-16 -8 L-10 -9 L-10 9 L-16 8 Z" fill="#93C5FD" opacity="0.72"/>
      <!-- Farlar -->
      <rect x="21" y="-9" width="3" height="5" rx="1" fill="#FEF08A"/>
      <rect x="21" y="4" width="3" height="5" rx="1" fill="#FEF08A"/>
      <!-- Stop lambaları -->
      <rect x="-24" y="-9" width="3" height="5" rx="1" fill="${fren ? "#FF2E2E" : "#991B1B"}"/>
      <rect x="-24" y="4" width="3" height="5" rx="1" fill="${fren ? "#FF2E2E" : "#991B1B"}"/>
      ${fren ? `<circle cx="-25" cy="-6.5" r="5" fill="#EF4444" opacity="0.45"/><circle cx="-25" cy="6.5" r="5" fill="#EF4444" opacity="0.45"/>` : ""}
      ${sinyalSol ? `<circle cx="22" cy="-10" r="4.5" fill="#FBBF24" opacity="0.9"/><circle cx="-22" cy="-10" r="4.5" fill="#FBBF24" opacity="0.9"/>` : ""}
      ${sinyalSag ? `<circle cx="22" cy="10" r="4.5" fill="#FBBF24" opacity="0.9"/><circle cx="-22" cy="10" r="4.5" fill="#FBBF24" opacity="0.9"/>` : ""}
    </g>
  `;
}

/** Tema renk seti (infografik SVG içi) */
interface TemaPalet {
  bg: string;
  kart: string;
  kartAlt: string;
  kenar: string;
  metin: string;
  soluk: string;
}

function palet(karanlik: boolean): TemaPalet {
  return karanlik
    ? { bg: "#181C24", kart: "#222834", kartAlt: "#11151C", kenar: "#334155", metin: "#F1F5F9", soluk: "#94A3B8" }
    : { bg: "#F4F6F9", kart: "#FFFFFF", kartAlt: "#E8EDF4", kenar: "#CBD5E1", metin: "#0F172A", soluk: "#475569" };
}

/**
 * Verilen görsel/animasyon ID'si için tam SVG stringi üretir.
 */
export function konuGorselSvg(id: string, t = 0, karanlik = true): string {
  const meta = KONU_GORSEL_META[id];
  const W = GORSEL_GENISLIK;
  const H = meta?.yukseklik ?? 164;
  const p = palet(karanlik);
  const faz = clamp01(t);
  const sin1 = Math.sin(faz * Math.PI * 2);
  const sin2 = Math.sin(faz * Math.PI * 4);
  const blink = Math.floor(faz * 8) % 2 === 0;

  let icerik = "";

  switch (id) {
    // ══════════════════ 16 ANİMASYONLU SAHNE ══════════════════
    case "takip-mesafesi": {
      const seritKay = r1(faz * 44);
      const onX = 264;
      const arkaX = r1(110 + Math.sin(faz * Math.PI) * 18);
      const mesafe = Math.round(45 - Math.sin(faz * Math.PI) * 8);
      const tehlike = mesafe < 41;
      icerik = `
        <rect width="${W}" height="${H}" fill="#1E293B"/>
        <rect x="0" y="34" width="${W}" height="86" fill="#334155"/>
        <rect x="0" y="34" width="${W}" height="4" fill="#CBD5E1"/>
        <rect x="0" y="116" width="${W}" height="4" fill="#CBD5E1"/>
        <line x1="0" y1="77" x2="${W}" y2="77" stroke="#F8FAFC" stroke-width="2.5" stroke-dasharray="18 14" stroke-dashoffset="${seritKay}"/>
        <!-- Hız rozeti -->
        <rect x="14" y="8" width="84" height="20" rx="10" fill="#0F172A" stroke="#38BDF8" stroke-width="1.2"/>
        <text x="56" y="21.5" fill="#7DD0F0" font-size="9.5" font-weight="800" text-anchor="middle" font-family="sans-serif">HIZ: 90 km/s</text>
        <rect x="218" y="8" width="108" height="20" rx="10" fill="${tehlike ? "#7F1D1D" : "#065F46"}"/>
        <text x="272" y="21.5" fill="#FFFFFF" font-size="9.5" font-weight="800" text-anchor="middle" font-family="sans-serif">${tehlike ? "ÇOK YAKIN!" : "GÜVENLİ: ≥ 45 m"}</text>
        <!-- Mesafe oku -->
        <line x1="${arkaX + 26}" y1="98" x2="${onX - 26}" y2="98" stroke="${tehlike ? "#EF4444" : "#FBBF24"}" stroke-width="2.5" stroke-dasharray="5 3"/>
        <rect x="${r1((arkaX + onX) / 2 - 26)}" y="85" width="52" height="17" rx="5" fill="#0F172A"/>
        <text x="${r1((arkaX + onX) / 2)}" y="97" fill="${tehlike ? "#FCA5A5" : "#FDE047"}" font-size="10" font-weight="900" text-anchor="middle" font-family="sans-serif">${mesafe} m</text>
        ${ustAraba(arkaX, 98, "#3B82F6", 0, false, false, tehlike)}
        ${ustAraba(onX, 98, "#94A3B8", 0, false, false, tehlike)}
        <rect x="14" y="130" width="312" height="28" rx="8" fill="#0F172A" fill-opacity="0.82"/>
        <text x="170" y="148" fill="#E2E8F0" font-size="10" font-weight="700" text-anchor="middle" font-family="sans-serif">Formül: Hız ÷ 2 metre · Yağış/buzda mesafeyi artır</text>
      `;
      break;
    }

    case "2-saniye": {
      const x1 = r1(95 + faz * 225);
      const x2 = r1(x1 - 118);
      const noktaX = 190;
      const gecti1 = x1 >= noktaX;
      const gecti2 = x2 >= noktaX;
      const sayac = !gecti1 ? "Bekle..." : gecti2 ? "2 sn TAMAM ✓" : x1 - noktaX < 58 ? "88..." : "88 - 89!";
      icerik = `
        <rect width="${W}" height="${H}" fill="#1E293B"/>
        <rect x="0" y="42" width="${W}" height="74" fill="#334155"/>
        <line x1="0" y1="79" x2="${W}" y2="79" stroke="#F8FAFC" stroke-width="2" stroke-dasharray="16 12"/>
        <!-- Sabit referans noktası (ağaç + çizgi) -->
        <line x1="${noktaX}" y1="36" x2="${noktaX}" y2="122" stroke="#FDE047" stroke-width="2" stroke-dasharray="4 3"/>
        <circle cx="${noktaX}" cy="24" r="13" fill="#16A34A" stroke="#86EFAC" stroke-width="2"/>
        <rect x="${noktaX - 2.5}" y="32" width="5" height="10" fill="#78350F"/>
        <rect x="14" y="10" width="136" height="22" rx="10" fill="#0F172A"/>
        <text x="82" y="24.5" fill="#FDE047" font-size="10" font-weight="900" text-anchor="middle" font-family="sans-serif">Sayaç: ${sayac}</text>
        ${ustAraba(x1 > 345 ? x1 - 340 : x1, 96, "#94A3B8")}
        ${x2 > -20 ? ustAraba(x2, 96, "#22C55E") : ""}
        <rect x="14" y="128" width="312" height="28" rx="8" fill="#0F172A" fill-opacity="0.82"/>
        <text x="170" y="146" fill="#E2E8F0" font-size="9.8" font-weight="700" text-anchor="middle" font-family="sans-serif">Öndeki araç sabit noktayı geçince "88-89" say → 2 saniye</text>
      `;
      break;
    }

    case "yaya-gecit-diyagram": {
      // 0..0.3 araç yaklaşır ve durur, 0.3..0.8 yaya geçer, 0.8..1 araç devam eder
      const arabaX = faz < 0.28 ? r1(46 + (faz / 0.28) * 92) : faz < 0.78 ? 138 : r1(138 + ((faz - 0.78) / 0.22) * 175);
      const fren = faz >= 0.14 && faz < 0.78;
      const yayaY = faz < 0.12 ? 32 : faz < 0.75 ? r1(32 + ((faz - 0.12) / 0.63) * 98) : 130;
      icerik = `
        <rect width="${W}" height="${H}" fill="#1E293B"/>
        <rect x="0" y="0" width="${W}" height="34" fill="#64748B"/>
        <rect x="0" y="124" width="${W}" height="44" fill="#64748B"/>
        <rect x="0" y="34" width="${W}" height="90" fill="#334155"/>
        <!-- Zebra şeritler -->
        ${[0, 1, 2, 3, 4].map((i) => `<rect x="192" y="${40 + i * 17}" width="44" height="10" rx="2" fill="#F8FAFC"/>`).join("")}
        <!-- Dur çizgisi -->
        <line x1="176" y1="80" x2="176" y2="122" stroke="#F8FAFC" stroke-width="4"/>
        ${ustAraba(arabaX, 100, "#3B82F6", 0, false, false, fren)}
        <!-- Yaya figürü -->
        <g transform="translate(214,${yayaY})">
          <circle cx="0" cy="0" r="8" fill="#FDE047" stroke="#0F172A" stroke-width="1.5"/>
          <circle cx="0" cy="-2" r="4" fill="#1E293B"/>
        </g>
        <rect x="14" y="132" width="312" height="26" rx="8" fill="#0F172A" fill-opacity="0.86"/>
        <text x="170" y="149" fill="${fren ? "#86EFAC" : "#E2E8F0"}" font-size="9.8" font-weight="800" text-anchor="middle" font-family="sans-serif">${fren ? "ARAÇ DURDU · YAYA GÜVENLE GEÇİYOR ✓" : "Yaya geçidine yaklaşırken hız kes, yayaya ilk geçiş hakkı ver"}</text>
      `;
      break;
    }

    case "sollama-kural": {
      // 4 aşama: 0-0.25 sol sinyal, 0.25-0.55 üst şeride geçiş, 0.55-0.8 sağ sinyal & dönüş, 0.8-1 tamamlandı
      let ax = 66;
      let ay = 104;
      let aci = 0;
      let solS = false;
      let sagS = false;
      let asama = "1. Ayna · Sol Sinyal";
      if (faz < 0.25) {
        ax = r1(66 + (faz / 0.25) * 44);
        solS = blink;
      } else if (faz < 0.55) {
        const u = (faz - 0.25) / 0.3;
        ax = r1(110 + u * 86);
        ay = r1(104 - Math.sin(Math.min(1, u * 1.4) * (Math.PI / 2)) * 42);
        aci = u < 0.5 ? -14 : 0;
        solS = u < 0.4 && blink;
        asama = "2. Sol Şeritten Güvenli Geçiş";
      } else if (faz < 0.85) {
        const u = (faz - 0.55) / 0.3;
        ax = r1(196 + u * 88);
        ay = r1(62 + u * 42);
        aci = u < 0.7 ? 14 : 0;
        sagS = blink;
        asama = "3. Aynada Gör · Sağ Sinyalle Dön";
      } else {
        ax = r1(284 + ((faz - 0.85) / 0.15) * 32);
        ay = 104;
        asama = "4. Sollama Tamamlandı ✓";
      }
      icerik = `
        <rect width="${W}" height="${H}" fill="#1E293B"/>
        <rect x="0" y="34" width="${W}" height="96" fill="#334155"/>
        <line x1="0" y1="82" x2="${W}" y2="82" stroke="#F8FAFC" stroke-width="2.5" stroke-dasharray="16 12"/>
        <rect x="14" y="8" width="210" height="20" rx="10" fill="#0F172A" stroke="#38BDF8" stroke-width="1.2"/>
        <text x="119" y="21.5" fill="#7DD0F0" font-size="9.5" font-weight="800" text-anchor="middle" font-family="sans-serif">${asama}</text>
        ${ustAraba(182, 104, "#94A3B8")}
        ${ustAraba(ax, ay, "#22C55E", aci, solS, sagS)}
        <rect x="14" y="138" width="312" height="26" rx="8" fill="#0F172A" fill-opacity="0.86"/>
        <text x="170" y="154.5" fill="#FCA5A5" font-size="8.2" font-weight="800" text-anchor="middle" font-family="sans-serif">Viraj · Tepe üstü · Kavşak · Köprü · Tünelde YASAK</text>
      `;
      break;
    }

    case "gecis-onceligi": {
      const idx = Math.floor(faz * 4);
      const adimlar = [
        { n: "1", ad: "Trafik Polisi", acik: "En üst yetki! Işık yeşil olsa bile polis dur derse DUR.", renk: "#EF4444" },
        { n: "2", ad: "Işıklı İşaret", acik: "Polis yoksa trafik lambalarına uyulur.", renk: "#F59E0B" },
        { n: "3", ad: "Trafik Levhası", acik: "Işık yoksa veya arızalıysa DUR / YOL VER levhaları geçerlidir.", renk: "#3B82F6" },
        { n: "4", ad: "Yer İşaretlemesi", acik: "Levha da yoksa yol çizgileri ve sağdan gelen kuralı uygulanır.", renk: "#10B981" },
      ];
      icerik = `
        <rect width="${W}" height="${H}" fill="${p.bg}"/>
        ${adimlar
          .map((a, i) => {
            const aktif = i === idx;
            const y = 12 + i * 37;
            return `
              <rect x="14" y="${y}" width="312" height="31" rx="9" fill="${aktif ? a.renk : p.kart}" fill-opacity="${aktif ? 0.2 : 1}" stroke="${aktif ? a.renk : p.kenar}" stroke-width="${aktif ? 2 : 1}"/>
              <circle cx="34" cy="${y + 15.5}" r="10.5" fill="${a.renk}"/>
              <text x="34" y="${y + 19.5}" fill="#FFFFFF" font-size="11" font-weight="900" text-anchor="middle" font-family="sans-serif">${a.n}</text>
              <text x="53" y="${y + 13.5}" fill="${p.metin}" font-size="10.5" font-weight="800" font-family="sans-serif">${a.ad}</text>
              <text x="53" y="${y + 25.5}" fill="${p.soluk}" font-size="8.6" font-weight="600" font-family="sans-serif">${a.acik}</text>
            `;
          })
          .join("")}
      `;
      break;
    }

    case "polis-isaretleri": {
      const mod = Math.floor(faz * 3); // 0: İki kol yana (Omuz GEÇ, Ön-Arka DUR), 1: Tek kol havada (HEPSİ DUR), 2: Yavaşlatma
      const basliklar = [
        { k: "KOLLAR YANA AÇIK", d: "Omuz yönü GEÇER · Ön ve arka yön DURUR", renk: "#22C55E" },
        { k: "TEK KOL HAVADA", d: "Bütün yönlerdeki araçlar DURUR!", renk: "#EF4444" },
        { k: "KOL AŞAĞI-YUKARI", d: "Trafiği YAVAŞLATMA işaretidir", renk: "#F59E0B" },
      ];
      const b = basliklar[mod];
      const yavasAci = r1(18 + sin2 * 26);
      const solKol = mod === 0 ? `<line x1="-10" y1="-26" x2="-42" y2="-26" stroke="#1D4ED8" stroke-width="6.5" stroke-linecap="round"/><circle cx="-44" cy="-26" r="4" fill="#F8FAFC"/>`
        : mod === 1 ? `<line x1="-10" y1="-26" x2="-18" y2="-4" stroke="#1D4ED8" stroke-width="6.5" stroke-linecap="round"/>`
        : `<line x1="-10" y1="-26" x2="-18" y2="-4" stroke="#1D4ED8" stroke-width="6.5" stroke-linecap="round"/>`;
      const sagKol = mod === 0 ? `<line x1="10" y1="-26" x2="42" y2="-26" stroke="#1D4ED8" stroke-width="6.5" stroke-linecap="round"/><circle cx="44" cy="-26" r="4" fill="#F8FAFC"/>`
        : mod === 1 ? `<line x1="10" y1="-26" x2="14" y2="-64" stroke="#1D4ED8" stroke-width="6.5" stroke-linecap="round"/><circle cx="14" cy="-66" r="4.5" fill="#F8FAFC"/>`
        : `<g transform="translate(10,-26) rotate(${yavasAci})"><line x1="0" y1="0" x2="34" y2="0" stroke="#1D4ED8" stroke-width="6.5" stroke-linecap="round"/><circle cx="36" cy="0" r="4" fill="#F8FAFC"/></g>`;

      icerik = `
        <rect width="${W}" height="${H}" fill="#1E293B"/>
        <rect x="0" y="128" width="${W}" height="48" fill="#334155"/>
        <!-- Polis karakteri merkezde -->
        <g transform="translate(170,136)">
          <ellipse cx="0" cy="4" rx="22" ry="5" fill="#000000" opacity="0.28"/>
          <rect x="-9" y="-2" width="7" height="22" rx="3" fill="#0F172A" transform="translate(0,-18)"/>
          <rect x="2" y="-2" width="7" height="22" rx="3" fill="#0F172A" transform="translate(0,-18)"/>
          <rect x="-13" y="-34" width="26" height="28" rx="6" fill="#1D4ED8"/>
          <rect x="-13" y="-26" width="26" height="5" fill="#BEF264"/>
          <circle cx="0" cy="-46" r="11" fill="#F8CAA4"/>
          <circle cx="-4" cy="-47" r="1.6" fill="#0F172A"/>
          <circle cx="4" cy="-47" r="1.6" fill="#0F172A"/>
          <path d="M-12 -53 Q0 -62 12 -53 Z" fill="#0F172A"/>
          <rect x="-14" y="-54" width="28" height="3.5" rx="1.5" fill="#1E40AF"/>
          ${solKol}
          ${sagKol}
        </g>
        <!-- Sol & sağ yön okları -->
        ${mod === 0 ? `
          <path d="M36 96 L84 96 M74 88 L85 96 L74 104" fill="none" stroke="#22C55E" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M304 96 L256 96 M266 88 L255 96 L266 104" fill="none" stroke="#22C55E" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="60" y="84" fill="#86EFAC" font-size="9.5" font-weight="900" text-anchor="middle" font-family="sans-serif">GEÇ</text>
          <text x="280" y="84" fill="#86EFAC" font-size="9.5" font-weight="900" text-anchor="middle" font-family="sans-serif">GEÇ</text>
        ` : ""}
        <rect x="16" y="10" width="308" height="36" rx="10" fill="#0F172A" stroke="${b.renk}" stroke-width="1.6"/>
        <text x="170" y="25" fill="${b.renk}" font-size="10.5" font-weight="900" text-anchor="middle" font-family="sans-serif">${b.k}</text>
        <text x="170" y="39" fill="#E2E8F0" font-size="9.2" font-weight="700" text-anchor="middle" font-family="sans-serif">${b.d}</text>
      `;
      break;
    }

    case "isik-sirasi": {
      const f = Math.floor(faz * 4); // 0: Kırmızı, 1: Kırmızı+Sarı, 2: Yeşil, 3: Sarı
      const lbl = ["KIRMIZI: Tam Dur", "KIRMIZI + SARI: Harekete Hazırlan", "YEŞİL: Yol Açıksa Geç", "SARI: Durabilecek Mesafedeysen Dur"][f];
      const fasilaliYan = blink;
      icerik = `
        <rect width="${W}" height="${H}" fill="${p.bg}"/>
        <!-- Standart lamba -->
        <rect x="26" y="18" width="48" height="114" rx="12" fill="#0F172A" stroke="#475569" stroke-width="2"/>
        <circle cx="50" cy="40" r="12" fill="#EF4444" opacity="${f === 0 || f === 1 ? 1 : 0.2}"/>
        <circle cx="50" cy="75" r="12" fill="#FBBF24" opacity="${f === 1 || f === 3 ? 1 : 0.2}"/>
        <circle cx="50" cy="110" r="12" fill="#22C55E" opacity="${f === 2 ? 1 : 0.2}"/>
        <!-- Açıklama kutusu -->
        <rect x="90" y="18" width="234" height="44" rx="10" fill="${p.kart}" stroke="${p.kenar}" stroke-width="1.3"/>
        <text x="102" y="36" fill="${p.soluk}" font-size="8.8" font-weight="800" font-family="sans-serif">NORMAL DÖNGÜ</text>
        <text x="102" y="52" fill="${p.metin}" font-size="10.5" font-weight="900" font-family="sans-serif">${lbl}</text>
        <!-- Fasılalı kırmızı & sarı karşılaştırması -->
        <rect x="90" y="72" width="112" height="60" rx="10" fill="#7F1D1D" fill-opacity="${karanlik ? 0.55 : 0.14}" stroke="#EF4444" stroke-width="1.5"/>
        <circle cx="110" cy="94" r="9" fill="#EF4444" opacity="${fasilaliYan ? 1 : 0.25}"/>
        <text x="126" y="92" fill="${p.metin}" font-size="9.5" font-weight="900" font-family="sans-serif">Fasılalı Kırmızı</text>
        <text x="126" y="105" fill="#EF4444" font-size="9" font-weight="800" font-family="sans-serif">= DUR Levhası</text>
        <text x="146" y="123" fill="${p.soluk}" font-size="8.2" text-anchor="middle" font-family="sans-serif">Mutlaka dur, sonra geç</text>

        <rect x="212" y="72" width="112" height="60" rx="10" fill="#78350F" fill-opacity="${karanlik ? 0.5 : 0.14}" stroke="#F59E0B" stroke-width="1.5"/>
        <circle cx="232" cy="94" r="9" fill="#FBBF24" opacity="${fasilaliYan ? 1 : 0.25}"/>
        <text x="248" y="92" fill="${p.metin}" font-size="9.5" font-weight="900" font-family="sans-serif">Fasılalı Sarı</text>
        <text x="248" y="105" fill="#D97706" font-size="9" font-weight="800" font-family="sans-serif">= YOL VER</text>
        <text x="268" y="123" fill="${p.soluk}" font-size="8.2" text-anchor="middle" font-family="sans-serif">Yavaşla, dikkatle geç</text>
        <text x="170" y="154" fill="${p.soluk}" font-size="9" font-weight="700" text-anchor="middle" font-family="sans-serif">Kırmızı + Sarı birlikte yanarsa yeşil yanmak üzeredir</text>
      `;
      break;
    }

    case "park-egim": {
      const tekerAci = r1(Math.sin(faz * Math.PI) * 28);
      icerik = `
        <rect width="${W}" height="${H}" fill="${p.bg}"/>
        <!-- Sol kart: Yokuş Yukarı -->
        <rect x="14" y="12" width="150" height="144" rx="12" fill="${p.kart}" stroke="${p.kenar}" stroke-width="1.4"/>
        <text x="89" y="30" fill="#3B82F6" font-size="10" font-weight="900" text-anchor="middle" font-family="sans-serif">YOKUŞ YUKARI ↑</text>
        <!-- Kaldırım sağda -->
        <rect x="130" y="40" width="22" height="86" rx="4" fill="#94A3B8"/>
        <text x="141" y="86" fill="#0F172A" font-size="7.5" font-weight="900" text-anchor="middle" transform="rotate(-90 141 86)" font-family="sans-serif">KALDIRIM</text>
        <!-- Araç gövde -->
        <rect x="64" y="54" width="44" height="62" rx="10" fill="#3B82F6"/>
        <rect x="70" y="64" width="32" height="14" rx="3" fill="#BAE6FD"/>
        <!-- Ön tekerler sola (yola doğru) -->
        <rect x="58" y="60" width="8" height="18" rx="3" fill="#0F172A" transform="rotate(${-tekerAci} 62 69)"/>
        <rect x="106" y="60" width="8" height="18" rx="3" fill="#0F172A" transform="rotate(${-tekerAci} 110 69)"/>
        <text x="89" y="140" fill="${p.metin}" font-size="7.6" font-weight="800" text-anchor="middle" font-family="sans-serif">Teker YOLA (Sola) · 1. Vites</text>

        <!-- Sağ kart: Yokuş Aşağı -->
        <rect x="176" y="12" width="150" height="144" rx="12" fill="${p.kart}" stroke="${p.kenar}" stroke-width="1.4"/>
        <text x="251" y="30" fill="#EF4444" font-size="10" font-weight="900" text-anchor="middle" font-family="sans-serif">YOKUŞ AŞAĞI ↓</text>
        <rect x="292" y="40" width="22" height="86" rx="4" fill="#94A3B8"/>
        <text x="303" y="86" fill="#0F172A" font-size="7.5" font-weight="900" text-anchor="middle" transform="rotate(-90 303 86)" font-family="sans-serif">KALDIRIM</text>
        <rect x="226" y="54" width="44" height="62" rx="10" fill="#EF4444"/>
        <rect x="232" y="92" width="32" height="14" rx="3" fill="#BAE6FD"/>
        <!-- Ön tekerler sağa (kaldırıma doğru) -->
        <rect x="220" y="92" width="8" height="18" rx="3" fill="#0F172A" transform="rotate(${-tekerAci} 224 101)"/>
        <rect x="268" y="92" width="8" height="18" rx="3" fill="#0F172A" transform="rotate(${-tekerAci} 272 101)"/>
        <text x="251" y="140" fill="${p.metin}" font-size="7.6" font-weight="800" text-anchor="middle" font-family="sans-serif">Teker KALDIRIMA · Geri Vites</text>
      `;
      break;
    }

    case "far-turleri": {
      // Karşıdan araç yaklaşınca otomatik kısa fara düşme
      const karsiX = r1(360 - faz * 250);
      const kisaMod = karsiX < 280;
      icerik = `
        <rect width="${W}" height="${H}" fill="#020617"/>
        <rect x="0" y="38" width="${W}" height="86" fill="#1E293B"/>
        <line x1="0" y1="81" x2="${W}" y2="81" stroke="#475569" stroke-width="2" stroke-dasharray="14 10"/>
        <!-- Bizim aracın far hüzmesi -->
        <polygon points="104,92 ${kisaMod ? "196,76 196,120" : "310,60 310,124"} 104,110" fill="${kisaMod ? "#FEF08A" : "#60A5FA"}" opacity="0.34"/>
        <!-- Karşı aracın farı -->
        ${karsiX < 345 ? `<polygon points="${karsiX - 24},54 ${karsiX - 96},44 ${karsiX - 96},74 ${karsiX - 24},66" fill="#FEF08A" opacity="0.28"/>` : ""}
        ${ustAraba(82, 102, "#38BDF8")}
        ${karsiX < 345 ? ustAraba(karsiX, 60, "#E2E8F0", 180) : ""}
        <rect x="14" y="10" width="166" height="22" rx="10" fill="${kisaMod ? "#15803D" : "#1D4ED8"}"/>
        <text x="97" y="24.5" fill="#FFFFFF" font-size="9.5" font-weight="900" text-anchor="middle" font-family="sans-serif">${kisaMod ? "KISA FAR (25 m) · Kamaştırma!" : "UZUN FAR (100 m) · Yol Boş"}</text>
        <rect x="14" y="132" width="312" height="26" rx="8" fill="#0F172A"/>
        <text x="170" y="148.5" fill="#CBD5E1" font-size="8.0" font-weight="700" text-anchor="middle" font-family="sans-serif">Karşıdan araç gelirken veya öndekini takip ederken KISA FAR yakılır</text>
      `;
      break;
    }

    case "tyd-30-2": {
      const nefesFazi = faz > 0.72;
      const basim = nefesFazi ? 0 : r1(Math.abs(Math.sin(faz * Math.PI * 12)) * 7);
      const sayi = nefesFazi ? (faz > 0.86 ? 2 : 1) : Math.min(30, Math.max(1, Math.ceil((faz / 0.72) * 30)));
      icerik = `
        <rect width="${W}" height="${H}" fill="${p.bg}"/>
        <!-- Sol: 30 Göğüs Basısı -->
        <rect x="14" y="14" width="152" height="114" rx="12" fill="${!nefesFazi ? "#DC2626" : p.kart}" fill-opacity="${!nefesFazi ? 0.18 : 1}" stroke="${!nefesFazi ? "#EF4444" : p.kenar}" stroke-width="2"/>
        <text x="90" y="34" fill="#EF4444" font-size="10" font-weight="900" text-anchor="middle" font-family="sans-serif">GÖĞÜS BASISI</text>
        <!-- Göğüs kafesi + el -->
        <rect x="44" y="${r1(74 + basim * 0.4)}" width="92" height="22" rx="10" fill="#60A5FA"/>
        <rect x="74" y="${r1(52 + basim)}" width="32" height="18" rx="6" fill="#F8CAA4" stroke="#B45309" stroke-width="1.5"/>
        <text x="90" y="117" fill="${p.metin}" font-size="14" font-weight="900" text-anchor="middle" font-family="sans-serif">${!nefesFazi ? `${sayi} / 30` : "30 tamam ✓"}</text>

        <!-- Sağ: 2 Suni Solunum -->
        <rect x="174" y="14" width="152" height="114" rx="12" fill="${nefesFazi ? "#2563EB" : p.kart}" fill-opacity="${nefesFazi ? 0.18 : 1}" stroke="${nefesFazi ? "#3B82F6" : p.kenar}" stroke-width="2"/>
        <text x="250" y="34" fill="#3B82F6" font-size="10" font-weight="900" text-anchor="middle" font-family="sans-serif">SUNİ SOLUNUM</text>
        <circle cx="250" cy="72" r="${nefesFazi ? r1(18 + Math.abs(sin2) * 6) : 16}" fill="#38BDF8" opacity="0.35"/>
        <circle cx="250" cy="72" r="13" fill="#3B82F6"/>
        <text x="250" y="76" fill="#FFFFFF" font-size="11" font-weight="900" text-anchor="middle" font-family="sans-serif">O₂</text>
        <text x="250" y="117" fill="${p.metin}" font-size="14" font-weight="900" text-anchor="middle" font-family="sans-serif">${nefesFazi ? `${sayi} / 2 nefes` : "2 kurtarıcı"}</text>

        <text x="170" y="150" fill="${p.soluk}" font-size="9.5" font-weight="800" text-anchor="middle" font-family="sans-serif">Yetişkin: 5 cm · Bebek: 4 cm · Hız: 100-120 bası/dk</text>
      `;
      break;
    }

    case "heimlich": {
      const itme = r1(Math.max(0, Math.sin(faz * Math.PI * 2)) * 12);
      icerik = `
        <rect width="${W}" height="${H}" fill="${p.bg}"/>
        <rect x="14" y="12" width="146" height="148" rx="12" fill="${p.kart}" stroke="${p.kenar}" stroke-width="1.4"/>
        <!-- Hasta çizimi -->
        <circle cx="87" cy="44" r="14" fill="#F8CAA4"/>
        <rect x="65" y="60" width="44" height="66" rx="12" fill="#3B82F6"/>
        <!-- Yumruk + içe-yukarı ok -->
        <circle cx="87" cy="${r1(98 - itme)}" r="9" fill="#F97316" stroke="#FFFFFF" stroke-width="2"/>
        <path d="M87 ${r1(84 - itme)} L87 ${r1(64 - itme)} M81 ${r1(71 - itme)} L87 ${r1(63 - itme)} L93 ${r1(71 - itme)}" fill="none" stroke="#FDE047" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="87" y="148" fill="${p.soluk}" font-size="9" font-weight="800" text-anchor="middle" font-family="sans-serif">Göbek üstü · İçe-Yukarı</text>

        <!-- Adım kartları -->
        ${[
          ["1. Kısmi Tıkanma", "Öksürebiliyorsa dokunma, öksürmeye teşvik et.", "#10B981"],
          ["2. Tam Tıkanma", "Nefes alamaz, konuşamaz, ellerini boynuna götürür.", "#EF4444"],
          ["3. 5 Sırt + 5 Karın", "5 kez kürek kemiği arasına, 5 kez Heimlich basısı!", "#F59E0B"],
        ]
          .map(
            ([b, a, c], i) => `
          <rect x="170" y="${14 + i * 50}" width="156" height="44" rx="10" fill="${p.kart}" stroke="${c}" stroke-width="1.5"/>
          <text x="180" y="${30 + i * 50}" fill="${c}" font-size="9.5" font-weight="900" font-family="sans-serif">${b}</text>
          <text x="180" y="${45 + i * 50}" fill="${p.metin}" font-size="8.2" font-weight="600" font-family="sans-serif">${a.slice(0, 34)}</text>
        `
          )
          .join("")}
      `;
      break;
    }

    case "dort-zaman": {
      const z = Math.floor(faz * 4); // 0 Emme, 1 Sıkıştırma, 2 Ateşleme, 3 Egzoz
      const alt = (faz * 4) % 1;
      // Piston hareketi: Emme aşağı, Sıkıştırma yukarı, Ateşleme aşağı, Egzoz yukarı
      const py = z === 0 || z === 2 ? r1(64 + alt * 44) : r1(108 - alt * 44);
      const emmeAcik = z === 0;
      const egzozAcik = z === 3;
      const ates = z === 2 && alt < 0.4;
      const hazneRenk = z === 0 ? "#38BDF8" : z === 1 ? "#8B5CF6" : z === 2 ? "#F97316" : "#64748B";
      const adlar = ["1. EMME", "2. SIKIŞTIRMA", "3. ATEŞLEME (İŞ)", "4. EGZOZ"];
      const aciklar = [
        "Emme supabı açılır, piston iner, hava-yakıt dolar.",
        "Supaplar kapalı, piston çıkar, karışım sıkışır.",
        "Buji kıvılcım çakar (dizelde mazot püskürür), güç üretilir!",
        "Egzoz supabı açılır, yanmış gazlar dışarı atılır.",
      ];
      icerik = `
        <rect width="${W}" height="${H}" fill="${p.bg}"/>
        <!-- Silindir -->
        <rect x="26" y="24" width="96" height="126" rx="10" fill="#1E293B" stroke="#64748B" stroke-width="3"/>
        <rect x="34" y="34" width="80" height="${r1(py - 34)}" fill="${hazneRenk}" opacity="0.34"/>
        <!-- Emme supabı (sol) -->
        <rect x="46" y="${emmeAcik ? 34 : 26}" width="14" height="5" rx="2" fill="#38BDF8"/>
        <!-- Egzoz supabı (sağ) -->
        <rect x="88" y="${egzozAcik ? 34 : 26}" width="14" height="5" rx="2" fill="#94A3B8"/>
        <!-- Buji -->
        <rect x="69" y="16" width="10" height="18" rx="2" fill="#E2E8F0"/>
        ${ates ? `<polygon points="74,36 64,48 74,45 68,58 84,44 75,46 82,36" fill="#FDE047"/>` : ""}
        <!-- Piston -->
        <rect x="36" y="${py}" width="76" height="22" rx="4" fill="#F59E0B" stroke="#FEF3C7" stroke-width="1.5"/>
        <line x1="74" y1="${py + 22}" x2="74" y2="148" stroke="#CBD5E1" stroke-width="5" stroke-linecap="round"/>

        <!-- Sağ 4 zaman kartları -->
        ${adlar
          .map((ad, i) => {
            const aktif = i === z;
            const renkler = ["#3B82F6", "#8B5CF6", "#F97316", "#64748B"];
            return `
              <rect x="138" y="${16 + i * 32}" width="188" height="26" rx="8" fill="${aktif ? renkler[i] : p.kart}" stroke="${aktif ? renkler[i] : p.kenar}" stroke-width="1.4"/>
              <text x="150" y="${33 + i * 32}" fill="${aktif ? "#FFFFFF" : p.metin}" font-size="10" font-weight="900" font-family="sans-serif">${ad}</text>
            `;
          })
          .join("")}
        <text x="170" y="166" fill="${p.soluk}" font-size="8.8" font-weight="700" text-anchor="middle" font-family="sans-serif">${aciklar[z]}</text>
      `;
      break;
    }

    case "vites-akisi": {
      const idx = Math.floor(faz * 5);
      const ogeler = [
        ["Motor", "Güç üretir", "#F59E0B"],
        ["Debriyaj", "Gücü keser", "#EF4444"],
        ["Şanzıman", "Tork/hız", "#8B5CF6"],
        ["Diferansiyel", "Viraj dengesi", "#3B82F6"],
        ["Tekerlek", "Yola aktarır", "#10B981"],
      ];
      icerik = `
        <rect width="${W}" height="${H}" fill="${p.bg}"/>
        ${ogeler
          .map(([ad, alt, c], i) => {
            const x = 12 + i * 64;
            const aktif = i === idx;
            return `
              <rect x="${x}" y="30" width="56" height="68" rx="10" fill="${aktif ? c : p.kart}" stroke="${c}" stroke-width="${aktif ? 2.5 : 1.4}"/>
              <text x="${x + 28}" y="58" fill="${aktif ? "#FFFFFF" : p.metin}" font-size="8.8" font-weight="900" text-anchor="middle" font-family="sans-serif">${ad}</text>
              <text x="${x + 28}" y="76" fill="${aktif ? "#F8FAFC" : p.soluk}" font-size="7.4" font-weight="700" text-anchor="middle" font-family="sans-serif">${alt}</text>
              ${i < 4 ? `<path d="M${x + 56} 64 L${x + 64} 64" stroke="${i < idx ? "#22C55E" : p.kenar}" stroke-width="3"/>` : ""}
            `;
          })
          .join("")}
        <rect x="14" y="114" width="312" height="32" rx="8" fill="${p.kartAlt}" stroke="${p.kenar}" stroke-width="1"/>
        <text x="170" y="133.5" fill="${p.metin}" font-size="8.0" font-weight="800" text-anchor="middle" font-family="sans-serif">Şaft → Diferansiyel → Aks → Teker (Virajda dış teker hızlı döner)</text>
      `;
      break;
    }

    case "abs-sema": {
      // Üst şerit: ABS'siz kilitli kayar ve engele çarpar; Alt şerit: ABS'li engelden kaçar!
      const x1 = r1(52 + faz * 192);
      const x2 = r1(52 + faz * 225);
      const y2 = faz < 0.45 ? 112 : faz < 0.78 ? r1(112 + Math.sin(((faz - 0.45) / 0.33) * Math.PI) * 26) : 112;
      const aci2 = faz > 0.45 && faz < 0.62 ? 18 : faz >= 0.62 && faz < 0.78 ? -16 : 0;
      icerik = `
        <rect width="${W}" height="${H}" fill="#1E293B"/>
        <!-- Üst: ABS YOK -->
        <rect x="10" y="14" width="320" height="58" rx="10" fill="#334155"/>
        <text x="20" y="28" fill="#FCA5A5" font-size="8.8" font-weight="900" font-family="sans-serif">ABS YOK (Tekerlek kilitlenir · Direksiyon dönmez)</text>
        <line x1="60" y1="48" x2="${x1}" y2="48" stroke="#0F172A" stroke-width="5" opacity="0.6"/>
        <rect x="266" y="34" width="16" height="32" rx="4" fill="#EF4444"/>
        ${ustAraba(Math.min(244, x1), 50, "#94A3B8", 0, false, false, true)}

        <!-- Alt: ABS VAR -->
        <rect x="10" y="80" width="320" height="82" rx="10" fill="#334155"/>
        <text x="20" y="95" fill="#86EFAC" font-size="8.8" font-weight="900" font-family="sans-serif">ABS AKTİF (Pedala tam bas · Engelden kaçabilirsin ✓)</text>
        <rect x="210" y="99" width="16" height="24" rx="4" fill="#F59E0B"/>
        ${ustAraba(x2 > 312 ? 312 : x2, y2, "#22C55E", aci2, false, false, true)}
      `;
      break;
    }

    case "sok-pozisyonu": {
      const yuk = r1(Math.sin(faz * Math.PI) * 5);
      icerik = `
        <rect width="${W}" height="${H}" fill="${p.bg}"/>
        <line x1="28" y1="112" x2="312" y2="112" stroke="${p.kenar}" stroke-width="3" stroke-linecap="round"/>
        <!-- Baş -->
        <circle cx="66" cy="98" r="12" fill="#F8CAA4"/>
        <!-- Gövde + battaniye -->
        <rect x="80" y="90" width="104" height="20" rx="8" fill="#3B82F6"/>
        <rect x="92" y="86" width="84" height="14" rx="6" fill="#F59E0B" opacity="0.88"/>
        <text x="134" y="96" fill="#FFFFFF" font-size="8" font-weight="900" text-anchor="middle" font-family="sans-serif">ÜZERİ ÖRTÜLÜR</text>
        <!-- 30 cm kaldırılmış bacaklar -->
        <g transform="translate(182,98) rotate(${r1(-20 - yuk * 0.4)})">
          <rect x="0" y="-7" width="84" height="16" rx="7" fill="#60A5FA"/>
        </g>
        <rect x="256" y="72" width="44" height="38" rx="6" fill="#10B981" opacity="0.24" stroke="#10B981" stroke-width="1.8"/>
        <text x="278" y="95" fill="#10B981" font-size="11" font-weight="900" text-anchor="middle" font-family="sans-serif">30 cm</text>
        <rect x="14" y="124" width="312" height="28" rx="8" fill="#7F1D1D" fill-opacity="${karanlik ? 0.5 : 0.12}" stroke="#EF4444" stroke-width="1.2"/>
        <text x="170" y="141.5" fill="#EF4444" font-size="7.8" font-weight="800" text-anchor="middle" font-family="sans-serif">Baş, göğüs, omurga ve bacak kırığında ŞOK POZİSYONU VERİLMEZ!</text>
      `;
      break;
    }

    case "koma-pozisyonu": {
      const r = r1(8 + Math.abs(sin1) * 7);
      icerik = `
        <rect width="${W}" height="${H}" fill="${p.bg}"/>
        <line x1="28" y1="110" x2="312" y2="110" stroke="${p.kenar}" stroke-width="3" stroke-linecap="round"/>
        <ellipse cx="164" cy="94" rx="76" ry="18" fill="#3B82F6"/>
        <rect x="134" y="88" width="54" height="14" rx="7" fill="#60A5FA" transform="rotate(14 134 88)"/>
        <circle cx="252" cy="90" r="14" fill="#F8CAA4"/>
        <!-- Nefes dalgası -->
        <circle cx="276" cy="84" r="${r}" fill="none" stroke="#22C55E" stroke-width="2" opacity="0.8"/>
        <text x="278" y="64" fill="#22C55E" font-size="9" font-weight="900" text-anchor="middle" font-family="sans-serif">SOLUNUM VAR ✓</text>
        <rect x="14" y="122" width="312" height="30" rx="8" fill="${p.kartAlt}" stroke="${p.kenar}" stroke-width="1.2"/>
        <text x="170" y="140" fill="${p.metin}" font-size="7.9" font-weight="800" text-anchor="middle" font-family="sans-serif">Bilinç KAPALI + Solunum VAR → Yan yatış (Omurga şüphesinde çevirme!)</text>
      `;
      break;
    }

    // ══════════════════ 19 STATİK PREMIUM İNFOGRAFİK ══════════════════
    case "hiz-tablosu": {
      const satirlar: Array<[string, string, string]> = [
        ["Okul / Hastane Önü", "30", "#EF4444"],
        ["Yerleşim Yeri İçi", "50", "#F59E0B"],
        ["Şehirler Arası Çift Yön", "90", "#3B82F6"],
        ["Bölünmüş Yol", "110", "#10B981"],
        ["Otoyol (KGM / YİD)", "130 / 140", "#8B5CF6"],
      ];
      icerik = `
        <rect width="${W}" height="${H}" fill="${p.bg}"/>
        ${satirlar
          .map(([ad, hiz, c], i) => {
            const y = 12 + i * 30;
            return `
              <rect x="14" y="${y}" width="312" height="25" rx="7" fill="${p.kart}" stroke="${p.kenar}" stroke-width="1"/>
              <rect x="14" y="${y}" width="6" height="25" rx="3" fill="${c}"/>
              <text x="30" y="${y + 16.5}" fill="${p.metin}" font-size="10.2" font-weight="800" font-family="sans-serif">${ad}</text>
              <rect x="222" y="${y + 3}" width="96" height="19" rx="9" fill="${c}"/>
              <text x="270" y="${y + 15.8}" fill="#FFFFFF" font-size="8.9" font-weight="900" text-anchor="middle" font-family="sans-serif">${hiz} km/s</text>
            `;
          })
          .join("")}
      `;
      break;
    }

    case "levha-sekilleri": {
      const gruplar = [
        { ad: "Tehlike Uyarı", alt: "Kırmızı Üçgen", x: 52, c: "#EF4444", sekil: `<polygon points="52,24 76,66 28,66" fill="#FFFFFF" stroke="#DC2626" stroke-width="4" stroke-linejoin="round"/><text x="52" y="59" fill="#0F172A" font-size="18" font-weight="900" text-anchor="middle">!</text>` },
        { ad: "Yasak / Kısıt", alt: "Kırmızı Daire", x: 132, c: "#DC2626", sekil: `<circle cx="132" cy="48" r="21" fill="#FFFFFF" stroke="#DC2626" stroke-width="4"/><line x1="118" y1="34" x2="146" y2="62" stroke="#DC2626" stroke-width="3.5"/>` },
        { ad: "Mecburiyet", alt: "Mavi Daire", x: 210, c: "#2563EB", sekil: `<circle cx="210" cy="48" r="21" fill="#2563EB"/><path d="M201 48 L219 48 M213 41 L220 48 L213 55" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>` },
        { ad: "Bilgi / Yön", alt: "Kare / Dikdört.", x: 288, c: "#0284C7", sekil: `<rect x="268" y="28" width="40" height="40" rx="6" fill="#0284C7"/><text x="288" y="55" fill="#FFFFFF" font-size="20" font-weight="900" text-anchor="middle">P</text>` },
      ];
      icerik = `
        <rect width="${W}" height="${H}" fill="${p.bg}"/>
        ${gruplar
          .map(
            (g) => `
          <rect x="${g.x - 36}" y="12" width="72" height="106" rx="10" fill="${p.kart}" stroke="${p.kenar}" stroke-width="1.2"/>
          ${g.sekil}
          <text x="${g.x}" y="90" fill="${p.metin}" font-size="8.8" font-weight="900" text-anchor="middle" font-family="sans-serif">${g.ad}</text>
          <text x="${g.x}" y="104" fill="${p.soluk}" font-size="8" font-weight="700" text-anchor="middle" font-family="sans-serif">${g.alt}</text>
        `
          )
          .join("")}
        <text x="170" y="142" fill="${p.soluk}" font-size="7.9" font-weight="800" text-anchor="middle" font-family="sans-serif">Sekizgen = DUR · Ters üçgen = YOL VER · Sarı karo = ANA YOL</text>
      `;
      break;
    }

    case "yol-cizgileri": {
      icerik = `
        <rect width="${W}" height="${H}" fill="#1E293B"/>
        <!-- 1. Kesik -->
        <rect x="14" y="12" width="312" height="32" rx="8" fill="#334155"/>
        <line x1="26" y1="28" x2="146" y2="28" stroke="#F8FAFC" stroke-width="3.5" stroke-dasharray="14 10"/>
        <text x="160" y="32" fill="#86EFAC" font-size="9.5" font-weight="800" font-family="sans-serif">Kesik: Güvenliyse sollama serbest</text>
        <!-- 2. Devamlı -->
        <rect x="14" y="50" width="312" height="32" rx="8" fill="#334155"/>
        <line x1="26" y1="66" x2="146" y2="66" stroke="#F8FAFC" stroke-width="3.5"/>
        <text x="160" y="70" fill="#FCA5A5" font-size="9.5" font-weight="800" font-family="sans-serif">Devamlı: Şerit değiştirme / sollama YASAK</text>
        <!-- 3. Çift devamlı -->
        <rect x="14" y="88" width="312" height="32" rx="8" fill="#334155"/>
        <line x1="26" y1="101" x2="146" y2="101" stroke="#FBBF24" stroke-width="3"/>
        <line x1="26" y1="107" x2="146" y2="107" stroke="#FBBF24" stroke-width="3"/>
        <text x="160" y="108" fill="#FDE68A" font-size="9.5" font-weight="800" font-family="sans-serif">Çift Devamlı: Bölünmüş yol sayılır!</text>
        <!-- 4. Kesik + Devamlı -->
        <rect x="14" y="126" width="312" height="30" rx="8" fill="#334155"/>
        <line x1="26" y1="138" x2="146" y2="138" stroke="#F8FAFC" stroke-width="2.5"/>
        <line x1="26" y1="144" x2="146" y2="144" stroke="#F8FAFC" stroke-width="2.5" stroke-dasharray="12 8"/>
        <text x="160" y="145" fill="#7DD0F0" font-size="9.3" font-weight="800" font-family="sans-serif">Kendi tarafındaki çizgiye uyulur</text>
      `;
      break;
    }

    case "yol-kesit": {
      icerik = `
        <rect width="${W}" height="${H}" fill="${p.bg}"/>
        <rect x="14" y="24" width="312" height="82" rx="10" fill="#334155"/>
        <rect x="18" y="30" width="44" height="70" rx="4" fill="#64748B"/>
        <rect x="66" y="30" width="94" height="70" fill="#1E293B"/>
        <rect x="164" y="30" width="12" height="70" fill="#16A34A"/>
        <rect x="180" y="30" width="94" height="70" fill="#1E293B"/>
        <rect x="278" y="30" width="44" height="70" rx="4" fill="#64748B"/>
        <line x1="113" y1="34" x2="113" y2="96" stroke="#F8FAFC" stroke-width="2" stroke-dasharray="10 8"/>
        <line x1="227" y1="34" x2="227" y2="96" stroke="#F8FAFC" stroke-width="2" stroke-dasharray="10 8"/>
        <text x="40" y="68" fill="#F8FAFC" font-size="8.5" font-weight="800" text-anchor="middle" font-family="sans-serif">Banket</text>
        <text x="113" y="68" fill="#7DD0F0" font-size="8.5" font-weight="800" text-anchor="middle" font-family="sans-serif">Taşıt Yolu (Gidiş)</text>
        <text x="170" y="68" fill="#FFFFFF" font-size="7.5" font-weight="900" text-anchor="middle" transform="rotate(-90 170 68)" font-family="sans-serif">REFÜJ</text>
        <text x="227" y="68" fill="#7DD0F0" font-size="8.5" font-weight="800" text-anchor="middle" font-family="sans-serif">Taşıt Yolu (Geliş)</text>
        <text x="300" y="68" fill="#F8FAFC" font-size="8.5" font-weight="800" text-anchor="middle" font-family="sans-serif">Banket</text>
        <text x="170" y="134" fill="${p.soluk}" font-size="8.0" font-weight="800" text-anchor="middle" font-family="sans-serif">Platform = Taşıt Yolu + Banket · Refüj yolu bölünmüş yol yapar</text>
      `;
      break;
    }

    case "park-yasak": {
      const kutular: Array<[string, string, string]> = [
        ["5 m", "Kavşak, geçit, yangın musluğu", "#EF4444"],
        ["15 m", "Otobüs / tramvay durakları", "#F59E0B"],
        ["5 dk", "Duraklama üst sınırı", "#3B82F6"],
        ["30 / 150 m", "Reflektör koyma mesafesi", "#10B981"],
      ];
      icerik = `
        <rect width="${W}" height="${H}" fill="${p.bg}"/>
        ${kutular
          .map(([d, a, c], i) => {
            const x = 14 + (i % 2) * 160;
            const y = 14 + Math.floor(i / 2) * 68;
            return `
              <rect x="${x}" y="${y}" width="152" height="58" rx="11" fill="${p.kart}" stroke="${c}" stroke-width="1.6"/>
              <text x="${x + 12}" y="${y + 26}" fill="${c}" font-size="16" font-weight="900" font-family="sans-serif">${d}</text>
              <text x="${x + 12}" y="${y + 44}" fill="${p.metin}" font-size="8.6" font-weight="700" font-family="sans-serif">${a}</text>
            `;
          })
          .join("")}
      `;
      break;
    }

    case "emniyet-kemeri": {
      icerik = `
        <rect width="${W}" height="${H}" fill="${p.bg}"/>
        ${[
          ["Emniyet Kemeri", "Ön ve arka tüm koltuklarda zorunlu. Ölüm riskini %45-50 azaltır.", "#10B981"],
          ["Hava Yastığı", "Yalnızca kemer takılıyken tam korur; kemersiz çarpma tehlikelidir.", "#3B82F6"],
          ["Çocuk Koltuğu", "135 cm ve 36 kg altı çocuklarda arka koltukta ISOFIX koltuk şarttır.", "#F59E0B"],
        ]
          .map(
            ([b, a, c], i) => `
          <rect x="14" y="${12 + i * 46}" width="312" height="39" rx="10" fill="${p.kart}" stroke="${c}" stroke-width="1.5"/>
          <circle cx="32" cy="${31.5 + i * 46}" r="9" fill="${c}"/>
          <path d="M28 ${31.5 + i * 46} L31 ${34.5 + i * 46} L36 ${28.5 + i * 46}" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/>
          <text x="48" y="${27 + i * 46}" fill="${p.metin}" font-size="10" font-weight="900" font-family="sans-serif">${b}</text>
          <text x="48" y="${41 + i * 46}" fill="${p.soluk}" font-size="8.2" font-weight="600" font-family="sans-serif">${a}</text>
        `
          )
          .join("")}
      `;
      break;
    }

    case "belge-kontrol": {
      icerik = `
        <rect width="${W}" height="${H}" fill="${p.bg}"/>
        ${[
          ["1. Ehliyet", "Sınıfına uygun & geçerli (B: 10 yıl, C/D: 5 yıl)", "#3B82F6"],
          ["2. Ruhsat", "Araç tescil belgesi araçta bulundurulur", "#8B5CF6"],
          ["3. Trafik Sigortası", "Zorunlu Mali Sorumluluk (3. şahıs zararları)", "#10B981"],
          ["4. Araç Muayenesi", "Otomobil ilk 3 yıl + her 2 yılda bir (Ticari: her yıl)", "#F59E0B"],
        ]
          .map(
            ([b, a, c], i) => `
          <rect x="14" y="${10 + i * 35}" width="312" height="29" rx="8" fill="${p.kart}" stroke="${p.kenar}" stroke-width="1"/>
          <rect x="14" y="${10 + i * 35}" width="6" height="29" rx="3" fill="${c}"/>
          <text x="28" y="${24 + i * 35}" fill="${p.metin}" font-size="9.5" font-weight="900" font-family="sans-serif">${b}</text>
          <text x="132" y="${24 + i * 35}" fill="${p.soluk}" font-size="8.4" font-weight="700" font-family="sans-serif">${a}</text>
        `
          )
          .join("")}
      `;
      break;
    }

    case "cips-sirasi": {
      icerik = `
        <rect width="${W}" height="${H}" fill="${p.bg}"/>
        ${[
          ["C", "1. Cankurtaran", "Ambulans ve organ/doku nakil araçları", "#EF4444"],
          ["İ", "2. İtfaiye", "Yangın ve kurtarma araçları", "#F97316"],
          ["P", "3. Polis / Zabıta", "Emniyet, Jandarma, trafik denetim", "#2563EB"],
          ["S", "4. Sivil Savunma", "AFAD ve acil afet araçları", "#0D9488"],
        ]
          .map(
            ([h, b, a, c], i) => `
          <rect x="14" y="${10 + i * 36}" width="312" height="30" rx="8" fill="${p.kart}" stroke="${c}" stroke-width="1.4"/>
          <rect x="18" y="${14 + i * 36}" width="22" height="22" rx="6" fill="${c}"/>
          <text x="29" y="${29 + i * 36}" fill="#FFFFFF" font-size="11" font-weight="900" text-anchor="middle" font-family="sans-serif">${h}</text>
          <text x="48" y="${24 + i * 36}" fill="${p.metin}" font-size="9.6" font-weight="900" font-family="sans-serif">${b}</text>
          <text x="150" y="${24 + i * 36}" fill="${p.soluk}" font-size="8.5" font-weight="700" font-family="sans-serif">${a}</text>
        `
          )
          .join("")}
      `;
      break;
    }

    case "abc-diyagram": {
      icerik = `
        <rect width="${W}" height="${H}" fill="${p.bg}"/>
        ${[
          ["A", "Hava Yolu", "Baş geri - çene yukarı", "#EF4444", 16],
          ["B", "Solunum", "Bak-Dinle-Hisset 10 sn", "#3B82F6", 122],
          ["C", "Dolaşım", "Kalp / 30:2 TYD", "#10B981", 228],
        ]
          .map(
            ([h, b, a, c, x]) => `
          <rect x="${x}" y="14" width="96" height="126" rx="12" fill="${p.kart}" stroke="${c}" stroke-width="1.8"/>
          <circle cx="${(x as number) + 48}" cy="48" r="20" fill="${c}"/>
          <text x="${(x as number) + 48}" y="55" fill="#FFFFFF" font-size="20" font-weight="900" text-anchor="middle" font-family="sans-serif">${h}</text>
          <text x="${(x as number) + 48}" y="90" fill="${p.metin}" font-size="10.5" font-weight="900" text-anchor="middle" font-family="sans-serif">${b}</text>
          <text x="${(x as number) + 48}" y="110" fill="${p.soluk}" font-size="8" font-weight="700" text-anchor="middle" font-family="sans-serif">${a}</text>
        `
          )
          .join("")}
      `;
      break;
    }

    case "ilk-yardim-oncelik": {
      icerik = `
        <rect width="${W}" height="${H}" fill="${p.bg}"/>
        ${[
          ["K · KORUMA", "Kendi güvenliğin → Kontağı kapat, el frenini çek, reflektör koy", "#EF4444"],
          ["B · BİLDİRME", "112'yi ara: kesin adres, yaralı sayısı ve durumu net bildir", "#F59E0B"],
          ["K · KURTARMA", "Sakin kal, ABC'yi değerlendir, ilaçsız temel ilk yardım uygula", "#10B981"],
        ]
          .map(
            ([b, a, c], i) => `
          <rect x="14" y="${12 + i * 48}" width="312" height="40" rx="10" fill="${p.kart}" stroke="${c}" stroke-width="1.6"/>
          <text x="26" y="${28 + i * 48}" fill="${c}" font-size="10.2" font-weight="900" font-family="sans-serif">${b}</text>
          <text x="26" y="${43 + i * 48}" fill="${p.metin}" font-size="8.4" font-weight="700" font-family="sans-serif">${a}</text>
        `
          )
          .join("")}
      `;
      break;
    }

    case "yasam-zinciri": {
      icerik = `
        <rect width="${W}" height="${H}" fill="${p.bg}"/>
        ${[
          ["1", "112 Çağır", "İlk yardımcı", "#EF4444", 46],
          ["2", "Temel TYD", "İlk yardımcı", "#F97316", 128],
          ["3", "Ambulans", "Sağlık ekibi", "#3B82F6", 210],
          ["4", "Hastane", "Acil servis", "#10B981", 292],
        ]
          .map(
            ([n, b, a, c, x], i) => `
          ${i < 3 ? `<line x1="${(x as number) + 24}" y1="54" x2="${(x as number) + 58}" y2="54" stroke="${p.kenar}" stroke-width="3"/>` : ""}
          <circle cx="${x}" cy="54" r="24" fill="${c}"/>
          <text x="${x}" y="52" fill="#FFFFFF" font-size="11" font-weight="900" text-anchor="middle" font-family="sans-serif">${n}</text>
          <text x="${x}" y="65" fill="#FFFFFF" font-size="7.8" font-weight="800" text-anchor="middle" font-family="sans-serif">${b}</text>
          <text x="${x}" y="96" fill="${p.soluk}" font-size="8.2" font-weight="800" text-anchor="middle" font-family="sans-serif">${a}</text>
        `
          )
          .join("")}
        <rect x="16" y="114" width="308" height="26" rx="8" fill="${p.kartAlt}"/>
        <text x="170" y="130.5" fill="${p.metin}" font-size="7.9" font-weight="800" text-anchor="middle" font-family="sans-serif">İlk 2 halka İLK YARDIMCININ, son 2 halka PROFESYONEL EKİBİN</text>
      `;
      break;
    }

    case "kanama-turleri": {
      icerik = `
        <rect width="${W}" height="${H}" fill="${p.bg}"/>
        ${[
          ["Atardamar (En Tehlikeli)", "Açık kırmızı · Kalp atımıyla fışkırarak akar", "#EF4444"],
          ["Toplardamar", "Koyu kırmızı · Taşma / sızma şeklinde sürekli akar", "#7C3AED"],
          ["Kılcal Damar", "Küçük kabarcık / nokta şeklinde yavaş sızar", "#F59E0B"],
        ]
          .map(
            ([b, a, c], i) => `
          <rect x="14" y="${12 + i * 47}" width="312" height="40" rx="10" fill="${p.kart}" stroke="${c}" stroke-width="1.6"/>
          <circle cx="32" cy="${32 + i * 47}" r="9" fill="${c}"/>
          <text x="48" y="${28 + i * 47}" fill="${p.metin}" font-size="10" font-weight="900" font-family="sans-serif">${b}</text>
          <text x="48" y="${43 + i * 47}" fill="${p.soluk}" font-size="8.6" font-weight="700" font-family="sans-serif">${a}</text>
        `
          )
          .join("")}
      `;
      break;
    }

    case "kirik-turleri": {
      icerik = `
        <rect width="${W}" height="${H}" fill="${p.bg}"/>
        ${[
          ["KIRIK", "Kemik bütünlüğünün bozulması · Atelle sabitle", "#EF4444", 14],
          ["ÇIKIK", "Eklem yüzeyinin kalıcı ayrılması · Oturtma!", "#F59E0B", 122],
          ["BURKULMA", "Eklem bağının anlık zorlanması · Soğuk + bandaj", "#3B82F6", 230],
        ]
          .map(
            ([b, a, c, x]) => `
          <rect x="${x}" y="14" width="96" height="128" rx="12" fill="${p.kart}" stroke="${c}" stroke-width="1.8"/>
          <rect x="${(x as number) + 12}" y="26" width="72" height="24" rx="8" fill="${c}"/>
          <text x="${(x as number) + 48}" y="42" fill="#FFFFFF" font-size="9.5" font-weight="900" text-anchor="middle" font-family="sans-serif">${b}</text>
          <text x="${(x as number) + 48}" y="76" fill="${p.metin}" font-size="8.2" font-weight="700" text-anchor="middle" font-family="sans-serif">${(a as string).split(" · ")[0]}</text>
          <text x="${(x as number) + 48}" y="114" fill="${c}" font-size="8.2" font-weight="900" text-anchor="middle" font-family="sans-serif">${(a as string).split(" · ")[1]}</text>
        `
          )
          .join("")}
      `;
      break;
    }

    case "gosterge-renkler": {
      icerik = `
        <rect width="${W}" height="${H}" fill="${p.bg}"/>
        ${[
          ["KIRMIZI", "ACİL · DURDUR!", "Yağ, Hararet, Şarj, Fren", "#EF4444", 14],
          ["SARI", "UYARI · SERVİS", "Motor, ABS, TPMS, Yakıt", "#F59E0B", 122],
          ["YEŞİL / MAVİ", "BİLGİ · AKTİF", "Sinyal, Kısa/Uzun Far", "#22C55E", 230],
        ]
          .map(
            ([b, a, d, c, x]) => `
          <rect x="${x}" y="14" width="96" height="126" rx="12" fill="${p.kart}" stroke="${c}" stroke-width="1.8"/>
          <circle cx="${(x as number) + 48}" cy="46" r="18" fill="${c}"/>
          <text x="${(x as number) + 48}" y="82" fill="${p.metin}" font-size="9.8" font-weight="900" text-anchor="middle" font-family="sans-serif">${b}</text>
          <text x="${(x as number) + 48}" y="98" fill="${c}" font-size="8.2" font-weight="900" text-anchor="middle" font-family="sans-serif">${a}</text>
          <text x="${(x as number) + 48}" y="118" fill="${p.soluk}" font-size="7.6" font-weight="700" text-anchor="middle" font-family="sans-serif">${d}</text>
        `
          )
          .join("")}
      `;
      break;
    }

    case "lastik-basinc": {
      icerik = `
        <rect width="${W}" height="${H}" fill="${p.bg}"/>
        ${[
          ["DÜŞÜK BASINÇ", "Kenarlardan aşınır · Yakıt artar", "#EF4444", 14],
          ["DOĞRU BASINÇ", "Dengeli tutuş · Soğukken ölç", "#10B981", 122],
          ["YÜKSEK BASINÇ", "Ortadan aşınır · Fren uzar", "#F59E0B", 230],
        ]
          .map(
            ([b, a, c, x], i) => `
          <rect x="${x}" y="14" width="96" height="114" rx="11" fill="${p.kart}" stroke="${c}" stroke-width="1.6"/>
          <!-- Lastik kesit -->
          <rect x="${(x as number) + 22}" y="28" width="52" height="22" rx="6" fill="#334155"/>
          ${i === 0 ? `<rect x="${(x as number) + 22}" y="44" width="12" height="6" fill="#EF4444"/><rect x="${(x as number) + 62}" y="44" width="12" height="6" fill="#EF4444"/>` : ""}
          ${i === 1 ? `<rect x="${(x as number) + 24}" y="44" width="48" height="6" fill="#10B981"/>` : ""}
          ${i === 2 ? `<rect x="${(x as number) + 38}" y="44" width="20" height="6" fill="#F59E0B"/>` : ""}
          <text x="${(x as number) + 48}" y="74" fill="${c}" font-size="8.6" font-weight="900" text-anchor="middle" font-family="sans-serif">${b}</text>
          <text x="${(x as number) + 48}" y="92" fill="${p.metin}" font-size="7.8" font-weight="700" text-anchor="middle" font-family="sans-serif">${(a as string).split(" · ")[0]}</text>
          <text x="${(x as number) + 48}" y="106" fill="${p.soluk}" font-size="7.8" font-weight="700" text-anchor="middle" font-family="sans-serif">${(a as string).split(" · ")[1]}</text>
        `
          )
          .join("")}
        <text x="170" y="148" fill="${p.soluk}" font-size="9" font-weight="800" text-anchor="middle" font-family="sans-serif">Yasal asgari diş derinliği: 1.6 mm · Kış lastiği +7°C altında</text>
      `;
      break;
    }

    case "egzoz-renkler": {
      icerik = `
        <rect width="${W}" height="${H}" fill="${p.bg}"/>
        ${[
          ["SİYAH DUMAN", "Yakıt karışımı zengin · Hava filtresi tıkalı / enjektör", "#334155"],
          ["MAVİ DUMAN", "Motor YAĞ YAKIYOR (segman / supap lastiği aşınmış)", "#2563EB"],
          ["BEYAZ DUMAN", "Soğutma suyu yanma odasına kaçıyor (silindir kapak contası)", "#64748B"],
        ]
          .map(
            ([b, a, c], i) => `
          <rect x="14" y="${12 + i * 47}" width="312" height="39" rx="10" fill="${p.kart}" stroke="${c}" stroke-width="1.6"/>
          <circle cx="32" cy="${31.5 + i * 47}" r="9" fill="${i === 2 ? "#E2E8F0" : c}" stroke="${c}" stroke-width="1.5"/>
          <text x="48" y="${27 + i * 47}" fill="${p.metin}" font-size="9.8" font-weight="900" font-family="sans-serif">${b}</text>
          <text x="48" y="${41 + i * 47}" fill="${p.soluk}" font-size="8.2" font-weight="700" font-family="sans-serif">${a}</text>
        `
          )
          .join("")}
      `;
      break;
    }

    case "trafik-degerler": {
      icerik = `
        <rect width="${W}" height="${H}" fill="${p.bg}"/>
        ${[
          ["Birey · Yaşam Hakkı", "Kural ihlali can güvenliğini etkiler", "#EF4444", 14, 14],
          ["Toplum · Kamu Hakkı", "Emniyet şeridi ve engelli yerini koru", "#3B82F6", 174, 14],
          ["Empati · Feragat", "Kaza önlemek için hakkından vazgeç", "#10B981", 14, 84],
          ["İç Denetim", "Polis yokken de kurala uymak esastır", "#8B5CF6", 174, 84],
        ]
          .map(
            ([b, a, c, x, y]) => `
          <rect x="${x}" y="${y}" width="152" height="60" rx="11" fill="${p.kart}" stroke="${c}" stroke-width="1.6"/>
          <text x="${(x as number) + 10}" y="${(y as number) + 24}" fill="${c}" font-size="9.5" font-weight="900" font-family="sans-serif">${b}</text>
          <text x="${(x as number) + 10}" y="${(y as number) + 42}" fill="${p.soluk}" font-size="7.5" font-weight="700" font-family="sans-serif">${a}</text>
        `
          )
          .join("")}
      `;
      break;
    }

    case "ofke-kontrol": {
      icerik = `
        <rect width="${W}" height="${H}" fill="${p.bg}"/>
        ${[
          ["1. Derin Nefes Al", "İlk 6 saniyede tepki vermemek öfkeyi frenler", "#10B981"],
          ["2. Karşılık Verme", "Korna, selektör ve göz temasıyla tartışmayı büyütme", "#3B82F6"],
          ["3. 'Ben Dili' Kullan", "Suçlayıcı 'Sen' yerine sakin 'Ben' ifadesini seç", "#8B5CF6"],
          ["4. Güvenli Kenara Çek", "Gerginsen mola ver, sakinleşmeden yola devam etme", "#F59E0B"],
        ]
          .map(
            ([b, a, c], i) => `
          <rect x="14" y="${10 + i * 35}" width="312" height="29" rx="8" fill="${p.kart}" stroke="${p.kenar}" stroke-width="1"/>
          <rect x="14" y="${10 + i * 35}" width="6" height="29" rx="3" fill="${c}"/>
          <text x="28" y="${24 + i * 35}" fill="${p.metin}" font-size="9.4" font-weight="900" font-family="sans-serif">${b}</text>
          <text x="148" y="${24 + i * 35}" fill="${p.soluk}" font-size="8.2" font-weight="700" font-family="sans-serif">${a}</text>
        `
          )
          .join("")}
      `;
      break;
    }

    case "alkol-etki":
    default: {
      icerik = `
        <rect width="${W}" height="${H}" fill="${p.bg}"/>
        ${[
          ["Refleks · Fren", "Tepki süresi belirgin uzar, görüş alanı daralır (tünel görüşü)", "#EF4444"],
          ["1. Kez Yakalanma", "6 ay ehliyete el koyma (Reddetme: 2 yıl el koyma!)", "#F97316"],
          ["2. / 3. Kez (5 Yılda)", "2. kez 2 yıl · 3. kez 5 yıl el koyma + psikoteknik", "#DC2626"],
          ["Yasal Sınırlar", "Hususi: 0.50 promil · Ticari ve Aday Sürücü: 0.20 promil", "#3B82F6"],
        ]
          .map(
            ([b, a, c], i) => `
          <rect x="14" y="${10 + i * 36}" width="312" height="30" rx="8" fill="${p.kart}" stroke="${c}" stroke-width="1.3"/>
          <text x="24" y="${24 + i * 36}" fill="${c}" font-size="9.2" font-weight="900" font-family="sans-serif">${b}</text>
          <text x="136" y="${24 + i * 36}" fill="${p.metin}" font-size="8.2" font-weight="700" font-family="sans-serif">${a}</text>
        `
          )
          .join("")}
      `;
      break;
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${icerik}</svg>`;
}
