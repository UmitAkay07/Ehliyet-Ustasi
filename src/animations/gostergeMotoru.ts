/**
 * Otantik Araç Gösterge Paneli İkaz Lambaları Vektör Çizici + Levha & Gösterge Avı Kapak Afişi.
 * Saf TypeScript (sıfır runtime import): SvgXml ve Node (test/sharp) uyumlu.
 */

import type { GostergeRenk } from "@/data/gostergeler";

const RENK_HEX: Record<GostergeRenk, { ana: string; parlama: string }> = {
  kirmizi: { ana: "#EF4444", parlama: "#FCA5A5" },
  sari: { ana: "#F59E0B", parlama: "#FDE68A" },
  yesil: { ana: "#22C55E", parlama: "#86EFAC" },
  mavi: { ana: "#3B82F6", parlama: "#93C5FD" },
};

/** Lambanın yalnızca çizimi (96 x 96, zeminsiz) */
export function ikonYolu(id: string, c: string): string {
  switch (id) {
    case "gs-yag":
      // Klasik yağdanlık + damla
      return `
        <path d="M22 50 L28 38 L52 38 L56 42 L74 34 L78 39 L58 55 L26 55 Z" fill="none" stroke="${c}" stroke-width="3.6" stroke-linejoin="round"/>
        <path d="M22 44 L16 40 L20 35 L27 39" fill="none" stroke="${c}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
        <line x1="35" y1="32" x2="47" y2="32" stroke="${c}" stroke-width="3.4" stroke-linecap="round"/>
        <line x1="41" y1="32" x2="41" y2="38" stroke="${c}" stroke-width="3.2"/>
        <path d="M77 45 Q82 53 77 57 Q72 53 77 45 Z" fill="${c}"/>
      `;

    case "gs-hararet":
      // Termometre + 2 su dalgası
      return `
        <line x1="48" y1="22" x2="48" y2="54" stroke="${c}" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="48" cy="56" r="6" fill="${c}"/>
        <line x1="53" y1="28" x2="62" y2="28" stroke="${c}" stroke-width="3" stroke-linecap="round"/>
        <line x1="53" y1="36" x2="62" y2="36" stroke="${c}" stroke-width="3" stroke-linecap="round"/>
        <line x1="53" y1="44" x2="62" y2="44" stroke="${c}" stroke-width="3" stroke-linecap="round"/>
        <path d="M20 62 Q28 57 36 62 Q48 67 60 62 Q68 57 76 62" fill="none" stroke="${c}" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M24 70 Q36 65 48 70 Q60 75 72 70" fill="none" stroke="${c}" stroke-width="3.2" stroke-linecap="round"/>
      `;

    case "gs-aku":
      // 12V akü kutusu + (-) ve (+)
      return `
        <rect x="20" y="34" width="56" height="36" rx="4" fill="none" stroke="${c}" stroke-width="3.8"/>
        <rect x="28" y="27" width="11" height="7" rx="1.5" fill="${c}"/>
        <rect x="57" y="27" width="11" height="7" rx="1.5" fill="${c}"/>
        <line x1="28" y1="52" x2="40" y2="52" stroke="${c}" stroke-width="3.6" stroke-linecap="round"/>
        <line x1="56" y1="52" x2="68" y2="52" stroke="${c}" stroke-width="3.6" stroke-linecap="round"/>
        <line x1="62" y1="46" x2="62" y2="58" stroke="${c}" stroke-width="3.6" stroke-linecap="round"/>
      `;

    case "gs-fren":
      // Ünlemli daire + iki yanda fren pabucu yayı
      return `
        <circle cx="48" cy="48" r="21" fill="none" stroke="${c}" stroke-width="4"/>
        <path d="M22 30 A30 30 0 0 0 22 66" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>
        <path d="M74 30 A30 30 0 0 1 74 66" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>
        <line x1="48" y1="36" x2="48" y2="51" stroke="${c}" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="48" cy="59" r="2.8" fill="${c}"/>
      `;

    case "gs-kemer":
      // Koltukta oturan yolcu + çapraz emniyet kemeri
      return `
        <circle cx="52" cy="25" r="7" fill="${c}"/>
        <path d="M36 68 L36 42 Q36 35 44 35 L58 35 Q64 35 64 43 L64 68" fill="none" stroke="${c}" stroke-width="3.6" stroke-linecap="round"/>
        <line x1="34" y1="68" x2="66" y2="68" stroke="${c}" stroke-width="3.6" stroke-linecap="round"/>
        <line x1="39" y1="38" x2="62" y2="62" stroke="${c}" stroke-width="5.2" stroke-linecap="round"/>
      `;

    case "gs-airbag":
      // Oturan kişi + şişen hava yastığı dairesi
      return `
        <circle cx="58" cy="26" r="6.5" fill="${c}"/>
        <path d="M56 36 L48 56 L66 56 L70 70" fill="none" stroke="${c}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="33" cy="44" r="13" fill="none" stroke="${c}" stroke-width="3.8"/>
      `;

    case "gs-kapi":
      // Üstten araç + açık iki yan kapı
      return `
        <rect x="36" y="22" width="24" height="52" rx="7" fill="none" stroke="${c}" stroke-width="3.6"/>
        <line x1="36" y1="38" x2="20" y2="50" stroke="${c}" stroke-width="4" stroke-linecap="round"/>
        <line x1="60" y1="38" x2="76" y2="50" stroke="${c}" stroke-width="4" stroke-linecap="round"/>
        <rect x="41" y="29" width="14" height="8" rx="2" fill="${c}" opacity="0.5"/>
      `;

    case "gs-motor":
      // Check Engine motor bloğu silueti
      return `
        <path d="M26 38 H34 L38 32 H60 L64 38 H72 V60 H64 L58 66 H38 L32 60 H26 Z" fill="none" stroke="${c}" stroke-width="3.6" stroke-linejoin="round"/>
        <line x1="42" y1="24" x2="56" y2="24" stroke="${c}" stroke-width="3.8" stroke-linecap="round"/>
        <line x1="49" y1="24" x2="49" y2="32" stroke="${c}" stroke-width="3.8"/>
        <line x1="18" y1="42" x2="18" y2="56" stroke="${c}" stroke-width="3.8" stroke-linecap="round"/>
        <line x1="18" y1="49" x2="26" y2="49" stroke="${c}" stroke-width="3.6"/>
        <line x1="72" y1="49" x2="78" y2="49" stroke="${c}" stroke-width="3.6"/>
        <line x1="78" y1="42" x2="78" y2="58" stroke="${c}" stroke-width="3.8" stroke-linecap="round"/>
      `;

    case "gs-abs":
      return `
        <circle cx="48" cy="48" r="22" fill="none" stroke="${c}" stroke-width="3.6"/>
        <path d="M21 30 A31 31 0 0 0 21 66" fill="none" stroke="${c}" stroke-width="3.6" stroke-linecap="round"/>
        <path d="M75 30 A31 31 0 0 1 75 66" fill="none" stroke="${c}" stroke-width="3.6" stroke-linecap="round"/>
        <text x="48" y="54" fill="${c}" font-size="16" font-weight="900" text-anchor="middle" font-family="sans-serif">ABS</text>
      `;

    case "gs-esp":
      // Kayan araba + S şeklinde lastik izleri
      return `
        <rect x="33" y="22" width="30" height="20" rx="5" fill="none" stroke="${c}" stroke-width="3.4"/>
        <rect x="37" y="42" width="6" height="5" rx="1" fill="${c}"/>
        <rect x="53" y="42" width="6" height="5" rx="1" fill="${c}"/>
        <path d="M39 50 Q31 58 41 64 Q49 69 40 75" fill="none" stroke="${c}" stroke-width="3.4" stroke-linecap="round"/>
        <path d="M56 50 Q48 58 58 64 Q66 69 57 75" fill="none" stroke="${c}" stroke-width="3.4" stroke-linecap="round"/>
      `;

    case "gs-tpms":
      // Lastik kesiti + içinde ünlem
      return `
        <path d="M32 28 C22 36 22 60 32 68 H64 C74 60 74 36 64 28" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>
        <line x1="30" y1="68" x2="66" y2="68" stroke="${c}" stroke-width="4.5" stroke-dasharray="5 4"/>
        <line x1="48" y1="34" x2="48" y2="50" stroke="${c}" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="48" cy="58" r="2.8" fill="${c}"/>
      `;

    case "gs-kizdirma":
      // Dizel kızdırma bujisi spiral yay
      return `
        <path d="M22 58 H32 C39 58 39 36 33 36 C27 36 28 58 41 58 C51 58 51 36 45 36 C39 36 40 58 53 58 C63 58 63 36 57 36 C51 36 52 58 66 58 H75" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      `;

    case "gs-yakit":
      // Akaryakıt pompası
      return `
        <rect x="28" y="24" width="28" height="46" rx="4" fill="none" stroke="${c}" stroke-width="3.8"/>
        <rect x="34" y="31" width="16" height="12" rx="2" fill="${c}"/>
        <line x1="24" y1="70" x2="60" y2="70" stroke="${c}" stroke-width="4" stroke-linecap="round"/>
        <path d="M56 36 H64 V58 Q64 64 69 64 Q74 64 74 58 V36 L67 28" fill="none" stroke="${c}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
      `;

    case "gs-arka-sis":
      // Sağ yönlü sis farı + dalgalı sis çizgisi
      return `
        <path d="M30 30 Q48 30 48 48 Q48 66 30 66 Z" fill="none" stroke="${c}" stroke-width="3.8" stroke-linejoin="round"/>
        <line x1="54" y1="36" x2="74" y2="36" stroke="${c}" stroke-width="3.4" stroke-linecap="round"/>
        <line x1="54" y1="48" x2="74" y2="48" stroke="${c}" stroke-width="3.4" stroke-linecap="round"/>
        <line x1="54" y1="60" x2="74" y2="60" stroke="${c}" stroke-width="3.4" stroke-linecap="round"/>
        <path d="M63 29 Q59 38 64 48 Q69 58 63 67" fill="none" stroke="${c}" stroke-width="3.2" stroke-linecap="round"/>
      `;

    case "gs-rezistans":
      // Dikdörtgen arka cam + 3 ısı dalgası oku
      return `
        <rect x="20" y="30" width="56" height="36" rx="4" fill="none" stroke="${c}" stroke-width="3.8"/>
        <path d="M35 60 Q31 52 35 46 Q39 40 35 35" fill="none" stroke="${c}" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M48 60 Q44 52 48 46 Q52 40 48 35" fill="none" stroke="${c}" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M61 60 Q57 52 61 46 Q65 40 61 35" fill="none" stroke="${c}" stroke-width="3.2" stroke-linecap="round"/>
      `;

    case "gs-silecek":
      // Ön cam + fıskiye yayı
      return `
        <path d="M22 62 Q48 48 74 62 L66 32 Q48 22 30 32 Z" fill="none" stroke="${c}" stroke-width="3.6" stroke-linejoin="round"/>
        <line x1="48" y1="62" x2="48" y2="44" stroke="${c}" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M48 42 Q40 32 34 38 M48 42 Q56 32 62 38" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" stroke-dasharray="3 4"/>
      `;

    case "gs-balata":
      // Daire + iki yanda kesik balata çizgileri
      return `
        <circle cx="48" cy="48" r="20" fill="none" stroke="${c}" stroke-width="4"/>
        <path d="M22 30 A30 30 0 0 0 22 66" fill="none" stroke="${c}" stroke-width="4.2" stroke-dasharray="7 6" stroke-linecap="round"/>
        <path d="M74 30 A30 30 0 0 1 74 66" fill="none" stroke="${c}" stroke-width="4.2" stroke-dasharray="7 6" stroke-linecap="round"/>
      `;

    case "gs-kisa-far":
      // Sol yönlü aşağı eğik huzmeler (kısa far)
      return `
        <path d="M64 30 Q44 30 44 48 Q44 66 64 66 Z" fill="none" stroke="${c}" stroke-width="3.8" stroke-linejoin="round"/>
        <line x1="38" y1="36" x2="20" y2="43" stroke="${c}" stroke-width="3.5" stroke-linecap="round"/>
        <line x1="38" y1="48" x2="20" y2="55" stroke="${c}" stroke-width="3.5" stroke-linecap="round"/>
        <line x1="38" y1="60" x2="20" y2="67" stroke="${c}" stroke-width="3.5" stroke-linecap="round"/>
      `;

    case "gs-uzun-far":
      // Sol yönlü yatay düz uzun huzmeler (mavi)
      return `
        <path d="M64 30 Q44 30 44 48 Q44 66 64 66 Z" fill="none" stroke="${c}" stroke-width="3.8" stroke-linejoin="round"/>
        <line x1="38" y1="36" x2="18" y2="36" stroke="${c}" stroke-width="3.6" stroke-linecap="round"/>
        <line x1="38" y1="48" x2="18" y2="48" stroke="${c}" stroke-width="3.6" stroke-linecap="round"/>
        <line x1="38" y1="60" x2="18" y2="60" stroke="${c}" stroke-width="3.6" stroke-linecap="round"/>
      `;

    case "gs-on-sis":
      // Sol yönlü eğik huzme + dikey dalgalı sis
      return `
        <path d="M66 30 Q48 30 48 48 Q48 66 66 66 Z" fill="none" stroke="${c}" stroke-width="3.8" stroke-linejoin="round"/>
        <line x1="42" y1="37" x2="20" y2="44" stroke="${c}" stroke-width="3.4" stroke-linecap="round"/>
        <line x1="42" y1="49" x2="20" y2="56" stroke="${c}" stroke-width="3.4" stroke-linecap="round"/>
        <line x1="42" y1="61" x2="20" y2="68" stroke="${c}" stroke-width="3.4" stroke-linecap="round"/>
        <path d="M33 30 Q29 40 34 50 Q39 60 33 70" fill="none" stroke="${c}" stroke-width="3.2" stroke-linecap="round"/>
      `;

    case "gs-sinyal":
      // Çift yönlü yeşil sinyal okları
      return `
        <polygon points="18,48 36,34 36,42 44,42 44,54 36,54 36,62" fill="${c}"/>
        <polygon points="78,48 60,34 60,42 52,42 52,54 60,54 60,62" fill="${c}"/>
      `;

    case "gs-park":
    default:
      // İki ters far + ışınlar
      return `
        <path d="M42 36 Q32 36 32 48 Q32 60 42 60 Z" fill="none" stroke="${c}" stroke-width="3.4"/>
        <path d="M54 36 Q64 36 64 48 Q64 60 54 60 Z" fill="none" stroke="${c}" stroke-width="3.4"/>
        <line x1="26" y1="42" x2="17" y2="39" stroke="${c}" stroke-width="3.2" stroke-linecap="round"/>
        <line x1="26" y1="48" x2="16" y2="48" stroke="${c}" stroke-width="3.2" stroke-linecap="round"/>
        <line x1="26" y1="54" x2="17" y2="57" stroke="${c}" stroke-width="3.2" stroke-linecap="round"/>
        <line x1="70" y1="42" x2="79" y2="39" stroke="${c}" stroke-width="3.2" stroke-linecap="round"/>
        <line x1="70" y1="48" x2="80" y2="48" stroke="${c}" stroke-width="3.2" stroke-linecap="round"/>
        <line x1="70" y1="54" x2="79" y2="57" stroke="${c}" stroke-width="3.2" stroke-linecap="round"/>
      `;
  }
}

/** Otantik araç gösterge paneli yuvarlak kadran çerçevesi içinde ışıklı sembol SVG */
export function gostergeSvg(id: string, renk: GostergeRenk, boyut = 108): string {
  const { ana, parlama } = RENK_HEX[renk];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="${boyut}" height="${boyut}">
    <defs>
      <radialGradient id="gGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="${ana}" stop-opacity="0.28"/>
        <stop offset="70%" stop-color="${ana}" stop-opacity="0.06"/>
        <stop offset="100%" stop-color="#0B0F17" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <circle cx="48" cy="48" r="45" fill="#0D121B" stroke="#263042" stroke-width="3"/>
    <circle cx="48" cy="48" r="40" fill="url(#gGlow)" stroke="${ana}" stroke-opacity="0.35" stroke-width="1.5"/>
    <g opacity="0.22">${ikonYolu(id, parlama)}</g>
    ${ikonYolu(id, ana)}
  </svg>`;
}

/** Levha ve Gösterge Avı açılış ekranı için konseptle %100 uyumlu çizgi film afişi */
export function avKapakSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 156" width="360" height="156">
    <defs>
      <linearGradient id="avBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#0F172A"/>
        <stop offset="55%" stop-color="#1E293B"/>
        <stop offset="100%" stop-color="#0F2942"/>
      </linearGradient>
    </defs>
    <rect width="360" height="156" fill="url(#avBg)"/>
    <!-- Dekoratif parıltılar -->
    <circle cx="62" cy="44" r="48" fill="#38BDF8" opacity="0.1"/>
    <circle cx="302" cy="112" r="54" fill="#F59E0B" opacity="0.1"/>

    <!-- Sol: Üçgen + Sekizgen DUR levhası -->
    <g transform="translate(52,82)">
      <polygon points="0,-34 30,20 -30,20" fill="#FFFFFF" stroke="#EF4444" stroke-width="5" stroke-linejoin="round"/>
      <line x1="0" y1="-15" x2="0" y2="4" stroke="#0F172A" stroke-width="5" stroke-linecap="round"/>
      <circle cx="0" cy="12" r="3" fill="#0F172A"/>
    </g>
    <g transform="translate(106,104)">
      <polygon points="-14,-24 14,-24 24,-14 24,14 14,24 -14,24 -24,14 -24,-14" fill="#DC2626" stroke="#FFFFFF" stroke-width="2.5"/>
      <text x="0" y="5" fill="#FFFFFF" font-size="13" font-weight="900" text-anchor="middle" font-family="sans-serif">DUR</text>
    </g>

    <!-- Orta: 60 sn Kronometre Rozeti -->
    <g transform="translate(180,78)">
      <circle cx="0" cy="0" r="40" fill="#0B1120" stroke="#7DD0F0" stroke-width="3.5"/>
      <rect x="-8" y="-47" width="16" height="6" rx="3" fill="#7DD0F0"/>
      <text x="0" y="4" fill="#FFFFFF" font-size="24" font-weight="900" text-anchor="middle" font-family="sans-serif">60</text>
      <text x="0" y="20" fill="#7DD0F0" font-size="9.5" font-weight="800" text-anchor="middle" font-family="sans-serif">SANİYE</text>
    </g>

    <!-- Sağ: İki Gösterge Kadranı (Yağ + Uzun Far) -->
    <g transform="translate(264,62)">
      <circle cx="0" cy="0" r="24" fill="#0D121B" stroke="#EF4444" stroke-width="2.5"/>
      <path d="M-11 4 L-7 -4 L5 -4 L7 -1 L15 -6 L17 -3 L7 7 L-9 7 Z" fill="none" stroke="#EF4444" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="16" cy="4" r="2" fill="#EF4444"/>
    </g>
    <g transform="translate(310,104)">
      <circle cx="0" cy="0" r="22" fill="#0D121B" stroke="#3B82F6" stroke-width="2.5"/>
      <path d="M7 -9 Q-3 -9 -3 0 Q-3 9 7 9 Z" fill="none" stroke="#3B82F6" stroke-width="2.2"/>
      <line x1="-6" y1="-5" x2="-15" y2="-5" stroke="#3B82F6" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="-6" y1="0" x2="-15" y2="0" stroke="#3B82F6" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="-6" y1="5" x2="-15" y2="5" stroke="#3B82F6" stroke-width="2.2" stroke-linecap="round"/>
    </g>

    <!-- Alt şerit -->
    <rect x="63" y="130" width="234" height="18" rx="9" fill="#0B1120" fill-opacity="0.82"/>
    <text x="180" y="142.2" fill="#E2E8F0" font-size="8.4" font-weight="800" text-anchor="middle" font-family="sans-serif">3 CAN · KOMBO ÇARPANI · +3 SN BONUS</text>
  </svg>`;
}
