/**
 * Konu Anlatımları — Çizgi Film Eğitmen Kadrosu ve 32 Benzersiz Kapak Sahnesi Motoru.
 * Saf TypeScript (sıfır runtime import): hem React Native (SvgXml) hem Node (test/sharp) çalıştırır.
 */

export type EgitmenId = "kemal" | "elif" | "ali" | "deniz";

export interface EgitmenProfili {
  id: EgitmenId;
  ad: string;
  /** "-den" ekli ad: ek ünlü ve sertlik uyumu isimden isime değişir */
  adEkli: string;
  unvan: string;
  dersId: "trafik" | "ilkyardim" | "motor" | "adab";
  renk: string;
  acikRenk: string;
  koyuRenk: string;
}

export const EGITMENLER: Record<EgitmenId, EgitmenProfili> = {
  kemal: {
    id: "kemal",
    ad: "Usta Kemal",
    adEkli: "Usta Kemal'den",
    unvan: "Trafik Eğitmeni",
    dersId: "trafik",
    renk: "#3B82F6",
    acikRenk: "#DBEAFE",
    koyuRenk: "#1E3A8A",
  },
  elif: {
    id: "elif",
    ad: "Dr. Elif",
    adEkli: "Dr. Elif'ten",
    unvan: "İlk Yardım Uzmanı",
    dersId: "ilkyardim",
    renk: "#EF4444",
    acikRenk: "#FEE2E2",
    koyuRenk: "#991B1B",
  },
  ali: {
    id: "ali",
    ad: "Usta Ali",
    adEkli: "Usta Ali'den",
    unvan: "Araç Tekniği Ustası",
    dersId: "motor",
    renk: "#D97706",
    acikRenk: "#FEF3C7",
    koyuRenk: "#92400E",
  },
  deniz: {
    id: "deniz",
    ad: "Deniz",
    adEkli: "Deniz'den",
    unvan: "Trafik Adabı Rehberi",
    dersId: "adab",
    renk: "#10B981",
    acikRenk: "#D1FAE5",
    koyuRenk: "#065F46",
  },
};

export function dersEgitmeni(dersId: "trafik" | "ilkyardim" | "motor" | "adab"): EgitmenProfili {
  if (dersId === "ilkyardim") return EGITMENLER.elif;
  if (dersId === "motor") return EGITMENLER.ali;
  if (dersId === "adab") return EGITMENLER.deniz;
  return EGITMENLER.kemal;
}

export const KAPAK_GENISLIK = 360;
export const KAPAK_YUKSEKLIK = 186;

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function r1(n: number): number {
  return Math.round(n * 10) / 10;
}

function clamp01(t: number): number {
  if (!Number.isFinite(t)) return 0;
  return ((t % 1) + 1) % 1;
}

function sin01(t: number, frekans = 1): number {
  return Math.sin(clamp01(t) * Math.PI * 2 * frekans);
}

/** Karakterin çizgi film baş + omuz + jest çizimi (x, y: ayak/alt merkez hizası, scale = 1 → ~92px boy) */
function karakterCiz(
  id: EgitmenId,
  cx: number,
  by: number,
  t: number,
  olcek = 1,
  jest: "isaret" | "selam" | "ciddi" | "sakin" = "isaret"
): string {
  const nefes = r1(sin01(t, 1) * 1.6);
  const elSalla = r1(sin01(t, 2) * (jest === "selam" ? 7 : 3.5));
  const y = r1(by + nefes);

  // Ortak ten & göz tonları
  const ten = id === "ali" ? "#F0B98E" : "#F8CAA4";
  const tenGolge = id === "ali" ? "#DA9E72" : "#E5B088";

  // Gövde / üniforma
  let govde = "";
  let basDetay = "";
  let aksesuar = "";

  if (id === "kemal") {
    // Usta Kemal: lacivert sürücü kursu yeleği + beyaz gömlek + kravat + şapka + bıyık
    govde = `
      <path d="M-24 0 L-20 -34 Q0 -40 20 -34 L24 0 Z" fill="#1E3A8A"/>
      <path d="M-9 -35 L0 -14 L9 -35 Z" fill="#F8FAFC"/>
      <path d="M-2.5 -32 L2.5 -32 L3.5 -15 L0 -11 L-3.5 -15 Z" fill="#EF4444"/>
      <rect x="-19" y="-22" width="10" height="4" rx="2" fill="#FBBF24"/>
      <circle cx="13" cy="-21" r="4" fill="#60A5FA" stroke="#DBEAFE" stroke-width="1.2"/>
    `;
    basDetay = `
      <path d="M-19 -59 Q0 -75 19 -59 L17 -54 L-17 -54 Z" fill="#1E40AF"/>
      <path d="M-21 -56 Q0 -62 23 -53 L18 -51 Q0 -57 -20 -53 Z" fill="#0F172A"/>
      <rect x="-5" y="-65" width="10" height="5" rx="2" fill="#FBBF24"/>
      <path d="M-8 -42 Q0 -45 8 -42 Q4 -39 0 -40 Q-4 -39 -8 -42 Z" fill="#475569"/>
      <path d="M-6 -38 Q0 -34 6 -38" fill="none" stroke="#9A3412" stroke-width="1.6" stroke-linecap="round"/>
    `;
    aksesuar = `
      <g transform="translate(21,-24) rotate(${r1(-14 + elSalla)})">
        <rect x="-3" y="-14" width="6" height="18" rx="3" fill="${ten}"/>
        <circle cx="0" cy="-16" r="4.5" fill="${ten}"/>
        <rect x="3" y="-22" width="2.8" height="22" rx="1.4" fill="#FBBF24"/>
      </g>
    `;
  } else if (id === "elif") {
    // Dr. Elif: beyaz-kırmızı acil ilk yardım üniforması + stetoskop + at kuyruğu
    govde = `
      <path d="M-23 0 L-19 -34 Q0 -40 19 -34 L23 0 Z" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1"/>
      <path d="M-19 -34 L-12 -36 L-8 -18 L-21 -18 Z" fill="#EF4444" opacity="0.16"/>
      <rect x="6" y="-25" width="11" height="11" rx="2.5" fill="#EF4444"/>
      <rect x="10.2" y="-23" width="2.6" height="7" rx="0.8" fill="#FFFFFF"/>
      <rect x="8" y="-20.8" width="7" height="2.6" rx="0.8" fill="#FFFFFF"/>
      <path d="M-11 -34 Q-12 -18 0 -17 Q12 -18 11 -34" fill="none" stroke="#334155" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="0" cy="-16" r="3.4" fill="#64748B" stroke="#E2E8F0" stroke-width="1"/>
    `;
    basDetay = `
      <path d="M-19 -54 Q-20 -72 0 -72 Q20 -72 19 -54 Q14 -63 0 -62 Q-14 -63 -19 -54 Z" fill="#451A03"/>
      <path d="M16 -62 Q27 -60 25 -44 Q20 -46 17 -53 Z" fill="#451A03"/>
      <circle cx="17" cy="-60" r="3" fill="#EF4444"/>
      <path d="M-5 -39 Q0 -35 5 -39" fill="none" stroke="#B91C1C" stroke-width="1.8" stroke-linecap="round"/>
    `;
    aksesuar = `
      <g transform="translate(20,-22) rotate(${r1(-10 + elSalla)})">
        <rect x="-3" y="-12" width="6" height="16" rx="3" fill="${ten}"/>
        <circle cx="0" cy="-14" r="4.2" fill="${ten}"/>
      </g>
    `;
  } else if (id === "ali") {
    // Usta Ali: amber/turuncu iş tulumu + koyu tişört + baret/kep + İngiliz anahtarı
    govde = `
      <path d="M-24 0 L-20 -34 Q0 -40 20 -34 L24 0 Z" fill="#1E293B"/>
      <path d="M-17 0 L-15 -26 L15 -26 L17 0 Z" fill="#D97706"/>
      <rect x="-14" y="-34" width="5" height="11" rx="2" fill="#B45309"/>
      <rect x="9" y="-34" width="5" height="11" rx="2" fill="#B45309"/>
      <circle cx="-11.5" cy="-24" r="2" fill="#FDE68A"/>
      <circle cx="11.5" cy="-24" r="2" fill="#FDE68A"/>
      <rect x="-7" y="-17" width="14" height="8" rx="2" fill="#92400E"/>
    `;
    basDetay = `
      <path d="M-19 -57 Q0 -73 19 -57 L18 -53 L-18 -53 Z" fill="#F59E0B"/>
      <path d="M-21 -55 L22 -55 L20 -51 L-20 -51 Z" fill="#B45309"/>
      <rect x="-6" y="-65" width="12" height="5" rx="2" fill="#FEF3C7"/>
      <path d="M-6 -39 Q0 -35 6 -39" fill="none" stroke="#78350F" stroke-width="1.8" stroke-linecap="round"/>
    `;
    aksesuar = `
      <g transform="translate(22,-22) rotate(${r1(-18 + elSalla)})">
        <rect x="-3" y="-13" width="6" height="16" rx="3" fill="${ten}"/>
        <rect x="-1.5" y="-26" width="4" height="16" rx="1.5" fill="#94A3B8"/>
        <circle cx="0.5" cy="-27" r="5" fill="#CBD5E1"/>
        <rect x="-1.5" y="-32" width="4" height="5" fill="#1E293B"/>
      </g>
    `;
  } else {
    // Deniz: zümrüt yeşil ceket + beyaz tişört + modern saç + sakin gülümseme
    govde = `
      <path d="M-23 0 L-19 -34 Q0 -40 19 -34 L23 0 Z" fill="#059669"/>
      <path d="M-7 -35 L0 -12 L7 -35 Z" fill="#ECFDF5"/>
      <path d="M-19 -14 L19 -14" stroke="#34D399" stroke-width="2" opacity="0.45"/>
      <circle cx="-12" cy="-23" r="3.5" fill="#A7F3D0"/>
    `;
    basDetay = `
      <path d="M-18 -55 Q-18 -72 2 -71 Q20 -70 19 -53 Q11 -63 -2 -61 Q-13 -60 -18 -55 Z" fill="#1E293B"/>
      <path d="M-6 -39 Q0 -34 6 -39" fill="none" stroke="#065F46" stroke-width="1.8" stroke-linecap="round"/>
    `;
    aksesuar = `
      <g transform="translate(20,-22) rotate(${r1(-12 + elSalla)})">
        <rect x="-3" y="-12" width="6" height="16" rx="3" fill="${ten}"/>
        <circle cx="0" cy="-14" r="4.2" fill="${ten}"/>
      </g>
    `;
  }

  // Kaş ifadesi
  const kasSol = jest === "ciddi" ? "M-10 -53 L-3 -51" : "M-10 -53 Q-6.5 -55 -3 -53";
  const kasSag = jest === "ciddi" ? "M3 -51 L10 -53" : "M3 -53 Q6.5 -55 10 -53";

  return `
    <g transform="translate(${r1(cx)},${y}) scale(${olcek})">
      <ellipse cx="0" cy="2" rx="22" ry="4" fill="#000000" opacity="0.22"/>
      ${govde}
      <!-- Boyun ve kafa -->
      <rect x="-5" y="-42" width="10" height="10" rx="4" fill="${tenGolge}"/>
      <circle cx="-16" cy="-48" r="4" fill="${ten}"/>
      <circle cx="16" cy="-48" r="4" fill="${ten}"/>
      <ellipse cx="0" cy="-49" rx="16.5" ry="17.5" fill="${ten}"/>
      <!-- Gözler -->
      <circle cx="-6" cy="-48" r="2.6" fill="#0F172A"/>
      <circle cx="6" cy="-48" r="2.6" fill="#0F172A"/>
      <circle cx="-5.2" cy="-49" r="0.9" fill="#FFFFFF"/>
      <circle cx="6.8" cy="-49" r="0.9" fill="#FFFFFF"/>
      <!-- Yanak allığı -->
      <ellipse cx="-10" cy="-44" rx="2.6" ry="1.4" fill="#F43F5E" opacity="0.22"/>
      <ellipse cx="10" cy="-44" rx="2.6" ry="1.4" fill="#F43F5E" opacity="0.22"/>
      <!-- Kaşlar -->
      <path d="${kasSol}" fill="none" stroke="#1E293B" stroke-width="1.6" stroke-linecap="round"/>
      <path d="${kasSag}" fill="none" stroke="#1E293B" stroke-width="1.6" stroke-linecap="round"/>
      ${basDetay}
      ${aksesuar}
    </g>
  `;
}

/** Eğitmen Notu kartları için sade ve keskin yuvarlak avatar SVG */
export function karakterAvatarSvg(id: EgitmenId, boyut = 44): string {
  const e = EGITMENLER[id];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${boyut}" height="${boyut}" viewBox="0 0 64 64">
    <defs>
      <clipPath id="avClip"><circle cx="32" cy="32" r="30"/></clipPath>
    </defs>
    <circle cx="32" cy="32" r="30" fill="${e.acikRenk}"/>
    <g clip-path="url(#avClip)">
      <circle cx="32" cy="32" r="30" fill="${e.renk}" opacity="0.16"/>
      ${karakterCiz(id, 32, 74, 0, 0.88, "sakin")}
    </g>
    <circle cx="32" cy="32" r="29" fill="none" stroke="${e.renk}" stroke-width="2"/>
  </svg>`;
}

/** Konuşma balonu (sağ üstte veya sol üstte, okunaklı, 2 satıra kadar) */
function konusmaBalonu(x: number, y: number, w: number, satir1: string, satir2: string | undefined, vurgu: string, kuyrukYon: "sol" | "sag" = "sol"): string {
  const h = satir2 ? 40 : 28;
  const kx = kuyrukYon === "sol" ? x + 16 : x + w - 16;
  const ky = y + h;
  const kuyruk = kuyrukYon === "sol"
    ? `M${kx - 4} ${ky - 1} L${kx - 12} ${ky + 9} L${kx + 7} ${ky - 1} Z`
    : `M${kx + 4} ${ky - 1} L${kx + 12} ${ky + 9} L${kx - 7} ${ky - 1} Z`;

  return `
    <g>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="11" fill="#FFFFFF" fill-opacity="0.96" stroke="${vurgu}" stroke-width="1.6"/>
      <path d="${kuyruk}" fill="#FFFFFF" fill-opacity="0.96"/>
      <path d="${kuyruk}" fill="none" stroke="${vurgu}" stroke-width="1.4" stroke-linejoin="round"/>
      <rect x="${x + 1}" y="${y + h - 4}" width="${w - 2}" height="3" fill="#FFFFFF" fill-opacity="0.96"/>
      <text x="${x + 10}" y="${y + (satir2 ? 16 : 18)}" fill="#0F172A" font-size="8.9" font-weight="800" font-family="sans-serif">${esc(satir1)}</text>
      ${satir2 ? `<text x="${x + 10}" y="${y + 30}" fill="#475569" font-size="8.3" font-weight="700" font-family="sans-serif">${esc(satir2)}</text>` : ""}
    </g>
  `;
}

/** Yan görünüm mini çizgi film araba */
function yanAraba(x: number, y: number, renk: string, olcek = 1, ters = false, farAcik = false): string {
  const sx = ters ? -olcek : olcek;
  return `
    <g transform="translate(${r1(x)},${r1(y)}) scale(${sx},${olcek})">
      ${farAcik ? `<polygon points="34,-12 105,-28 105,6 34,-4" fill="#FEF08A" opacity="0.32"/>` : ""}
      <ellipse cx="0" cy="2" rx="34" ry="4" fill="#000000" opacity="0.28"/>
      <path d="M-34 -4 L-32 -16 L-17 -19 L-9 -31 L14 -31 L24 -18 L35 -15 L36 -4 Z" fill="${renk}"/>
      <path d="M-13 -19 L-7 -28 L12 -28 L20 -18 Z" fill="#BAE6FD" opacity="0.92"/>
      <line x1="2" y1="-28" x2="2" y2="-18" stroke="${renk}" stroke-width="2.2"/>
      <rect x="31" y="-13" width="5" height="4" rx="1.5" fill="#FEF08A"/>
      <rect x="-35" y="-13" width="4" height="5" rx="1.5" fill="#EF4444"/>
      <circle cx="-19" cy="-3" r="8" fill="#1E293B"/>
      <circle cx="-19" cy="-3" r="4" fill="#CBD5E1"/>
      <circle cx="19" cy="-3" r="8" fill="#1E293B"/>
      <circle cx="19" cy="-3" r="4" fill="#CBD5E1"/>
    </g>
  `;
}

/** Yan görünüm ambulans */
function yanAmbulans(x: number, y: number, t: number, olcek = 1): string {
  const cakar = Math.floor(clamp01(t) * 6) % 2 === 0;
  return `
    <g transform="translate(${r1(x)},${r1(y)}) scale(${olcek})">
      <ellipse cx="0" cy="2" rx="40" ry="4" fill="#000000" opacity="0.26"/>
      <rect x="-38" y="-34" width="58" height="30" rx="5" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1"/>
      <path d="M20 -30 L34 -26 L40 -15 L40 -4 L20 -4 Z" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1"/>
      <path d="M22 -27 L32 -24 L36 -16 L22 -16 Z" fill="#93C5FD"/>
      <rect x="-38" y="-14" width="78" height="4.5" fill="#EF4444"/>
      <rect x="-15" y="-29" width="4.5" height="13" rx="1" fill="#EF4444"/>
      <rect x="-19.2" y="-24.8" width="13" height="4.5" rx="1" fill="#EF4444"/>
      <!-- Tepe lambası -->
      <rect x="6" y="-39" width="14" height="5" rx="2" fill="${cakar ? "#3B82F6" : "#EF4444"}"/>
      <circle cx="13" cy="-37" r="${cakar ? 13 : 9}" fill="${cakar ? "#60A5FA" : "#F87171"}" opacity="0.32"/>
      <circle cx="-22" cy="-3" r="8.5" fill="#1E293B"/>
      <circle cx="-22" cy="-3" r="4" fill="#CBD5E1"/>
      <circle cx="24" cy="-3" r="8.5" fill="#1E293B"/>
      <circle cx="24" cy="-3" r="4" fill="#CBD5E1"/>
    </g>
  `;
}

/** Konuya özel kapak metadata (rozet & eğitmen) */
export interface KonuKapakMeta {
  konuId: string;
  egitmen: EgitmenId;
  balon1: string;
  balon2: string;
  etiket: string;
}

export const KONU_KAPAK_META: Record<string, KonuKapakMeta> = {
  // TRAFİK (12)
  "trafik-kavramlar": { konuId: "trafik-kavramlar", egitmen: "kemal", balon1: "Önce yolun dilini", balon2: "öğrenelim: banket, şerit!", etiket: "TEMEL KTK" },
  "trafik-isaretleri": { konuId: "trafik-isaretleri", egitmen: "kemal", balon1: "Şekle bak, anlamı bil!", balon2: "Polis her şeyden üstün.", etiket: "LEVHA · POLİS" },
  "yer-isaretlemeleri": { konuId: "yer-isaretlemeleri", egitmen: "kemal", balon1: "Devamlı çizgi duvar,", balon2: "kesik çizgi geçit gibidir!", etiket: "YOL ÇİZGİLERİ" },
  "isikli-isaretler": { konuId: "isikli-isaretler", egitmen: "kemal", balon1: "Fasılalı kırmızı = DUR,", balon2: "fasılalı sarı = YOL VER!", etiket: "TRAFİK IŞIĞI" },
  "gecis-ustunlugu": { konuId: "gecis-ustunlugu", egitmen: "kemal", balon1: "CİPS sırasını unutma,", balon2: "fermuar koridoru aç!", etiket: "GEÇİŞ HAKKI" },
  "hiz-kurallari": { konuId: "hiz-kurallari", egitmen: "kemal", balon1: "Hızın yarısı metre,", balon2: "okul önünde levhaya uy!", etiket: "HIZ · TAKİP" },
  sollama: { konuId: "sollama", egitmen: "kemal", balon1: "Ayna, sinyal, kontrol!", balon2: "Viraj ve tepede geçme.", etiket: "GÜVENLİ GEÇİŞ" },
  "duraklama-park": { konuId: "duraklama-park", egitmen: "kemal", balon1: "5 dakika duraklama,", balon2: "yokuşta tekeri çevir!", etiket: "PARK · DURMA" },
  "yaya-gecit": { konuId: "yaya-gecit", egitmen: "kemal", balon1: "Yaya her zaman öncelikli!", balon2: "Hemzemin geçitte durma.", etiket: "YAYA · GEÇİT" },
  "aydinlatma-sinyal": { konuId: "aydinlatma-sinyal", egitmen: "kemal", balon1: "Karşıdan araç gelince", balon2: "hemen kısa fara geç!", etiket: "FAR · SİNYAL" },
  "cevre-guvenlik": { konuId: "cevre-guvenlik", egitmen: "kemal", balon1: "Kemer ön-arka zorunlu,", balon2: "sakin sürüş yakıt korur!", etiket: "ÇEVRE · KEMER" },
  "belgeler-cezalar": { konuId: "belgeler-cezalar", egitmen: "kemal", balon1: "100 ceza puanı ve", balon2: "aday sürücü 75 puan!", etiket: "BELGE · CEZA" },

  // İLK YARDIM (7)
  "iy-temel-kavramlar": { konuId: "iy-temel-kavramlar", egitmen: "elif", balon1: "İlaçsız, sakin ve doğru", balon2: "ilk müdahale hayat kurtarır!", etiket: "KBK · ZİNCİR" },
  "iy-olay-yeri": { konuId: "iy-olay-yeri", egitmen: "elif", balon1: "Önce kendi güvenliğin!", balon2: "112'ye net bilgi ver.", etiket: "OLAY YERİ" },
  "iy-tyd": { konuId: "iy-tyd", egitmen: "elif", balon1: "30 göğüs basısı + 2 nefes!", balon2: "Derinlik 5 cm, hız 100-120.", etiket: "TYD 30:2" },
  "iy-tikanma": { konuId: "iy-tikanma", egitmen: "elif", balon1: "Öksürebiliyorsa dokunma,", balon2: "tam tıkanmada Heimlich!", etiket: "HEİMLİCH" },
  "iy-kanama-sok": { konuId: "iy-kanama-sok", egitmen: "elif", balon1: "Baskı yap, bezi kaldırma!", balon2: "Turnike son çaredir.", etiket: "KANAMA · ŞOK" },
  "iy-kirik-yanik": { konuId: "iy-kirik-yanik", egitmen: "elif", balon1: "Kırığı düzeltme, sabitle!", balon2: "Yanığa yoğurt-macun sürme.", etiket: "KIRIK · YANIK" },
  "iy-bilinc-tasima": { konuId: "iy-bilinc-tasima", egitmen: "elif", balon1: "Solunum varsa koma,", balon2: "yangında Rentek manevrası!", etiket: "KOMA · TAŞIMA" },

  // MOTOR / ARAÇ TEKNİĞİ (8)
  "mt-motor-calisma": { konuId: "mt-motor-calisma", egitmen: "ali", balon1: "Emme, sıkıştırma,", balon2: "ateşleme ve egzoz!", etiket: "4 ZAMAN" },
  "mt-yaglama-sogutma": { konuId: "mt-yaglama-sogutma", egitmen: "ali", balon1: "Yağ ve hararet yanarsa", balon2: "motoru derhal durdur!", etiket: "YAĞ · SOĞUTMA" },
  "mt-yakit-atesleme": { konuId: "mt-yakit-atesleme", egitmen: "ali", balon1: "Siyah, mavi, beyaz duman:", balon2: "egzoz arızayı söyler!", etiket: "YAKIT · EGZOZ" },
  "mt-aktarma": { konuId: "mt-aktarma", egitmen: "ali", balon1: "Güç motordan tekerleğe", balon2: "debriyaj ve şanzımanla gider.", etiket: "GÜÇ AKTARMA" },
  "mt-fren": { konuId: "mt-fren", egitmen: "ali", balon1: "ABS'de pedala tam bas,", balon2: "uzun inişte motor freni!", etiket: "FREN · ABS" },
  "mt-elektrik-aku": { konuId: "mt-elektrik-aku", egitmen: "ali", balon1: "Marş en fazla 10-15 sn!", balon2: "Akü 12V, kutup (+ → -).", etiket: "AKÜ · MARŞ" },
  "mt-lastik-bakim": { konuId: "mt-lastik-bakim", egitmen: "ali", balon1: "En az 1.6 mm diş derinliği,", balon2: "basınç soğukken ölçülür!", etiket: "LASTİK · BAKIM" },
  "mt-gosterge-guvenlik": { konuId: "mt-gosterge-guvenlik", egitmen: "ali", balon1: "Kırmızı = hemen dur,", balon2: "sarı = en kısa sürede servis!", etiket: "GÖSTERGE" },

  // TRAFİK ADABI (5)
  "ad-temel-degerler": { konuId: "ad-temel-degerler", egitmen: "deniz", balon1: "Trafikte her kural", balon2: "bir insan hakkını korur!", etiket: "HAK · EMPATİ" },
  "ad-ofke-stres": { konuId: "ad-ofke-stres", egitmen: "deniz", balon1: "Derin nefes al, karşılık", balon2: "verme, 'ben dili' kullan!", etiket: "ÖFKE KONTROLÜ" },
  "ad-takip-mesafesi": { konuId: "ad-takip-mesafesi", egitmen: "deniz", balon1: "88 - 89 diye say!", balon2: "Kör noktayı aynayla yokla.", etiket: "GÜVENLİ SÜRÜŞ" },
  "ad-alkol-yorgunluk": { konuId: "ad-alkol-yorgunluk", egitmen: "deniz", balon1: "Alkol ve uykusuzluk", balon2: "refleksi yarıya indirir!", etiket: "ALKOL · UYKU" },
  "ad-kaza-davranis": { konuId: "ad-kaza-davranis", egitmen: "deniz", balon1: "Önce reflektör ve 112,", balon2: "sigortaya 10 günde bildir!", etiket: "KAZA ANINDA" },
};

/** 32 benzersiz konu için sahne içeriği üretici */
function sahneIcerigi(konuId: string, t: number): { arkaPlan: string; onPlan: string; jest: "isaret" | "selam" | "ciddi" | "sakin" } {
  const faz = clamp01(t);
  const s1 = sin01(faz, 1);
  const s2 = sin01(faz, 2);

  switch (konuId) {
    // ══════════════════ TRAFİK (12) ══════════════════
    case "trafik-kavramlar": {
      const arabaX = r1(135 + faz * 175);
      return {
        jest: "selam",
        arkaPlan: `
          <rect width="360" height="186" fill="url(#skyDay)"/>
          <circle cx="310" cy="36" r="18" fill="#FDE047" opacity="0.9"/>
          <path d="M0 112 Q90 88 180 105 Q270 86 360 104 L360 186 L0 186 Z" fill="#86EFAC"/>
          <rect x="0" y="122" width="360" height="64" fill="#334155"/>
          <rect x="0" y="122" width="360" height="8" fill="#94A3B8"/>
          <line x1="0" y1="154" x2="360" y2="154" stroke="#F8FAFC" stroke-width="2.5" stroke-dasharray="16 12"/>
          <rect x="242" y="88" width="54" height="22" rx="4" fill="#1D4ED8" stroke="#FFFFFF" stroke-width="1.5"/>
          <text x="269" y="102" fill="#FFFFFF" font-size="8.5" font-weight="800" text-anchor="middle" font-family="sans-serif">BANKET</text>
          <line x1="269" y1="110" x2="269" y2="124" stroke="#1E293B" stroke-width="2"/>
        `,
        onPlan: yanAraba(arabaX > 340 ? arabaX - 220 : arabaX, 146, "#3B82F6", 0.72),
      };
    }

    case "trafik-isaretleri": {
      const kolAci = r1(s1 * 22);
      return {
        jest: "isaret",
        arkaPlan: `
          <rect width="360" height="186" fill="url(#skyBlue)"/>
          <rect x="0" y="132" width="360" height="54" fill="#334155"/>
          <!-- Üçgen Tehlike Levhası -->
          <line x1="154" y1="100" x2="154" y2="146" stroke="#64748B" stroke-width="4"/>
          <polygon points="154,68 175,104 133,104" fill="#FFFFFF" stroke="#DC2626" stroke-width="4" stroke-linejoin="round"/>
          <text x="154" y="98" fill="#0F172A" font-size="16" font-weight="900" text-anchor="middle" font-family="sans-serif">!</text>
          <!-- Yuvarlak Yasak Levhası -->
          <line x1="215" y1="104" x2="215" y2="146" stroke="#64748B" stroke-width="4"/>
          <circle cx="215" cy="86" r="18" fill="#FFFFFF" stroke="#DC2626" stroke-width="4"/>
          <text x="215" y="91" fill="#0F172A" font-size="13" font-weight="900" text-anchor="middle" font-family="sans-serif">50</text>
          <!-- Mavi Mecburi Levha -->
          <line x1="274" y1="104" x2="274" y2="146" stroke="#64748B" stroke-width="4"/>
          <circle cx="274" cy="86" r="18" fill="#2563EB" stroke="#FFFFFF" stroke-width="2"/>
          <path d="M266 86 L282 86 M277 80 L283 86 L277 92" fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Mini trafik polisi figürü sağda -->
          <g transform="translate(324,142)">
            <rect x="-8" y="-28" width="16" height="24" rx="4" fill="#1D4ED8"/>
            <rect x="-8" y="-22" width="16" height="4" fill="#BEF264"/>
            <circle cx="0" cy="-35" r="7.5" fill="#F8CAA4"/>
            <rect x="-8" y="-43" width="16" height="4.5" rx="2" fill="#0F172A"/>
            <g transform="translate(-8,-24) rotate(${kolAci})">
              <line x1="0" y1="0" x2="-15" y2="-6" stroke="#1D4ED8" stroke-width="4" stroke-linecap="round"/>
              <circle cx="-16" cy="-6" r="2.8" fill="#F8FAFC"/>
            </g>
            <g transform="translate(8,-24) rotate(${-kolAci})">
              <line x1="0" y1="0" x2="14" y2="-10" stroke="#1D4ED8" stroke-width="4" stroke-linecap="round"/>
              <rect x="13" y="-17" width="3" height="10" rx="1.5" fill="#EF4444"/>
            </g>
          </g>
        `,
        onPlan: "",
      };
    }

    case "yer-isaretlemeleri": {
      const dashOff = r1(faz * 40);
      return {
        jest: "isaret",
        arkaPlan: `
          <rect width="360" height="186" fill="url(#skySlate)"/>
          <polygon points="105,65 340,65 360,186 85,186" fill="#1E293B"/>
          <!-- Sol devamlı çizgi -->
          <line x1="196" y1="68" x2="184" y2="186" stroke="#F8FAFC" stroke-width="3.5"/>
          <!-- Sağ kesik çizgi -->
          <line x1="205" y1="68" x2="193" y2="186" stroke="#FBBF24" stroke-width="3.5" stroke-dasharray="14 10" stroke-dashoffset="${-dashOff}"/>
          <!-- Taralı alan -->
          <polygon points="285,112 340,112 352,174 278,174" fill="#EF4444" opacity="0.22" stroke="#F8FAFC" stroke-width="1.8"/>
          <line x1="286" y1="126" x2="342" y2="118" stroke="#F8FAFC" stroke-width="2" opacity="0.7"/>
          <line x1="283" y1="142" x2="346" y2="134" stroke="#F8FAFC" stroke-width="2" opacity="0.7"/>
          <line x1="280" y1="158" x2="349" y2="150" stroke="#F8FAFC" stroke-width="2" opacity="0.7"/>
          <rect x="122" y="138" width="44" height="18" rx="4" fill="#DC2626"/>
          <text x="144" y="150" fill="#FFFFFF" font-size="8" font-weight="800" text-anchor="middle" font-family="sans-serif">GEÇİLMEZ</text>
          <rect x="214" y="138" width="48" height="18" rx="4" fill="#16A34A"/>
          <text x="238" y="150" fill="#FFFFFF" font-size="8" font-weight="800" text-anchor="middle" font-family="sans-serif">SERBEST</text>
        `,
        onPlan: "",
      };
    }

    case "isikli-isaretler": {
      const idx = Math.floor(faz * 3); // 0 kırmızı, 1 sarı, 2 yeşil
      const arabaX = idx === 2 ? r1(185 + ((faz * 3) % 1) * 145) : 185;
      return {
        jest: "isaret",
        arkaPlan: `
          <rect width="360" height="186" fill="url(#skyNight)"/>
          <rect x="0" y="136" width="360" height="50" fill="#1E293B"/>
          <line x1="0" y1="160" x2="360" y2="160" stroke="#475569" stroke-width="2" stroke-dasharray="14 10"/>
          <!-- Trafik Lambası Direği -->
          <rect x="275" y="114" width="6" height="40" fill="#64748B"/>
          <rect x="260" y="52" width="36" height="72" rx="10" fill="#0F172A" stroke="#475569" stroke-width="2"/>
          <circle cx="278" cy="68" r="9" fill="#EF4444" opacity="${idx === 0 ? 1 : 0.22}"/>
          ${idx === 0 ? `<circle cx="278" cy="68" r="16" fill="#EF4444" opacity="0.28"/>` : ""}
          <circle cx="278" cy="88" r="9" fill="#FBBF24" opacity="${idx === 1 ? 1 : 0.22}"/>
          ${idx === 1 ? `<circle cx="278" cy="88" r="16" fill="#FBBF24" opacity="0.28"/>` : ""}
          <circle cx="278" cy="108" r="9" fill="#22C55E" opacity="${idx === 2 ? 1 : 0.22}"/>
          ${idx === 2 ? `<circle cx="278" cy="108" r="16" fill="#22C55E" opacity="0.28"/>` : ""}
          <text x="326" y="88" fill="#E2E8F0" font-size="9.5" font-weight="800" text-anchor="middle" font-family="sans-serif">${idx === 0 ? "DUR!" : idx === 1 ? "HAZIR" : "GEÇ"}</text>
        `,
        onPlan: yanAraba(arabaX, 158, "#38BDF8", 0.72, false, true),
      };
    }

    case "gecis-ustunlugu": {
      const ambX = r1(150 + faz * 170);
      return {
        jest: "ciddi",
        arkaPlan: `
          <rect width="360" height="186" fill="url(#skyDay)"/>
          <rect x="0" y="114" width="360" height="72" fill="#334155"/>
          <line x1="0" y1="150" x2="360" y2="150" stroke="#F8FAFC" stroke-width="2" stroke-dasharray="14 10"/>
          <!-- CİPS kartları -->
          <rect x="140" y="70" width="44" height="22" rx="6" fill="#EF4444"/>
          <text x="162" y="84" fill="#FFF" font-size="9" font-weight="900" text-anchor="middle" font-family="sans-serif">1·C</text>
          <rect x="190" y="70" width="44" height="22" rx="6" fill="#F97316"/>
          <text x="212" y="84" fill="#FFF" font-size="9" font-weight="900" text-anchor="middle" font-family="sans-serif">2·İ</text>
          <rect x="240" y="70" width="44" height="22" rx="6" fill="#2563EB"/>
          <text x="262" y="84" fill="#FFF" font-size="9" font-weight="900" text-anchor="middle" font-family="sans-serif">3·P</text>
          <rect x="290" y="70" width="44" height="22" rx="6" fill="#0D9488"/>
          <text x="312" y="84" fill="#FFF" font-size="9" font-weight="900" text-anchor="middle" font-family="sans-serif">4·S</text>
        `,
        onPlan: yanAmbulans(ambX > 335 ? ambX - 190 : ambX, 148, faz, 0.78),
      };
    }

    case "hiz-kurallari": {
      const ibreAci = r1(-65 + (s1 * 0.5 + 0.5) * 125);
      return {
        jest: "isaret",
        arkaPlan: `
          <rect width="360" height="186" fill="url(#skySlate)"/>
          <!-- Hız Kadranı -->
          <g transform="translate(244,126)">
            <path d="M-56 0 A56 56 0 1 1 56 0" fill="#0F172A" stroke="#334155" stroke-width="6"/>
            <path d="M-52 0 A52 52 0 0 1 -10 -51" fill="none" stroke="#22C55E" stroke-width="6"/>
            <path d="M-10 -51 A52 52 0 0 1 36 -38" fill="none" stroke="#FBBF24" stroke-width="6"/>
            <path d="M36 -38 A52 52 0 0 1 52 0" fill="none" stroke="#EF4444" stroke-width="6"/>
            <text x="-38" y="14" fill="#CBD5E1" font-size="8.5" font-weight="800" text-anchor="middle" font-family="sans-serif">50</text>
            <text x="-20" y="-26" fill="#CBD5E1" font-size="8.5" font-weight="800" text-anchor="middle" font-family="sans-serif">90</text>
            <text x="20" y="-26" fill="#CBD5E1" font-size="8.5" font-weight="800" text-anchor="middle" font-family="sans-serif">130</text>
            <text x="38" y="14" fill="#FCA5A5" font-size="8.5" font-weight="800" text-anchor="middle" font-family="sans-serif">140</text>
            <g transform="rotate(${ibreAci})">
              <line x1="0" y1="4" x2="0" y2="-42" stroke="#EF4444" stroke-width="3" stroke-linecap="round"/>
            </g>
            <circle cx="0" cy="0" r="6" fill="#F8FAFC"/>
            <text x="0" y="26" fill="#7DD0F0" font-size="10" font-weight="800" text-anchor="middle" font-family="sans-serif">OTOMOBİL HIZ SINIRI</text>
          </g>
        `,
        onPlan: "",
      };
    }

    case "sollama": {
      const gecX = r1(145 + faz * 140);
      const gecY = r1(154 - Math.sin(faz * Math.PI) * 32);
      return {
        jest: "isaret",
        arkaPlan: `
          <rect width="360" height="186" fill="url(#skyDay)"/>
          <rect x="0" y="102" width="360" height="84" fill="#334155"/>
          <line x1="0" y1="142" x2="360" y2="142" stroke="#F8FAFC" stroke-width="2.5" stroke-dasharray="14 10"/>
          <path d="M145 154 Q215 110 285 154" fill="none" stroke="#38BDF8" stroke-width="2.5" stroke-dasharray="5 5"/>
        `,
        onPlan: yanAraba(225, 166, "#94A3B8", 0.62) + yanAraba(gecX, gecY, "#22C55E", 0.65),
      };
    }

    case "duraklama-park": {
      return {
        jest: "isaret",
        arkaPlan: `
          <rect width="360" height="186" fill="url(#skyBlue)"/>
          <!-- Yokuş yol -->
          <polygon points="105,152 360,96 360,186 105,186" fill="#334155"/>
          <polygon points="105,152 360,96 360,105 105,161" fill="#CBD5E1"/>
          <!-- Park yasak levhası -->
          <line x1="158" y1="96" x2="158" y2="144" stroke="#64748B" stroke-width="3.5"/>
          <circle cx="158" cy="84" r="15" fill="#1D4ED8" stroke="#DC2626" stroke-width="4"/>
          <line x1="148" y1="74" x2="168" y2="94" stroke="#DC2626" stroke-width="3.5"/>
          <!-- Yokuşta park etmiş araç -->
          <g transform="translate(268,125) rotate(-12.5)">
            ${yanAraba(0, 0, "#F59E0B", 0.72)}
            <rect x="-12" y="6" width="54" height="16" rx="4" fill="#0F172A" opacity="0.85"/>
            <text x="15" y="17" fill="#FDE68A" font-size="8" font-weight="800" text-anchor="middle" font-family="sans-serif">EL FRENİ + VİTES</text>
          </g>
        `,
        onPlan: "",
      };
    }

    case "yaya-gecit": {
      const yayaY = r1(106 + faz * 44);
      return {
        jest: "selam",
        arkaPlan: `
          <rect width="360" height="186" fill="url(#skyDay)"/>
          <rect x="0" y="106" width="360" height="80" fill="#334155"/>
          <!-- Zebra yaya geçidi -->
          ${[0, 1, 2, 3, 4].map((i) => `<rect x="236" y="${112 + i * 14}" width="44" height="8" rx="1.5" fill="#F8FAFC"/>`).join("")}
          <!-- Okul geçidi levhası -->
          <line x1="316" y1="88" x2="316" y2="122" stroke="#64748B" stroke-width="3"/>
          <polygon points="316,60 334,90 298,90" fill="#FEF08A" stroke="#DC2626" stroke-width="3.5" stroke-linejoin="round"/>
          <circle cx="316" cy="74" r="3" fill="#0F172A"/>
          <line x1="316" y1="77" x2="316" y2="85" stroke="#0F172A" stroke-width="2.5"/>
        `,
        onPlan: `
          ${yanAraba(174, 152, "#EF4444", 0.66)}
          <g transform="translate(258,${yayaY})">
            <circle cx="0" cy="-16" r="6" fill="#F8CAA4"/>
            <rect x="-5" y="-10" width="10" height="13" rx="3" fill="#3B82F6"/>
            <line x1="-2" y1="3" x2="-4" y2="11" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round"/>
            <line x1="2" y1="3" x2="4" y2="11" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round"/>
          </g>
        `,
      };
    }

    case "aydinlatma-sinyal": {
      const uzun = faz < 0.5;
      return {
        jest: "isaret",
        arkaPlan: `
          <rect width="360" height="186" fill="url(#skyNight)"/>
          <circle cx="315" cy="34" r="14" fill="#FEF9C3"/>
          <circle cx="321" cy="30" r="12" fill="#0F172A"/>
          <rect x="0" y="132" width="360" height="54" fill="#1E293B"/>
          <!-- Far hüzmesi -->
          <polygon points="200,136 ${uzun ? "355,104 355,160" : "290,126 290,158"} 200,146" fill="${uzun ? "#60A5FA" : "#FEF08A"}" opacity="0.34"/>
          <rect x="242" y="70" width="96" height="22" rx="6" fill="${uzun ? "#1D4ED8" : "#15803D"}"/>
          <text x="290" y="84" fill="#FFFFFF" font-size="9" font-weight="800" text-anchor="middle" font-family="sans-serif">${uzun ? "UZUN FAR (100m)" : "KISA FAR (25m)"}</text>
        `,
        onPlan: yanAraba(178, 152, "#6366F1", 0.72),
      };
    }

    case "cevre-guvenlik": {
      const yaprak = r1(s1 * 6);
      return {
        jest: "selam",
        arkaPlan: `
          <rect width="360" height="186" fill="url(#skyGreen)"/>
          <rect x="0" y="136" width="360" height="50" fill="#334155"/>
          <!-- Yeşil yaprak & emniyet kalkanı -->
          <g transform="translate(288,92) rotate(${yaprak})">
            <path d="M0 -24 Q24 -12 20 12 Q0 24 -20 12 Q-24 -12 0 -24 Z" fill="#16A34A" stroke="#DCFCE7" stroke-width="2"/>
            <path d="M-8 2 L-2 8 L10 -6" fill="none" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
          </g>
        `,
        onPlan: yanAraba(196, 154, "#10B981", 0.74),
      };
    }

    case "belgeler-cezalar": {
      const kartSal = r1(s1 * 3);
      return {
        jest: "isaret",
        arkaPlan: `
          <rect width="360" height="186" fill="url(#skySlate)"/>
          <!-- Ehliyet kartı -->
          <g transform="translate(160,${r1(84 + kartSal)}) rotate(-4)">
            <rect x="0" y="0" width="92" height="58" rx="8" fill="#F8FAFC" stroke="#3B82F6" stroke-width="2"/>
            <rect x="0" y="0" width="92" height="15" rx="6" fill="#2563EB"/>
            <text x="46" y="11" fill="#FFFFFF" font-size="7.5" font-weight="800" text-anchor="middle" font-family="sans-serif">SÜRÜCÜ BELGESİ</text>
            <rect x="8" y="21" width="20" height="24" rx="3" fill="#CBD5E1"/>
            <circle cx="18" cy="29" r="5" fill="#64748B"/>
            <rect x="34" y="23" width="46" height="4" rx="2" fill="#94A3B8"/>
            <rect x="34" y="31" width="34" height="4" rx="2" fill="#CBD5E1"/>
            <text x="34" y="48" fill="#1D4ED8" font-size="10" font-weight="900" font-family="sans-serif">B · A2</text>
          </g>
          <!-- Ruhsat / Sigorta kartı -->
          <g transform="translate(242,${r1(100 - kartSal)}) rotate(5)">
            <rect x="0" y="0" width="88" height="54" rx="8" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>
            <text x="44" y="16" fill="#92400E" font-size="8" font-weight="900" text-anchor="middle" font-family="sans-serif">RUHSAT · SİGORTA</text>
            <rect x="10" y="24" width="68" height="4" rx="2" fill="#F59E0B" opacity="0.6"/>
            <rect x="10" y="33" width="52" height="4" rx="2" fill="#F59E0B" opacity="0.45"/>
            <circle cx="72" cy="40" r="8" fill="#16A34A"/>
            <path d="M68 40 L71 43 L76 37" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>
          </g>
        `,
        onPlan: "",
      };
    }

    // ══════════════════ İLK YARDIM (7) ══════════════════
    case "iy-temel-kavramlar": {
      const nabiz = r1(1 + Math.abs(s2) * 0.14);
      return {
        jest: "selam",
        arkaPlan: `
          <rect width="360" height="186" fill="url(#skyRed)"/>
          <!-- 4 halka yaşam zinciri -->
          ${[
            ["112", "#EF4444", 154],
            ["TYD", "#F97316", 206],
            ["OED", "#3B82F6", 258],
            ["HAST.", "#10B981", 310],
          ]
            .map(
              ([lbl, c, x]) => `
            <circle cx="${x}" cy="118" r="20" fill="${c}" stroke="#FFFFFF" stroke-width="2.5"/>
            <text x="${x}" y="122" fill="#FFFFFF" font-size="9.5" font-weight="900" text-anchor="middle" font-family="sans-serif">${lbl}</text>
          `
            )
            .join("")}
          <g transform="translate(232,158) scale(${nabiz})">
            <text x="0" y="0" fill="#FEE2E2" font-size="10" font-weight="800" text-anchor="middle" font-family="sans-serif">KBK: KORUMA · BİLDİRME · KURTARMA</text>
          </g>
        `,
        onPlan: "",
      };
    }

    case "iy-olay-yeri": {
      const flas = Math.floor(faz * 4) % 2 === 0;
      return {
        jest: "ciddi",
        arkaPlan: `
          <rect width="360" height="186" fill="url(#skySlate)"/>
          <rect x="0" y="126" width="360" height="60" fill="#334155"/>
          <!-- Üçgen Reflektör -->
          <polygon points="172,118 192,152 152,152" fill="${flas ? "#EF4444" : "#DC2626"}" stroke="#FCA5A5" stroke-width="2.5" stroke-linejoin="round"/>
          <polygon points="172,128 183,147 161,147" fill="#334155"/>
          <text x="172" y="168" fill="#FDE68A" font-size="8.5" font-weight="800" text-anchor="middle" font-family="sans-serif">150 metre</text>
          <!-- 112 Telefon Kartı -->
          <rect x="242" y="72" width="90" height="44" rx="10" fill="#DC2626" stroke="#FFFFFF" stroke-width="2"/>
          <text x="287" y="96" fill="#FFFFFF" font-size="18" font-weight="900" text-anchor="middle" font-family="sans-serif">112</text>
          <text x="287" y="109" fill="#FEE2E2" font-size="8" font-weight="700" text-anchor="middle" font-family="sans-serif">ACİL ÇAĞRI</text>
        `,
        onPlan: yanAraba(278, 154, "#64748B", 0.68),
      };
    }

    case "iy-tyd": {
      const bas = r1(Math.abs(s2) * 5);
      return {
        jest: "ciddi",
        arkaPlan: `
          <rect width="360" height="186" fill="url(#skyRed)"/>
          <!-- EKG çizgisi -->
          <path d="M126 98 L168 98 L178 72 L188 118 L198 86 L206 98 L345 98" fill="none" stroke="#FCA5A5" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- 30:2 Kartları -->
          <g transform="translate(0,${bas})">
            <rect x="148" y="114" width="84" height="46" rx="10" fill="#DC2626" stroke="#FFFFFF" stroke-width="2"/>
            <text x="190" y="138" fill="#FFFFFF" font-size="18" font-weight="900" text-anchor="middle" font-family="sans-serif">30</text>
            <text x="190" y="152" fill="#FEE2E2" font-size="8.5" font-weight="800" text-anchor="middle" font-family="sans-serif">GÖĞÜS BASISI</text>
          </g>
          <rect x="250" y="114" width="84" height="46" rx="10" fill="#2563EB" stroke="#FFFFFF" stroke-width="2"/>
          <text x="292" y="138" fill="#FFFFFF" font-size="18" font-weight="900" text-anchor="middle" font-family="sans-serif">2</text>
          <text x="292" y="152" fill="#DBEAFE" font-size="8.5" font-weight="800" text-anchor="middle" font-family="sans-serif">SUNİ SOLUNUM</text>
        `,
        onPlan: "",
      };
    }

    case "iy-tikanma": {
      const okY = r1(s2 * -6);
      return {
        jest: "ciddi",
        arkaPlan: `
          <rect width="360" height="186" fill="url(#skyRed)"/>
          <!-- Heimlich siluet diyagramı -->
          <g transform="translate(238,126)">
            <circle cx="0" cy="-38" r="14" fill="#F8CAA4"/>
            <rect x="-18" y="-22" width="36" height="52" rx="12" fill="#60A5FA"/>
            <g transform="translate(0,${okY})">
              <circle cx="0" cy="4" r="9" fill="#F97316" stroke="#FFFFFF" stroke-width="2"/>
              <path d="M0 -8 L0 -26 M-6 -20 L0 -27 L6 -20" fill="none" stroke="#FDE047" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
            </g>
            <text x="0" y="46" fill="#FFFFFF" font-size="9.5" font-weight="800" text-anchor="middle" font-family="sans-serif">İÇE VE YUKARI (HEİMLİCH)</text>
          </g>
        `,
        onPlan: "",
      };
    }

    case "iy-kanama-sok": {
      const damla = r1(faz * 18);
      return {
        jest: "ciddi",
        arkaPlan: `
          <rect width="360" height="186" fill="url(#skyRed)"/>
          <!-- Şok pozisyonu silueti -->
          <line x1="142" y1="152" x2="338" y2="152" stroke="#FCA5A5" stroke-width="3" stroke-linecap="round"/>
          <circle cx="174" cy="140" r="9" fill="#F8CAA4"/>
          <rect x="184" y="136" width="66" height="14" rx="6" fill="#60A5FA"/>
          <rect x="248" y="132" width="54" height="12" rx="5" fill="#93C5FD" transform="rotate(-24 248 138)"/>
          <rect x="292" y="114" width="32" height="36" rx="4" fill="#FBBF24" opacity="0.85"/>
          <text x="308" y="135" fill="#78350F" font-size="9" font-weight="900" text-anchor="middle" font-family="sans-serif">30cm</text>
          <!-- Kanama bandajı ikonu -->
          <circle cx="240" cy="${r1(74 + damla * 0.25)}" r="15" fill="#FFFFFF" opacity="0.95"/>
          <rect x="237" y="${r1(66 + damla * 0.25)}" width="6" height="16" rx="1.5" fill="#DC2626"/>
          <rect x="232" y="${r1(71 + damla * 0.25)}" width="16" height="6" rx="1.5" fill="#DC2626"/>
        `,
        onPlan: "",
      };
    }

    case "iy-kirik-yanik": {
      return {
        jest: "isaret",
        arkaPlan: `
          <rect width="360" height="186" fill="url(#skyRed)"/>
          <!-- Atel (tespit) kartı -->
          <rect x="142" y="76" width="92" height="84" rx="12" fill="#FFFFFF" fill-opacity="0.14" stroke="#FCA5A5" stroke-width="1.5"/>
          <rect x="158" y="106" width="60" height="16" rx="6" fill="#FDE68A"/>
          <rect x="166" y="102" width="8" height="24" rx="2" fill="#EF4444"/>
          <rect x="202" y="102" width="8" height="24" rx="2" fill="#EF4444"/>
          <text x="188" y="148" fill="#FFFFFF" font-size="9" font-weight="800" text-anchor="middle" font-family="sans-serif">ATEL · SABİTLE</text>
          <!-- Yanık soğuk su kartı -->
          <rect x="246" y="76" width="92" height="84" rx="12" fill="#FFFFFF" fill-opacity="0.14" stroke="#93C5FD" stroke-width="1.5"/>
          <path d="M292 92 Q306 112 292 124 Q278 112 292 92 Z" fill="#38BDF8" transform="translate(0,${r1(s2 * 3)})"/>
          <text x="292" y="148" fill="#E0F2FE" font-size="9" font-weight="800" text-anchor="middle" font-family="sans-serif">SOĞUK SU 20dk</text>
        `,
        onPlan: "",
      };
    }

    case "iy-bilinc-tasima": {
      const nefesR = r1(6 + Math.abs(s1) * 5);
      return {
        jest: "sakin",
        arkaPlan: `
          <rect width="360" height="186" fill="url(#skyRed)"/>
          <!-- Koma (yan yatış) görseli -->
          <line x1="142" y1="150" x2="338" y2="150" stroke="#CBD5E1" stroke-width="3" stroke-linecap="round"/>
          <ellipse cx="230" cy="138" rx="54" ry="14" fill="#38BDF8"/>
          <circle cx="292" cy="134" r="11" fill="#F8CAA4"/>
          <circle cx="310" cy="130" r="${nefesR}" fill="none" stroke="#86EFAC" stroke-width="2" opacity="0.8"/>
          <text x="240" y="169" fill="#F8FAFC" font-size="9.5" font-weight="800" text-anchor="middle" font-family="sans-serif">KOMA POZİSYONU · RENTEK</text>
        `,
        onPlan: "",
      };
    }

    // ══════════════════ MOTOR / ARAÇ TEKNİĞİ (8) ══════════════════
    case "mt-motor-calisma": {
      const pistonY = r1(118 + s2 * 18);
      const kivilcim = faz > 0.45 && faz < 0.6;
      return {
        jest: "isaret",
        arkaPlan: `
          <rect width="360" height="186" fill="url(#skyAmber)"/>
          <!-- Silindir bloğu -->
          <rect x="206" y="70" width="76" height="92" rx="8" fill="#1E293B" stroke="#94A3B8" stroke-width="3"/>
          <rect x="214" y="78" width="60" height="76" rx="4" fill="#0F172A"/>
          <!-- Buji -->
          <rect x="239" y="60" width="10" height="20" rx="2" fill="#E2E8F0"/>
          ${kivilcim ? `<polygon points="244,82 234,94 244,91 238,104 254,90 245,92 252,82" fill="#FDE047"/>` : ""}
          <!-- Piston -->
          <rect x="217" y="${pistonY}" width="54" height="24" rx="4" fill="#F59E0B" stroke="#FEF3C7" stroke-width="1.5"/>
          <line x1="244" y1="${pistonY + 24}" x2="244" y2="162" stroke="#CBD5E1" stroke-width="5" stroke-linecap="round"/>
          <text x="314" y="96" fill="#FEF3C7" font-size="9.5" font-weight="900" text-anchor="middle" font-family="sans-serif">1·EMME</text>
          <text x="314" y="114" fill="#FDE68A" font-size="9.5" font-weight="900" text-anchor="middle" font-family="sans-serif">2·SIKIŞT.</text>
          <text x="314" y="132" fill="#FCA5A5" font-size="9.5" font-weight="900" text-anchor="middle" font-family="sans-serif">3·ATEŞL.</text>
          <text x="314" y="150" fill="#CBD5E1" font-size="9.5" font-weight="900" text-anchor="middle" font-family="sans-serif">4·EGZOZ</text>
        `,
        onPlan: "",
      };
    }

    case "mt-yaglama-sogutma": {
      const fanAci = r1(faz * 360);
      return {
        jest: "ciddi",
        arkaPlan: `
          <rect width="360" height="186" fill="url(#skyAmber)"/>
          <!-- Yağdanlık ikonu -->
          <rect x="144" y="84" width="84" height="72" rx="12" fill="#7F1D1D" stroke="#F87171" stroke-width="2"/>
          <path d="M164 122 L198 122 L212 110 L216 114 L198 132 L164 132 Z" fill="#FBBF24"/>
          <circle cx="215" cy="122" r="3" fill="#FDE047"/>
          <text x="186" y="148" fill="#FEE2E2" font-size="8.5" font-weight="800" text-anchor="middle" font-family="sans-serif">YAĞ BASINCI</text>
          <!-- Radyatör fanı -->
          <rect x="244" y="84" width="90" height="72" rx="12" fill="#1E3A8A" stroke="#60A5FA" stroke-width="2"/>
          <g transform="translate(289,114) rotate(${fanAci})">
            <circle cx="0" cy="0" r="18" fill="none" stroke="#93C5FD" stroke-width="2"/>
            <ellipse cx="0" cy="-10" rx="4" ry="8" fill="#60A5FA"/>
            <ellipse cx="0" cy="10" rx="4" ry="8" fill="#60A5FA"/>
            <ellipse cx="-10" cy="0" rx="8" ry="4" fill="#60A5FA"/>
            <ellipse cx="10" cy="0" rx="8" ry="4" fill="#60A5FA"/>
            <circle cx="0" cy="0" r="4" fill="#FFFFFF"/>
          </g>
          <text x="289" y="148" fill="#DBEAFE" font-size="8.5" font-weight="800" text-anchor="middle" font-family="sans-serif">SOĞUTMA 90°C</text>
        `,
        onPlan: "",
      };
    }

    case "mt-yakit-atesleme": {
      const dumanX = r1(276 + faz * 46);
      return {
        jest: "isaret",
        arkaPlan: `
          <rect width="360" height="186" fill="url(#skyAmber)"/>
          <!-- 3 egzoz duman rengi -->
          <circle cx="${dumanX}" cy="96" r="11" fill="#1E293B" opacity="0.88"/>
          <circle cx="${r1(dumanX - 18)}" cy="122" r="11" fill="#3B82F6" opacity="0.78"/>
          <circle cx="${r1(dumanX - 6)}" cy="148" r="11" fill="#F8FAFC" opacity="0.88"/>
          <rect x="148" y="84" width="98" height="22" rx="6" fill="#0F172A"/>
          <text x="197" y="98" fill="#F8FAFC" font-size="8.5" font-weight="800" text-anchor="middle" font-family="sans-serif">SİYAH: ZENGİN YAKIT</text>
          <rect x="148" y="112" width="98" height="22" rx="6" fill="#1D4ED8"/>
          <text x="197" y="126" fill="#FFFFFF" font-size="8.5" font-weight="800" text-anchor="middle" font-family="sans-serif">MAVİ: YAĞ YAKMA</text>
          <rect x="148" y="140" width="98" height="22" rx="6" fill="#475569"/>
          <text x="197" y="154" fill="#FFFFFF" font-size="8.5" font-weight="800" text-anchor="middle" font-family="sans-serif">BEYAZ: SU / CONTA</text>
        `,
        onPlan: "",
      };
    }

    case "mt-aktarma": {
      const disliAci = r1(faz * 360);
      return {
        jest: "isaret",
        arkaPlan: `
          <rect width="360" height="186" fill="url(#skyAmber)"/>
          <!-- Birbirini çeviren dişliler -->
          <g transform="translate(198,120) rotate(${disliAci})">
            <circle cx="0" cy="0" r="24" fill="#F59E0B" stroke="#FEF3C7" stroke-width="5" stroke-dasharray="8 6"/>
            <circle cx="0" cy="0" r="10" fill="#1E293B"/>
          </g>
          <g transform="translate(248,120) rotate(${-disliAci * 1.4})">
            <circle cx="0" cy="0" r="18" fill="#38BDF8" stroke="#E0F2FE" stroke-width="4" stroke-dasharray="7 5"/>
            <circle cx="0" cy="0" r="7" fill="#1E293B"/>
          </g>
          <g transform="translate(292,120) rotate(${disliAci})">
            <circle cx="0" cy="0" r="22" fill="#10B981" stroke="#D1FAE5" stroke-width="4" stroke-dasharray="8 6"/>
            <circle cx="0" cy="0" r="8" fill="#1E293B"/>
          </g>
          <text x="246" y="166" fill="#FEF3C7" font-size="9.5" font-weight="800" text-anchor="middle" font-family="sans-serif">MOTOR → DEBRİYAJ → ŞANZIMAN → TEKER</text>
        `,
        onPlan: "",
      };
    }

    case "mt-fren": {
      const don = r1(faz * 360);
      return {
        jest: "ciddi",
        arkaPlan: `
          <rect width="360" height="186" fill="url(#skyAmber)"/>
          <!-- Fren diski + kaliper -->
          <g transform="translate(216,120)">
            <circle cx="0" cy="0" r="34" fill="#CBD5E1" stroke="#475569" stroke-width="4"/>
            <g transform="rotate(${don})">
              <circle cx="0" cy="-22" r="2.5" fill="#475569"/>
              <circle cx="22" cy="0" r="2.5" fill="#475569"/>
              <circle cx="0" cy="22" r="2.5" fill="#475569"/>
              <circle cx="-22" cy="0" r="2.5" fill="#475569"/>
            </g>
            <circle cx="0" cy="0" r="13" fill="#334155"/>
            <path d="M18 -30 A34 34 0 0 1 36 8 L22 6 A20 20 0 0 0 10 -18 Z" fill="#EF4444" stroke="#FCA5A5" stroke-width="1.5"/>
          </g>
          <rect x="272" y="88" width="66" height="28" rx="8" fill="#16A34A"/>
          <text x="305" y="106" fill="#FFFFFF" font-size="12" font-weight="900" text-anchor="middle" font-family="sans-serif">ABS</text>
          <rect x="272" y="124" width="66" height="28" rx="8" fill="#2563EB"/>
          <text x="305" y="142" fill="#FFFFFF" font-size="12" font-weight="900" text-anchor="middle" font-family="sans-serif">ESP</text>
        `,
        onPlan: "",
      };
    }

    case "mt-elektrik-aku": {
      const simsek = faz < 0.5 ? 1 : 0.45;
      return {
        jest: "isaret",
        arkaPlan: `
          <rect width="360" height="186" fill="url(#skyAmber)"/>
          <!-- 12V Akü çizimi -->
          <rect x="176" y="86" width="128" height="72" rx="10" fill="#1E293B" stroke="#94A3B8" stroke-width="2.5"/>
          <rect x="196" y="76" width="18" height="10" rx="2" fill="#EF4444"/>
          <rect x="266" y="76" width="18" height="10" rx="2" fill="#64748B"/>
          <text x="205" y="110" fill="#EF4444" font-size="18" font-weight="900" text-anchor="middle" font-family="sans-serif">+</text>
          <text x="275" y="110" fill="#94A3B8" font-size="18" font-weight="900" text-anchor="middle" font-family="sans-serif">−</text>
          <polygon points="244,96 232,120 242,120 236,144 256,114 245,114" fill="#FDE047" opacity="${simsek}"/>
          <text x="240" y="152" fill="#E2E8F0" font-size="9.5" font-weight="800" text-anchor="middle" font-family="sans-serif">12V · 6 HÜCRE</text>
        `,
        onPlan: "",
      };
    }

    case "mt-lastik-bakim": {
      const don = r1(faz * 360);
      return {
        jest: "isaret",
        arkaPlan: `
          <rect width="360" height="186" fill="url(#skyAmber)"/>
          <g transform="translate(202,122)">
            <circle cx="0" cy="0" r="36" fill="#0F172A" stroke="#475569" stroke-width="4" stroke-dasharray="9 5"/>
            <g transform="rotate(${don})">
              <circle cx="0" cy="0" r="20" fill="#CBD5E1"/>
              <line x1="-18" y1="0" x2="18" y2="0" stroke="#475569" stroke-width="4"/>
              <line x1="0" y1="-18" x2="0" y2="18" stroke="#475569" stroke-width="4"/>
              <circle cx="0" cy="0" r="6" fill="#1E293B"/>
            </g>
          </g>
          <rect x="256" y="84" width="84" height="32" rx="8" fill="#0F172A" stroke="#38BDF8" stroke-width="1.5"/>
          <text x="298" y="98" fill="#7DD0F0" font-size="8" font-weight="800" text-anchor="middle" font-family="sans-serif">MİN. DİŞ</text>
          <text x="298" y="111" fill="#FFFFFF" font-size="11" font-weight="900" text-anchor="middle" font-family="sans-serif">1.6 mm</text>
          <rect x="256" y="124" width="84" height="32" rx="8" fill="#1E3A8A" stroke="#93C5FD" stroke-width="1.5"/>
          <text x="298" y="138" fill="#BFDBFE" font-size="8" font-weight="800" text-anchor="middle" font-family="sans-serif">KIŞ LASTİĞİ</text>
          <text x="298" y="151" fill="#FFFFFF" font-size="10.5" font-weight="900" text-anchor="middle" font-family="sans-serif">+7°C ALTI</text>
        `,
        onPlan: "",
      };
    }

    case "mt-gosterge-guvenlik": {
      const yan = Math.floor(faz * 3);
      return {
        jest: "ciddi",
        arkaPlan: `
          <rect width="360" height="186" fill="url(#skyNight)"/>
          <rect x="138" y="76" width="204" height="86" rx="14" fill="#0F172A" stroke="#334155" stroke-width="2"/>
          <circle cx="182" cy="112" r="20" fill="#EF4444" opacity="${yan === 0 ? 1 : 0.35}"/>
          <text x="182" y="116" fill="#FFF" font-size="10" font-weight="900" text-anchor="middle" font-family="sans-serif">DUR</text>
          <text x="182" y="148" fill="#FCA5A5" font-size="8.5" font-weight="800" text-anchor="middle" font-family="sans-serif">KIRMIZI</text>
          <circle cx="240" cy="112" r="20" fill="#F59E0B" opacity="${yan === 1 ? 1 : 0.35}"/>
          <text x="240" y="116" fill="#0F172A" font-size="10" font-weight="900" text-anchor="middle" font-family="sans-serif">UYARI</text>
          <text x="240" y="148" fill="#FDE68A" font-size="8.5" font-weight="800" text-anchor="middle" font-family="sans-serif">SARI</text>
          <circle cx="298" cy="112" r="20" fill="#22C55E" opacity="${yan === 2 ? 1 : 0.35}"/>
          <text x="298" y="116" fill="#FFF" font-size="10" font-weight="900" text-anchor="middle" font-family="sans-serif">AKTİF</text>
          <text x="298" y="148" fill="#86EFAC" font-size="8.5" font-weight="800" text-anchor="middle" font-family="sans-serif">YEŞİL</text>
        `,
        onPlan: "",
      };
    }

    // ══════════════════ TRAFİK ADABI (5) ══════════════════
    case "ad-temel-degerler": {
      const kalp = r1(1 + Math.abs(s1) * 0.12);
      return {
        jest: "selam",
        arkaPlan: `
          <rect width="360" height="186" fill="url(#skyGreen)"/>
          <g transform="translate(240,118) scale(${kalp})">
            <path d="M0 16 C-30 -4 -30 -28 -12 -28 C-2 -28 0 -18 0 -18 C0 -18 2 -28 12 -28 C30 -28 30 -4 0 16 Z" fill="#10B981" stroke="#ECFDF5" stroke-width="2.5"/>
          </g>
          <rect x="140" y="146" width="60" height="20" rx="10" fill="#065F46"/>
          <text x="170" y="159" fill="#ECFDF5" font-size="8.5" font-weight="800" text-anchor="middle" font-family="sans-serif">EMPATİ</text>
          <rect x="210" y="146" width="60" height="20" rx="10" fill="#047857"/>
          <text x="240" y="159" fill="#ECFDF5" font-size="8.5" font-weight="800" text-anchor="middle" font-family="sans-serif">SAYGI</text>
          <rect x="280" y="146" width="60" height="20" rx="10" fill="#059669"/>
          <text x="310" y="159" fill="#ECFDF5" font-size="8.5" font-weight="800" text-anchor="middle" font-family="sans-serif">FERAGAT</text>
        `,
        onPlan: "",
      };
    }

    case "ad-ofke-stres": {
      const halka = r1(20 + (s1 * 0.5 + 0.5) * 20);
      return {
        jest: "sakin",
        arkaPlan: `
          <rect width="360" height="186" fill="url(#skyGreen)"/>
          <!-- Sakinleşme nefes halkaları -->
          <circle cx="242" cy="116" r="${r1(halka + 16)}" fill="#34D399" opacity="0.16"/>
          <circle cx="242" cy="116" r="${halka}" fill="#10B981" opacity="0.32"/>
          <circle cx="242" cy="116" r="22" fill="#059669" stroke="#ECFDF5" stroke-width="2"/>
          <text x="242" y="120" fill="#FFFFFF" font-size="9.5" font-weight="900" text-anchor="middle" font-family="sans-serif">NEFES</text>
          <text x="242" y="164" fill="#ECFDF5" font-size="9" font-weight="800" text-anchor="middle" font-family="sans-serif">SAKİN KAL · BEN DİLİ KULLAN</text>
        `,
        onPlan: "",
      };
    }

    case "ad-takip-mesafesi": {
      const say = faz < 0.5 ? "88..." : "89!";
      return {
        jest: "isaret",
        arkaPlan: `
          <rect width="360" height="186" fill="url(#skyGreen)"/>
          <rect x="0" y="122" width="360" height="64" fill="#334155"/>
          <line x1="0" y1="154" x2="360" y2="154" stroke="#F8FAFC" stroke-width="2" stroke-dasharray="14 10"/>
          <line x1="186" y1="128" x2="278" y2="128" stroke="#FDE047" stroke-width="2.5" stroke-dasharray="4 3"/>
          <rect x="208" y="96" width="48" height="22" rx="6" fill="#0F172A" stroke="#FDE047" stroke-width="1.5"/>
          <text x="232" y="111" fill="#FDE047" font-size="11" font-weight="900" text-anchor="middle" font-family="sans-serif">${say}</text>
        `,
        onPlan: yanAraba(166, 152, "#10B981", 0.62) + yanAraba(302, 152, "#38BDF8", 0.62),
      };
    }

    case "ad-alkol-yorgunluk": {
      const dalga = r1(s2 * 4);
      return {
        jest: "ciddi",
        arkaPlan: `
          <rect width="360" height="186" fill="url(#skyNight)"/>
          <rect x="148" y="82" width="90" height="78" rx="12" fill="#7F1D1D" stroke="#F87171" stroke-width="2"/>
          <text x="193" y="114" fill="#FFFFFF" font-size="16" font-weight="900" text-anchor="middle" font-family="sans-serif">0.50</text>
          <text x="193" y="130" fill="#FCA5A5" font-size="8.5" font-weight="800" text-anchor="middle" font-family="sans-serif">HUSUSİ SINIR</text>
          <text x="193" y="148" fill="#FEF08A" font-size="8.5" font-weight="800" text-anchor="middle" font-family="sans-serif">DİĞER: 0.20</text>
          <rect x="252" y="${r1(82 + dalga)}" width="88" height="78" rx="12" fill="#1E3A8A" stroke="#60A5FA" stroke-width="2"/>
          <text x="296" y="${r1(112 + dalga)}" fill="#FDE047" font-size="15" font-weight="900" text-anchor="middle" font-family="sans-serif">4.5 sa</text>
          <text x="296" y="${r1(130 + dalga)}" fill="#DBEAFE" font-size="8.5" font-weight="800" text-anchor="middle" font-family="sans-serif">KESİNTİSİZ MAX</text>
          <text x="296" y="${r1(148 + dalga)}" fill="#93C5FD" font-size="8.5" font-weight="800" text-anchor="middle" font-family="sans-serif">45 dk MOLA</text>
        `,
        onPlan: "",
      };
    }

    case "ad-kaza-davranis":
    default: {
      return {
        jest: "ciddi",
        arkaPlan: `
          <rect width="360" height="186" fill="url(#skyGreen)"/>
          <rect x="0" y="130" width="360" height="56" fill="#334155"/>
          <!-- Tutanak belgesi -->
          <rect x="166" y="76" width="84" height="62" rx="8" fill="#FFFFFF" stroke="#10B981" stroke-width="2"/>
          <rect x="176" y="86" width="64" height="5" rx="2" fill="#059669"/>
          <rect x="176" y="97" width="48" height="4" rx="2" fill="#94A3B8"/>
          <rect x="176" y="106" width="56" height="4" rx="2" fill="#CBD5E1"/>
          <text x="208" y="128" fill="#065F46" font-size="9" font-weight="900" text-anchor="middle" font-family="sans-serif">TUTANAK</text>
          <!-- Reflektör -->
          <polygon points="296,112 318,150 274,150" fill="#EF4444" stroke="#FEF08A" stroke-width="2.5" stroke-linejoin="round"/>
          <polygon points="296,124 307,144 285,144" fill="#334155"/>
        `,
        onPlan: "",
      };
    }
  }
}

/**
 * 32 benzersiz konudan herhangi birinin canlı çizgi film kapak SVG'sini üretir.
 * @param konuId Konu ID'si
 * @param t Animasyon fazı (0..1)
 */
export function konuKapakSvg(konuId: string, t = 0): string {
  const meta = KONU_KAPAK_META[konuId] ?? {
    konuId,
    egitmen: "kemal" as EgitmenId,
    balon1: "Konuyu birlikte",
    balon2: "adım adım öğrenelim!",
    etiket: "SÜRÜCÜ KURSU",
  };
  const egitmen = EGITMENLER[meta.egitmen];
  const { arkaPlan, onPlan, jest } = sahneIcerigi(konuId, t);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${KAPAK_GENISLIK} ${KAPAK_YUKSEKLIK}" width="${KAPAK_GENISLIK}" height="${KAPAK_YUKSEKLIK}">
    <defs>
      <linearGradient id="skyDay" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#38BDF8"/>
        <stop offset="100%" stop-color="#BAE6FD"/>
      </linearGradient>
      <linearGradient id="skyBlue" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#1E40AF"/>
        <stop offset="100%" stop-color="#60A5FA"/>
      </linearGradient>
      <linearGradient id="skySlate" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0F172A"/>
        <stop offset="100%" stop-color="#334155"/>
      </linearGradient>
      <linearGradient id="skyNight" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#020617"/>
        <stop offset="100%" stop-color="#1E293B"/>
      </linearGradient>
      <linearGradient id="skyRed" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#7F1D1D"/>
        <stop offset="100%" stop-color="#B91C1C"/>
      </linearGradient>
      <linearGradient id="skyAmber" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#78350F"/>
        <stop offset="100%" stop-color="#B45309"/>
      </linearGradient>
      <linearGradient id="skyGreen" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#064E3B"/>
        <stop offset="100%" stop-color="#047857"/>
      </linearGradient>
    </defs>

    ${arkaPlan}
    ${onPlan}

    <!-- Sol alt karakter platformu & Eğitmen karakteri -->
    <ellipse cx="66" cy="176" rx="44" ry="8" fill="#000000" opacity="0.26"/>
    ${karakterCiz(meta.egitmen, 66, 174, t, 1.18, jest)}

    <!-- Eğitmen isim bandı -->
    <rect x="14" y="162" width="104" height="19" rx="9.5" fill="#0F172A" fill-opacity="0.88" stroke="${egitmen.renk}" stroke-width="1.3"/>
    <circle cx="24" cy="171.5" r="3.5" fill="${egitmen.renk}"/>
    <text x="33" y="175" fill="#F8FAFC" font-size="9.5" font-weight="800" font-family="sans-serif">${esc(egitmen.ad)}</text>

    <!-- Üst sağ konu rozeti -->
    <rect x="260" y="10" width="90" height="20" rx="10" fill="#0F172A" fill-opacity="0.76"/>
    <text x="305" y="23.2" fill="#F8FAFC" font-size="8.0" font-weight="900" text-anchor="middle" letter-spacing="0.4" font-family="sans-serif">${esc(meta.etiket)}</text>

    <!-- Karakter konuşma balonu -->
    ${konusmaBalonu(86, 10, 168, meta.balon1, meta.balon2, egitmen.renk, "sol")}
  </svg>`;
}

export const KONU_KAPAK_IDS = Object.keys(KONU_KAPAK_META);
