/**
 * Konu anlatımlarındaki resimli bilgi kartları (saf). Her madde küçük bir çizim (192 x 144) ile gerçek metinden oluşur;
 * metinleri uygulama yazar, böylece yazı boyutu ayarına uyar ve taşmaz.
 */
import { tasit } from "./cizim/araclar.ts";
import { RENK, agac, asfaltDokusu, cim, cizgi, yolOku } from "./cizim/cevre.ts";
import { gecisli, n, ton, yazi, yuvarlakGecis } from "./cizim/film.ts";
import { AYAKTA, EGITMEN_YUZU, KISI, basOn, basYan, egitmenBustu, eller, insanOn, insanYan, kuklaCiz, uzuv } from "./cizim/insan.ts";
import { levhaIci } from "./cizim/levhalar.ts";
import { agacYan, gokyuzu, gunes, levhaDiregi, sehir, tepeler, yanTasit, yolYan } from "./cizim/yan.ts";
import type { GunHali, YanTur } from "./cizim/yan.ts";
import { ikonYolu } from "./gostergeMotoru.ts";

export interface BilgiOgesi {
  baslik: string;
  metin: string;
  renk: string;
  /** 192 x 144 çizim (<svg> içeriği) */
  cizim: string;
}
export interface BilgiBolumu {
  /** 1: çizim solda, metin sağda; 2-3: yan yana kutular */
  sutun: 1 | 2 | 3;
  ogeler: BilgiOgesi[];
}
export interface KonuBilgisi {
  bolumler: BilgiBolumu[];
  /** Tam genişlikte tek çizim */
  sahne?: { w: number; h: number; cizim: string };
  not?: string;
}

const [K, S, Y, M, T, P] = ["#D8342B", "#C97A0A", "#1E9E5A", "#2F6FD6", "#0E8F88", "#7A5AD0"];
const KOYU = "#14181D";
const B = "#FFFFFF";

const oge = (baslik: string, metin: string, renk: string, cizim: string): BilgiOgesi => ({ baslik, metin, renk, cizim });

// ---------------- Ortak zeminler ----------------

/** Pastel zemin ve yumuşak yer gölgesi */
const zemin = (renk: string, yer = 0): string =>
  `<defs>${gecisli("zb", "d", [[0, ton(renk, 0.78)], [1, ton(renk, 0.56)]])}</defs><rect width="192" height="144" fill="url(#zb)"/>` + (yer ? `<rect y="${yer}" width="192" height="${144 - yer}" fill="${ton(renk, 0.42)}"/>` : "");
const yerlestir = (ic: string, x: number, y: number, s = 1, a = 0): string => `<g transform="translate(${n(x)} ${n(y)})${a ? ` rotate(${n(a)})` : ""} scale(${n(s)})">${ic}</g>`;
/** Aynı çizimde birden çok taşıt varken renk geçişlerinin kimliği karışmasın */
const ayir = (svg: string, on: string): string => svg.replace(/\bid="([^"]+)"/g, `id="${on}$1"`).replace(/url\(#([^)]+)\)/g, `url(#${on}$1)`);
const yanArac = (tur: YanTur, renk: string, x: number, y: number, s: number, ters = false): string =>
  `<g transform="translate(${n(x)} ${n(y)}) scale(${n(ters ? -s : s)} ${n(s)})">${ayir(yanTasit(tur, renk).svg, `v${Math.round(x)}_`)}</g>`;
const ustArac = (renk: string, x: number, y: number, a = 0, boy = 62, tur: "otomobil" | "ambulans" | "kamyon" = "otomobil"): string =>
  yerlestir(ayir(tasit(tur, renk, boy, boy * 0.54).svg, `u${Math.round(x)}${Math.round(y)}_`), x, y, 1, a);
const yolSahnesi = (hal: GunHali, kent: boolean, tohum = 3): string =>
  gokyuzu(192, 84, hal) + (kent ? sehir(192, 86, hal, tohum) : tepeler(192, 86, hal)) + yolYan(192, 84, 104, 40, hal);
const carpi = (x: number, y: number, r: number): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${K}" stroke="${B}" stroke-width="${n(r * 0.18)}"/><path d="M${n(x - r * 0.4)} ${n(y - r * 0.4)}L${n(x + r * 0.4)} ${n(y + r * 0.4)}M${n(x + r * 0.4)} ${n(y - r * 0.4)}L${n(x - r * 0.4)} ${n(y + r * 0.4)}" stroke="${B}" stroke-width="${n(r * 0.26)}" stroke-linecap="round"/>`;
const tik = (x: number, y: number, r: number): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${Y}" stroke="${B}" stroke-width="${n(r * 0.18)}"/><path d="M${n(x - r * 0.42)} ${n(y + r * 0.04)}L${n(x - r * 0.1)} ${n(y + r * 0.36)}L${n(x + r * 0.45)} ${n(y - r * 0.32)}" stroke="${B}" stroke-width="${n(r * 0.27)}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
const kalp = (x: number, y: number, s: number, renk = K): string =>
  yerlestir(`<path d="M0 26C-34 4 -30 -24 -13 -24Q-3 -24 0 -13Q3 -24 13 -24C30 -24 34 4 0 26Z" fill="${renk}"/><path d="M-20 -10Q-19 -17 -12 -18" stroke="${B}" stroke-opacity="0.6" stroke-width="4" fill="none" stroke-linecap="round"/>`, x, y, s);
const telefon = (x: number, y: number, s: number, yaziIc: string): string =>
  yerlestir(`<rect x="-25" y="-47" width="54" height="98" rx="10" fill="#000000" opacity="0.18"/><rect x="-28" y="-50" width="56" height="100" rx="10" fill="#1B2026"/><rect x="-24" y="-43" width="48" height="84" rx="4" fill="#EAF2F6"/><rect x="-24" y="-43" width="48" height="26" rx="4" fill="${K}"/>${yazi(0, -24, yaziIc, 19, B)}<circle cx="-11" cy="-2" r="5" fill="#C4D3DB"/><circle cx="0" cy="-2" r="5" fill="#C4D3DB"/><circle cx="11" cy="-2" r="5" fill="#C4D3DB"/><circle cx="-11" cy="11" r="5" fill="#C4D3DB"/><circle cx="0" cy="11" r="5" fill="#C4D3DB"/><circle cx="11" cy="11" r="5" fill="#C4D3DB"/><circle cx="0" cy="29" r="8" fill="${Y}"/><rect x="-7" y="44" width="14" height="2" rx="1" fill="#59636D"/>`, x, y, s);
const reflektor = (x: number, y: number, s: number): string =>
  yerlestir(`<ellipse cx="0" cy="25" rx="34" ry="4" fill="#000000" opacity="0.25"/><path d="M-26 24H26" stroke="#59636D" stroke-width="4" stroke-linecap="round"/><path d="M0 -28L30 21H-30Z" fill="${K}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M0 -15L18.6 14.6H-18.6Z" fill="${B}" stroke="${B}" stroke-width="3" stroke-linejoin="round"/><path d="M0 -26L26 18" stroke="#FFFFFF" stroke-opacity="0.35" stroke-width="2"/>`, x, y, s);

// ---------------- Levhalar ----------------

const hizLevhasi = (v: string): string => `<circle r="10" fill="#D8282F"/><circle r="7.7" fill="#FFFFFF"/>${yazi(0, v.length > 2 ? 2.7 : 3.4, v, v.length > 2 ? 7.4 : 9.6, "#14181D")}`;
const parkLevhasi = `<rect x="-9.6" y="-9.6" width="19.2" height="19.2" rx="1.8" fill="#FFFFFF"/><rect x="-8.9" y="-8.9" width="17.8" height="17.8" rx="1.3" fill="#1F5FBF"/><path d="M-3.2 6V-6H1Q5 -6 5 -2.2Q5 1.6 1 1.6H-3.2" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linejoin="round"/>`;
const mecburiLevha = `<circle r="10" fill="#FFFFFF"/><circle r="9.2" fill="#1F5FBF"/><path d="M-5.6 4.6H-1Q1.6 4.6 1.6 2V-2" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linejoin="round" transform="translate(-0.4 0)"/><path d="M1.2 -6.8L5 -1.6H-2.6Z" fill="#FFFFFF"/>`;
const hizSahnesi = (v: string[], hal: GunHali, kent: boolean, tur: YanTur, renk: string, ek = "", tohum = 3): string =>
  yolSahnesi(hal, kent, tohum) + ek + v.map((s, i) => levhaDiregi(150 - i * 44, 104, hizLevhasi(s), v.length > 1 ? 20 : 25, 56)).join("") + yanArac(tur, renk, v.length > 1 ? 52 : 62, 131, v.length > 1 ? 0.72 : 0.82);
const levhaKutusu = (renk: string, ic: string): string => zemin(renk) + `<g transform="translate(99 78) scale(4.7)" opacity="0.16">${ic.replace(/#[0-9A-Fa-f]{6}/g, "#000000")}</g>` + yerlestir(ic, 96, 72, 4.7);

// ---------------- Yol çizgileri ----------------

const cizgiSahnesi = (cizgiler: string, araclar: string): string =>
  `<rect width="192" height="144" fill="${RENK.asfalt}"/>` + asfaltDokusu(0, 0, 192, 144, 1, 5) + cizgi(0, 10, 192, 10, RENK.cizgi, 3) + cizgi(0, 134, 192, 134, RENK.cizgi, 3) + cizgiler + araclar;
const okYolu = (d: string, renk: string): string => `<path d="${d}" fill="none" stroke="#000000" stroke-opacity="0.3" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${renk}" stroke-width="5.4" stroke-linecap="round" stroke-linejoin="round"/>`;

// ---------------- Belgeler ----------------

const kagit = (x: number, y: number, w: number, h: number, renk: string, baslik: string, ic: string): string =>
  `<rect x="${x + 4}" y="${y + 5}" width="${w}" height="${h}" rx="7" fill="#000000" opacity="0.18"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="#FBFCFD"/><path d="M${x} ${y + 26}V${y + 7}Q${x} ${y} ${x + 7} ${y}H${x + w - 7}Q${x + w} ${y} ${x + w} ${y + 7}V${y + 26}Z" fill="${renk}"/>${yazi(x + 12, y + 18, baslik, 12.5, B, "start")}${ic}`;
const satirlar = (x: number, y: number, boylar: number[], ara = 12): string => boylar.map((b, i) => `<rect x="${x}" y="${y + i * ara}" width="${b}" height="5" rx="2.5" fill="#B8C4CE"/>`).join("");
const ehliyet = (x: number, y: number): string =>
  kagit(x, y, 138, 90, "#C9607A", "SÜRÜCÜ BELGESİ", `<rect x="${x + 10}" y="${y + 34}" width="38" height="46" rx="4" fill="#CFE3EA"/>${yerlestir(basOn(EGITMEN_YUZU.deniz), x + 29, y + 58, 0.62)}<path d="M${x + 13} ${y + 80}Q${x + 13} ${y + 71} ${x + 29} ${y + 71}Q${x + 45} ${y + 71} ${x + 45} ${y + 80}Z" fill="#1F9D74"/>${satirlar(x + 58, y + 38, [58, 44, 36])}${yazi(x + 116, y + 82, "B", 22, "#A83E59")}`);

// ---------------- İlk yardım ----------------

const YATAN = { kalca: [0, -47], omuz: [0, -77], bas: 0, elOn: [-3, -48], elArka: [-3, -49], bilekOn: [-2, -4], bilekArka: [-1, -4], ayakOn: 8, ayakArka: 14 } as const;
const yatan = (x: number, y: number, s: number, bas = 0): string => yerlestir(kuklaCiz(KISI.hasta, { ...YATAN, bas }, "kapali"), x, y - 8.4 * s, s, -90);
const basiYapan = (x: number, y: number, s: number): string =>
  `<g transform="translate(${n(x)} ${n(y)}) scale(${n(-s)} ${n(s)})">${kuklaCiz(KISI.ilkYardimci, { kalca: [-19, -24], omuz: [0, -46], bas: 24, elOn: [0, -17], elArka: [1.6, -17.6], bilekOn: [-33, -8.6], bilekArka: [-31, -8.6], ayakOn: 62, ayakArka: 62 }, "acik", -1)}</g>`;
const tydSahnesi = (renk: string): string => zemin(renk, 112) + `<ellipse cx="98" cy="129" rx="84" ry="5" fill="#000000" opacity="0.18"/>` + basiYapan(82, 126, 1.36) + yatan(176, 128, 1.5);
/** Yakından yatan baş; yüz yukarı bakar */
const yakinBas = (geri: number): string =>
  yerlestir(`<path d="M-14 -4Q-9 8 -14 40H14Q15 14 7 -3Z" fill="${KISI.hasta.ust}"/>` + yerlestir(basYan(KISI.hasta, "kapali"), 0, 0, 1, geri), 96, 100, 3.3, -90);

const damar = (renk: string, icerik: string): string =>
  zemin("#E0B08C") + `<path d="M0 74H84Q90 74 91 80L96 96L101 80Q102 74 108 74H192V144H0Z" fill="#E9B894"/><path d="M0 74H84Q90 74 91 80L96 96L101 80Q102 74 108 74H192V84H112Q106 84 104 90L99 104H93L88 90Q86 84 80 84H0Z" fill="#D9976F"/>` +
  `<defs>${gecisli("dm", "d", [[0, ton(renk, 0.3)], [0.5, renk], [1, ton(renk, -0.3)]])}</defs>` + icerik;
const damla = (x: number, y: number, r: number, renk: string, a = 0): string => `<path transform="translate(${n(x)} ${n(y)}) rotate(${a}) scale(${n(r / 10)})" d="M0 -14Q9 -2 9 4A9 9 0 0 1 -9 4Q-9 -2 0 -14Z" fill="${renk}"/><circle cx="${n(x - r * 0.3)}" cy="${n(y + r * 0.3)}" r="${n(r * 0.22)}" fill="#FFFFFF" opacity="0.5"/>`;

const kemik = (x0: number, y0: number, x1: number, y1: number, en: number): string => {
  const a = (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI;
  const L = Math.hypot(x1 - x0, y1 - y0);
  return `<g transform="translate(${n(x0)} ${n(y0)}) rotate(${n(a)})"><path d="M0 ${n(-en * 0.9)}Q${n(L * 0.12)} ${n(-en * 0.5)} ${n(L * 0.5)} ${n(-en * 0.5)}T${n(L)} ${n(-en * 0.9)}V${n(en * 0.9)}Q${n(L * 0.88)} ${n(en * 0.5)} ${n(L * 0.5)} ${n(en * 0.5)}T0 ${n(en * 0.9)}Z" fill="#F6EFDD" stroke="#CDBE9A" stroke-width="1.6"/><circle cx="0" cy="${n(-en * 0.55)}" r="${n(en * 0.62)}" fill="#F6EFDD" stroke="#CDBE9A" stroke-width="1.6"/><circle cx="0" cy="${n(en * 0.55)}" r="${n(en * 0.62)}" fill="#F6EFDD" stroke="#CDBE9A" stroke-width="1.6"/><path d="M${n(en * 0.2)} ${n(-en * 0.3)}H${n(L * 0.9)}" stroke="#FFFFFF" stroke-width="${n(en * 0.3)}" stroke-linecap="round" opacity="0.9"/></g>`;
};

// ---------------- Lastik, egzoz, göstergeler ----------------

/** Lastiğin önden kesiti; `h`: hava basıncı -1 (düşük), 0, 1 (yüksek) */
function lastikKesiti(h: -1 | 0 | 1): string {
  const renk = h === 0 ? Y : h < 0 ? K : S;
  const yan = h < 0 ? 66 : h > 0 ? 52 : 57;
  const taban = h > 0 ? "Q96 126 140 112" : h < 0 ? "Q96 110 144 118" : "L142 118";
  const alt = h > 0 ? 112 : 118;
  const x0 = h > 0 ? 52 : h < 0 ? 48 : 50;
  const govde = `M62 30Q${96 - yan} 44 ${96 - yan} 78Q${96 - yan} 106 ${x0} ${alt}${taban}Q${96 + yan} 106 ${96 + yan} 78Q${96 + yan} 44 130 30Z`;
  const disler = [60, 74, 88, 104, 118, 132].map((x) => `<path d="M${x} ${h > 0 ? 100 : 104}V${h > 0 ? n(112 + 7 * (1 - ((x - 96) / 44) ** 2)) : 117}" stroke="#0C0E11" stroke-width="3.4"/>`).join("");
  const iz = h < 0 ? `<path d="M46 121H70M122 121H146" stroke="${K}" stroke-width="7" stroke-linecap="round"/>` : h > 0 ? `<path d="M78 122H114" stroke="${K}" stroke-width="7" stroke-linecap="round"/>` : `<path d="M52 121H140" stroke="${Y}" stroke-width="7" stroke-linecap="round"/>`;
  return (
    zemin(renk) + `<rect y="121" width="192" height="23" fill="#4B525B"/>` + `<path d="${govde}" fill="#24282E"/><path d="M66 36Q${108 - yan} 50 ${107 - yan} 78" stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="5" fill="none" stroke-linecap="round"/>` + disler +
    `<path d="M62 30H130L122 62Q96 70 70 62Z" fill="#C9D0D6"/><path d="M62 30H130L128 38H64Z" fill="#EEF1F3"/><path d="M70 62Q96 70 122 62L120 68Q96 76 72 68Z" fill="#8D969F"/>` +
    `<g stroke="#7DD0F0" stroke-width="3.6" stroke-linecap="round" fill="none">${h < 0 ? `<path d="M96 78V88M91 84L96 89L101 84"/>` : h > 0 ? `<path d="M96 76V104M89 98L96 105L103 98M84 84H62M68 78L61 84L68 90M108 84H130M124 78L131 84L124 90"/>` : `<path d="M96 77V96M90 91L96 97L102 91M86 86H74M106 86H118"/>`}</g>` + iz
  );
}

const egzoz = (duman: string, koyu: string): string => {
  const puf = [[52, 108, 9, 0.95], [38, 100, 13, 0.85], [22, 88, 17, 0.7], [8, 68, 21, 0.5], [26, 62, 15, 0.42]];
  return (
    gokyuzu(192, 104, "bulutlu") + tepeler(192, 106, "bulutlu") + `<rect y="104" width="192" height="40" fill="#4B525B"/><path d="M0 134H192" stroke="${RENK.cizgi}" stroke-width="3" stroke-dasharray="22 14"/>` +
    puf.map(([x, y, r, o]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${duman}" opacity="${o}"/><circle cx="${n(x + r * 0.3)}" cy="${n(y + r * 0.35)}" r="${n(r * 0.6)}" fill="${koyu}" opacity="${n(o * 0.5)}"/>`).join("") +
    yanArac("otomobil", "#C9D2DA", 148, 124, 1.45) + `<rect x="58" y="113" width="14" height="5" rx="2" fill="#7C858E"/><rect x="57" y="113" width="4" height="5" rx="1.6" fill="#22262B"/>`
  );
};

const gosterge = (idler: string[], renk: string, isik: string): string =>
  `<defs>${gecisli("pn", "d", [[0, "#222931"], [1, "#0F1216"]])}${yuvarlakGecis("gp", [[0, isik, 0.34], [1, isik, 0]])}</defs><rect width="192" height="144" fill="url(#pn)"/>` +
  idler.map((id, i) => {
    const [x, y] = [[52, 42], [140, 42], [52, 104], [140, 104]][i];
    return `<circle cx="${x}" cy="${y}" r="38" fill="url(#gp)"/><g transform="translate(${x - 31} ${y - 31}) scale(0.645)">${ikonYolu(id, renk)}</g>`;
  }).join("");

// ---------------- İçerik ----------------

const kemerliSurucu = (): string =>
  zemin(Y) + `<path d="M44 144V70Q44 52 62 52H130Q148 52 148 70V144Z" fill="#3E4B5C"/><rect x="74" y="26" width="44" height="34" rx="12" fill="#4E5D70"/>` + yerlestir(egitmenBustu("deniz"), 96, 92, 1.12) +
  `<path d="M128 88L58 146" stroke="#14181D" stroke-width="13"/><path d="M128 88L58 146" stroke="#2B3138" stroke-width="10"/><path d="M125 87.4L55 145.4M131 91L61 149" stroke="#59636D" stroke-width="1.2"/><circle cx="130" cy="86" r="6" fill="#59636D"/>` + tik(162, 30, 16);

export const KONU_BILGILERI: Record<string, KonuBilgisi> = {
  "hiz-tablosu": {
    bolumler: [{ sutun: 1, ogeler: [
      oge("Okul ve hastane önü: 30 km/s", "Levhayla belirtilen yerlerde geçerlidir.", K, hizSahnesi(["30"], "gunduz", true, "otomobil", "#F0B323", levhaDiregi(116, 104, levhaIci("okul"), 14, 40), 5)),
      oge("Yerleşim yeri içi: 50 km/s", "Levhayla başka bir sınır konmadıysa.", S, hizSahnesi(["50"], "gunduz", true, "otomobil", "#E1483E", "", 9)),
      oge("Şehirler arası çift yönlü yol: 90 km/s", "Gidiş ve geliş aynı yoldadır.", M, hizSahnesi(["90"], "gunduz", false, "suv", "#2F6FD6", agacYan(96, 102, 0.8))),
      oge("Bölünmüş yol: 110 km/s", "Gidiş ve geliş ayırıcı ile bölünmüştür.", Y, hizSahnesi(["110"], "aksam", false, "otomobil", "#2FA36B", agacYan(100, 102, 0.8, false, true))),
      oge("Otoyol: 130 / 140 km/s", "KGM otoyollarında 130, yap-işlet-devret otoyollarında 140.", P, hizSahnesi(["140", "130"], "gunduz", false, "suv", "#7A5AD0")),
    ] }],
  },
  "levha-sekilleri": {
    bolumler: [
      { sutun: 2, ogeler: [
        oge("Tehlike uyarı", "Kırmızı kenarlı üçgen", K, levhaKutusu(K, levhaIci("egim"))),
        oge("Yasak ve kısıtlama", "Kırmızı kenarlı daire", K, levhaKutusu("#C46A5E", levhaIci("sollama-yasak"))),
        oge("Mecburiyet", "Mavi daire", M, levhaKutusu(M, mecburiLevha)),
        oge("Bilgi", "Kare ya da dikdörtgen", T, levhaKutusu(T, parkLevhasi)),
      ] },
      { sutun: 3, ogeler: [
        oge("DUR", "Sekizgen", K, levhaKutusu("#8C98A4", levhaIci("dur"))),
        oge("YOL VER", "Ters üçgen", K, levhaKutusu("#8C98A4", levhaIci("yol-ver"))),
        oge("ANA YOL", "Sarı karo", S, levhaKutusu("#8C98A4", levhaIci("ana-yol"))),
      ] },
    ],
    not: "Bu üç levhanın şekli başka levhalarda kullanılmaz; kar kaplasa bile şeklinden tanınır.",
  },
  "yol-cizgileri": {
    bolumler: [{ sutun: 1, ogeler: [
      oge("Kesik çizgi", "Güvenliyse sollama ve şerit değiştirme serbest.", Y, cizgiSahnesi(cizgi(0, 72, 192, 72, RENK.cizgi, 4, "26 18"), ustArac("#2F6FD6", 132, 103) + okYolu("M62 90Q92 78 104 44H160M148 33L161 44L148 55", "#5BE08F") + ustArac("#F2652B", 38, 103))),
      oge("Devamlı çizgi", "Sollama ve şerit değiştirme yasak.", K, cizgiSahnesi(cizgi(0, 72, 192, 72, RENK.cizgi, 4), ustArac("#2F6FD6", 132, 103) + okYolu("M62 90Q88 82 98 58", "#FF7A6B") + ustArac("#F2652B", 38, 103) + carpi(102, 44, 17))),
      oge("Çift devamlı çizgi", "Bölünmüş yol sayılır, karşı tarafa hiç geçilmez.", S, cizgiSahnesi(cizgi(0, 67, 192, 67, RENK.cizgi, 4) + cizgi(0, 77, 192, 77, RENK.cizgi, 4), ustArac("#2FA36B", 142, 39, 180) + ustArac("#F2652B", 50, 105))),
      oge("Kesik ve devamlı yan yana", "Kendi tarafındaki çizgiye uyarsın.", M, cizgiSahnesi(cizgi(0, 67, 192, 67, RENK.cizgi, 4) + cizgi(0, 77, 192, 77, RENK.cizgi, 4, "26 18"), ustArac("#2FA36B", 150, 39, 180, 56) + ustArac("#F2652B", 42, 105, 0, 56) + tik(92, 105, 14) + carpi(100, 39, 14))),
    ] }],
  },
  "yol-kesit": { bolumler: [], sahne: { w: 340, h: 212, cizim: yolKesiti() }, not: "Platform, taşıt yolu ile banketlerin toplamıdır. Refüj (ayırıcı) yolu bölünmüş yol yapar." },
  "park-yasak": {
    bolumler: [{ sutun: 2, ogeler: [
      oge("5 metre", "Kavşağa, yaya geçidine ve yangın musluğuna bu kadar yakın park edilmez.", K, muslukSahnesi()),
      oge("15 metre", "Otobüs ve tramvay durağına bu kadar yakın park edilmez.", S, durakSahnesi()),
      oge("5 dakika", "Duraklama en fazla bu kadar sürer; daha uzunu park sayılır.", M, saatSahnesi()),
      oge("150 metre", "Reflektör en az bu mesafeden açıkça görülmelidir.", Y, yolSahnesi("aksam", false) + yanArac("otomobil", "#8D969F", 40, 122, 0.5) + reflektor(136, 108, 0.86)),
    ] }],
  },
  "emniyet-kemeri": {
    bolumler: [{ sutun: 1, ogeler: [
      oge("Emniyet kemeri", "Ön ve arka tüm koltuklarda zorunlu. Ölüm riskini %45-50 azaltır.", Y, kemerliSurucu()),
      oge("Hava yastığı", "Yalnızca kemer takılıyken tam korur. Kemersizken yaralayabilir.", M, havaYastigi()),
      oge("Çocuk koltuğu", "150 cm'den kısa ve 36 kg'dan hafif çocuklarda zorunlu.", S, cocukKoltugu()),
    ] }],
  },
  "belge-kontrol": {
    bolumler: [{ sutun: 1, ogeler: [
      oge("Sürücü belgesi", "Kullandığın aracın sınıfına uygun ve geçerli olmalı (B: 10 yıl, C ve D: 5 yıl).", M, zemin(M) + ehliyet(27, 27)),
      oge("Araç tescil belgesi (ruhsat)", "Araçta bulundurulur.", P, zemin(P) + kagit(40, 18, 112, 110, P, "RUHSAT", yanArac("otomobil", "#5B9BD0", 96, 84, 0.66) + satirlar(52, 96, [86, 60], 13))),
      oge("Trafik sigortası", "Zorunludur; karşı tarafa verilen zararı karşılar.", Y, zemin(Y) + `<path d="M100 20L148 36V72Q148 108 100 130Q52 108 52 72V36Z" fill="#000000" opacity="0.16"/><path d="M96 14L144 30V66Q144 102 96 124Q48 102 48 66V30Z" fill="${Y}"/><path d="M96 14L144 30V66Q144 102 96 124Z" fill="#000000" opacity="0.13"/><path d="M96 23L135 36V66Q135 96 96 114Q57 96 57 66V36Z" fill="none" stroke="#FFFFFF" stroke-opacity="0.7" stroke-width="2.4"/>` + yanArac("otomobil", "#FFFFFF", 96, 76, 0.54) + `<path d="M80 91L92 102L114 82" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`),
      oge("Araç muayenesi", "Otomobilde ilk 3 yıl sonunda, sonra 2 yılda bir. Ticari araçta her yıl.", S, zemin(S, 112) + `<rect x="18" y="104" width="156" height="9" rx="3" fill="#59636D"/><path d="M42 113V136M150 113V136M30 136H54M138 136H162" stroke="#59636D" stroke-width="7" stroke-linecap="round"/>` + yanArac("otomobil", "#2F6FD6", 88, 104, 1.12) + `<circle cx="154" cy="38" r="26" fill="#000000" opacity="0.14"/><circle cx="152" cy="35" r="26" fill="#FBFCFD" stroke="${Y}" stroke-width="5"/>` + `<path d="M140 36L149 45L165 26" fill="none" stroke="${Y}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`),
    ] }],
  },
  "cips-sirasi": {
    bolumler: [{ sutun: 1, ogeler: [
      oge("C: Cankurtaran", "Ambulans, organ ve doku nakil araçları.", K, yolSahnesi("gunduz", true, 5) + yanArac("ambulans", B, 96, 130, 1.12)),
      oge("İ: İtfaiye", "Yangın ve kurtarma araçları.", "#D9601A", yolSahnesi("gunduz", true, 9) + yanArac("itfaiye", K, 97, 130, 0.88)),
      oge("P: Polis", "Emniyet, jandarma ve trafik denetim araçları.", M, yolSahnesi("gunduz", true, 14) + yanArac("polis", B, 96, 130, 1.3)),
      oge("S: Sivil savunma", "Bugünkü adıyla afet araçları (AFAD).", T, yolSahnesi("gunduz", true, 21) + yanArac("suv", "#E9EDF1", 96, 130, 1.3) + `<path d="M67 111H126V117H67Z" fill="#E0761E"/>${yazi(97, 108, "AFAD", 13, "#1E4FA3")}<rect x="66" y="66" width="30" height="6" rx="2" fill="#1D5FBE"/>`),
    ] }],
  },
  "abc-diyagram": {
    bolumler: [{ sutun: 1, ogeler: [
      oge("A: Hava yolu", "Başı geriye it, çeneyi yukarı kaldır.", K, zemin(K, 118) + yakinBas(-16) + `<path d="M26 60Q22 32 48 20M39 14L50 19L44 30" fill="none" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M26 60Q22 32 48 20M39 14L50 19L44 30" fill="none" stroke="${K}" stroke-width="5.6" stroke-linecap="round" stroke-linejoin="round"/>`),
      oge("B: Solunum", "Bak, dinle, hisset yöntemiyle 10 saniye kontrol et.", M, zemin(M, 118) + yakinBas(-12) + `<g transform="translate(62 28) scale(-2.5 2.5) rotate(64)">${basYan(KISI.ilkYardimci)}</g><path d="M60 -4Q62 18 78 40Q82 45 88 41Q118 30 150 -4Z" fill="${KISI.ilkYardimci.ust}"/><path d="M62 -4Q64 16 80 39" stroke="${K}" stroke-width="5" fill="none"/>` + `<path d="M112 58Q118 52 124 58T136 58M112 48Q118 42 124 48T136 48" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>`),
      oge("C: Dolaşım", "Yaşam belirtisi yoksa 30 bası, 2 nefes uygula.", Y, tydSahnesi(Y) + kalp(160, 38, 0.86) + `<path d="M138 40H150L155 28L163 52L168 40H182" fill="none" stroke="#FFFFFF" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>`),
    ] }],
  },
  "ilk-yardim-oncelik": {
    bolumler: [{ sutun: 1, ogeler: [
      oge("K: Koruma", "Önce kendi güvenliğin: kontağı kapat, el frenini çek, reflektör koy.", K, yolSahnesi("gunduz", false) + yanArac("otomobil", "#8D969F", 52, 124, 0.72) + reflektor(148, 106, 0.86)),
      oge("B: Bildirme", "112'yi ara: kesin adresi, yaralı sayısını ve durumlarını söyle.", S, zemin(S) + telefon(66, 72, 1.12, "112") + `<path d="M140 104C114 74 118 38 140 38C162 38 166 74 140 104Z" fill="${K}"/><circle cx="140" cy="62" r="10" fill="#FFFFFF"/><ellipse cx="140" cy="112" rx="15" ry="3.6" fill="#000000" opacity="0.2"/>`),
      oge("K: Kurtarma", "Sakin kal, ABC'yi değerlendir, ilaç vermeden ilk yardım uygula.", Y, tydSahnesi(Y)),
    ] }],
  },
  "yasam-zinciri": {
    bolumler: [{ sutun: 2, ogeler: [
      oge("1. 112'yi ara", "İlk yardımcı yapar.", K, zemin(K) + telefon(96, 72, 1.16, "112")),
      oge("2. Temel yaşam desteği", "İlk yardımcı yapar.", S, tydSahnesi(S)),
      oge("3. OED (şok cihazı)", "İlk yardımcı uygular.", M, zemin(M) + `<rect x="44" y="28" width="112" height="98" rx="14" fill="#000000" opacity="0.16"/><path d="M76 24Q76 12 96 12Q116 12 116 24" fill="none" stroke="#1E7F49" stroke-width="8"/><rect x="40" y="22" width="112" height="98" rx="14" fill="${Y}"/><rect x="48" y="30" width="96" height="82" rx="8" fill="#F4F6F8"/>${kalp(96, 66, 1.02)}<path d="M100 46L86 70H96L91 88L108 62H98Z" fill="#FFD23F" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round"/>${yazi(96, 108, "OED", 13, "#1E7F49")}`),
      oge("4. İleri yaşam desteği", "Sağlık ekibi yapar.", Y, yolSahnesi("gunduz", true, 5) + yanArac("ambulans", B, 96, 130, 1.12)),
    ] }],
    not: "İlk üç halkada ilk yardımcı, son halkada sağlık ekibi görev alır.",
  },
  "kanama-turleri": {
    bolumler: [{ sutun: 1, ogeler: [
      oge("Atardamar (en tehlikeli)", "Açık kırmızı. Kalp atımıyla fışkırarak akar.", K, damar("#E5251F", `<path d="M0 104H192V126H0Z" fill="url(#dm)"/><path d="M0 109H192" stroke="#FFFFFF" stroke-opacity="0.3" stroke-width="3"/><path d="M91 104Q93 72 90 44Q90 28 96 16Q103 28 103 44Q99 72 101 104Z" fill="#E5251F"/><path d="M94 44Q94 32 97 26" stroke="#FFFFFF" stroke-opacity="0.5" stroke-width="2.4" fill="none" stroke-linecap="round"/>` + damla(70, 30, 7, "#E5251F", -40) + damla(122, 26, 7, "#E5251F", 40) + damla(56, 52, 5.6, "#E5251F", -60) + damla(138, 48, 5.6, "#E5251F", 60))),
      oge("Toplardamar", "Koyu kırmızı. Taşarak, sürekli akar.", P, damar("#8E1B2C", `<path d="M0 102H192V130H0Z" fill="url(#dm)"/><path d="M0 108H192" stroke="#FFFFFF" stroke-opacity="0.22" stroke-width="3"/><path d="M91 102Q92 84 86 74Q82 62 96 60Q112 60 118 68Q130 70 142 71Q160 72 162 80Q162 100 156 108Q149 100 150 86Q142 80 126 80Q108 82 103 90L101 102Z" fill="#8E1B2C"/><path d="M92 66Q100 63 110 67" stroke="#FFFFFF" stroke-opacity="0.4" stroke-width="3" fill="none" stroke-linecap="round"/>` + damla(156, 126, 7, "#8E1B2C"))),
      oge("Kılcal damar", "Küçük kabarcıklar halinde, yavaşça sızar.", S, damar("#D0483C", `<path d="M0 120Q40 108 60 116T120 112T192 118M40 114Q56 96 78 98M120 112Q132 96 156 98M84 116Q92 102 96 92" stroke="#D0483C" stroke-width="4.4" fill="none" stroke-linecap="round"/>` + [[74, 70, 6], [88, 66, 7.4], [104, 68, 6.4], [118, 71, 5], [96, 76, 5]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#D0483C"/><circle cx="${n(x - r * 0.3)}" cy="${n(y - r * 0.35)}" r="${n(r * 0.26)}" fill="#FFFFFF" opacity="0.7"/>`).join(""))),
    ] }],
  },
  "kirik-turleri": {
    bolumler: [{ sutun: 1, ogeler: [
      oge("Kırık", "Kemik bütünlüğü bozulur. Atelle olduğu gibi sabitle.", K, zemin(K) + kemik(20, 82, 90, 66, 15) + kemik(172, 88, 100, 78, 15) + `<path d="M88 52L98 62L90 72L102 82L94 94" fill="none" stroke="${K}" stroke-width="4.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M82 40L78 30M96 38V26M110 42L116 32" stroke="${K}" stroke-width="4.4" stroke-linecap="round"/><path d="M16 114H176" stroke="#A8743F" stroke-width="11" stroke-linecap="round"/><path d="M18 111.6H174" stroke="#D3A067" stroke-width="3" stroke-linecap="round"/>`),
      oge("Çıkık", "Eklem yüzeyleri birbirinden ayrılır. Yerine oturtmaya çalışma.", S, zemin(S) + `<path d="M20 26H84Q104 30 104 54Q102 82 78 84Q56 84 52 104H20Z" fill="#F6EFDD" stroke="#CDBE9A" stroke-width="2"/><path d="M98 34Q74 40 76 60Q80 76 100 70" fill="#E4D7B4"/><path d="M98 34Q74 40 76 60Q80 76 100 70" fill="none" stroke="#5AA9D6" stroke-width="4" stroke-linecap="round"/><path d="M124 86L150 144H182L152 78Z" fill="#F6EFDD" stroke="#CDBE9A" stroke-width="2"/><circle cx="130" cy="74" r="21" fill="#F6EFDD" stroke="#CDBE9A" stroke-width="2"/><path d="M116 66Q121 57 130 57" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M126 40L130 27M148 48L158 38M160 66L174 62" stroke="${K}" stroke-width="4.6" stroke-linecap="round"/>`),
      oge("Burkulma", "Eklem bağları bir anlığına zorlanır. Soğuk uygula, bandajla.", M, zemin(M, 122) + `<path d="M58 0L62 74Q50 92 54 110Q56 122 72 122H146Q160 122 158 110Q154 98 130 94Q110 88 104 72L108 0Z" fill="#EDB98F"/><path d="M96 0L93 72Q100 96 128 102L158 110Q154 98 130 94Q110 88 104 72L108 0Z" fill="#000000" opacity="0.08"/><path d="M60 40L106 40L104 72Q108 82 118 89L112 108L62 108Q52 100 58 86L62 74Z" fill="#F4F1E8"/><path d="M60 52L106 46M61 64L105 58M60 78L107 72M56 92L114 86M58 104L114 98" stroke="#CFC8B4" stroke-width="2.4"/><path d="M34 60L24 52M30 80H16M36 98L26 106" stroke="${K}" stroke-width="4.6" stroke-linecap="round"/>` + yerlestir(`<path d="M0 -17V17M-14.7 -8.5L14.7 8.5M14.7 -8.5L-14.7 8.5M-5 -14L0 -9L5 -14M-5 14L0 9L5 14" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round" fill="none"/><path d="M0 -17V17M-14.7 -8.5L14.7 8.5M14.7 -8.5L-14.7 8.5M-5 -14L0 -9L5 -14M-5 14L0 9L5 14" stroke="${M}" stroke-width="4" stroke-linecap="round" fill="none"/>`, 154, 42, 1.1)),
    ] }],
    not: "Hiçbiri yerine oturtulmaz; bulunduğu şekilde sabitlenir.",
  },
  "gosterge-renkler": {
    bolumler: [{ sutun: 1, ogeler: [
      oge("Kırmızı: acil, aracı durdur", "Yağ basıncı, hararet, şarj ve fren.", K, gosterge(["gs-yag", "gs-hararet", "gs-aku", "gs-fren"], "#FF4B40", "#FF4B40")),
      oge("Sarı: uyarı, servise git", "Motor arızası, ABS, lastik basıncı ve yakıt.", S, gosterge(["gs-motor", "gs-abs", "gs-tpms", "gs-yakit"], "#FFB52E", "#FFB52E")),
      oge("Yeşil ve mavi: bilgi, sistem çalışıyor", "Sinyal, kısa far ve uzun far.", Y, yesilMavi()),
    ] }],
  },
  "lastik-basinc": {
    bolumler: [{ sutun: 1, ogeler: [
      oge("Düşük basınç", "Kenarlardan aşınır, yakıt tüketimi artar.", K, lastikKesiti(-1)),
      oge("Doğru basınç", "Yola dengeli basar. Lastik soğukken ölçülür.", Y, lastikKesiti(0)),
      oge("Yüksek basınç", "Ortadan aşınır, fren mesafesi uzar.", S, lastikKesiti(1)),
    ] }],
    not: "Diş derinliği en az 1,6 mm olmalı. Kış lastiği 7 °C'nin altında daha iyi tutunur.",
  },
  "egzoz-renkler": {
    bolumler: [{ sutun: 1, ogeler: [
      oge("Siyah duman", "Karışımda fazla yakıt var: hava filtresi tıkalı ya da enjektör arızalı.", "#59636D", egzoz("#2E343B", "#14181D")),
      oge("Mavi duman", "Motor yağ yakıyor: segman ya da supap lastiği aşınmış.", M, egzoz("#6C97D8", "#3F6DB5")),
      oge("Beyaz duman", "Soğutma suyu yanma odasına kaçıyor: silindir kapak contası yanmış.", "#8A97A3", egzoz("#FFFFFF", "#D5DEE4")),
    ] }],
  },
  "trafik-degerler": {
    bolumler: [{ sutun: 2, ogeler: [
      oge("Yaşam hakkı", "Her kural ihlali bir insanın canını tehlikeye atar.", K, zemin(K, 118) + `<ellipse cx="96" cy="121" rx="58" ry="5" fill="#000000" opacity="0.16"/>` + yerlestir(insanOn(KISI.kadin), 62, 120, 0.94) + yerlestir(insanOn(KISI.cocuk), 104, 120, 0.66) + yerlestir(insanOn(KISI.yasli), 142, 120, 0.94) + kalp(104, 28, 0.62)),
      oge("Kamu hakkı", "Emniyet şeridini ve engelli park yerini boş bırak.", M, `<rect width="192" height="144" fill="${RENK.asfalt}"/>` + asfaltDokusu(0, 0, 192, 144, 1, 5) + cizgi(0, 48, 192, 48, RENK.cizgi, 3, "20 14") + cizgi(0, 96, 192, 96, RENK.cizgi, 4) + cizgi(0, 140, 192, 140, RENK.cizgi, 3) + ustArac("#F2652B", 36, 72, 0, 54) + ustArac("#8D969F", 100, 72, 0, 54) + ustArac("#2FA36B", 163, 72, 0, 54) + ustArac("#5B9BD0", 66, 24, 0, 54) + ustArac("#C9D2DA", 134, 24, 0, 54) + ustArac(B, 96, 118, 0, 68, "ambulans")),
      oge("Empati ve feragat", "Kazayı önlemek için gerekirse hakkından vazgeç.", Y, `${cim(0, 0, 192, 144, 1, 5)}<rect y="38" width="192" height="68" fill="${RENK.asfalt}"/><rect x="62" width="68" height="144" fill="${RENK.asfalt}"/>${cizgi(0, 72, 58, 72, RENK.cizgi, 3, "14 10")}${cizgi(134, 72, 192, 72, RENK.cizgi, 3, "14 10")}${cizgi(96, 0, 96, 34, RENK.cizgi, 3, "10 8")}${cizgi(96, 110, 96, 144, RENK.cizgi, 3, "10 8")}` + agac(28, 20, 13, 3) + agac(164, 124, 13, 8) + ustArac("#F2652B", 28, 89, 0, 48) + ustArac("#2F6FD6", 113, 84, -90, 48) + okYolu("M113 50V20M104 29L113 19L122 29", "#5BE08F")),
      oge("İç denetim", "Polis yokken de kurala uymak esastır.", P, yolSahnesi("gece", true, 9) + isikDiregi(150, 106, 0) + yanArac("otomobil", "#F0B323", 66, 130, 0.92)),
    ] }],
  },
  "ofke-kontrol": {
    bolumler: [{ sutun: 1, ogeler: [
      oge("1. Derin nefes al", "İlk 6 saniyede tepki vermemek öfkeyi frenler.", Y, zemin(Y) + yerlestir(egitmenBustu("deniz", "kapali"), 84, 102, 1.18) + `<path d="M124 78H146Q160 78 160 66Q160 56 150 56Q142 56 142 63M124 90H166Q180 90 180 101Q180 111 170 111Q162 111 162 104M124 102H142" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round"/>`),
      oge("2. Karşılık verme", "Korna, selektör ve göz temasıyla tartışmayı büyütme.", M, zemin(M) + `<circle cx="72" cy="82" r="49" fill="none" stroke="#1B2026" stroke-width="12"/><circle cx="72" cy="82" r="49" fill="none" stroke="#59636D" stroke-width="2"/><path d="M24 78H56M88 78H120M72 98V130" stroke="#1B2026" stroke-width="13"/><circle cx="72" cy="82" r="20" fill="#2B3138"/><path d="M61 80h8l9 -7v20l-9 -7h-8z" fill="#FFFFFF"/><path d="M132 60Q142 72 142 84M148 48Q162 66 162 88" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round"/>` + carpi(150, 34, 20)),
      oge("3. “Ben dili” kullan", "Suçlayan “sen” yerine sakin “ben” cümlesi kur.", P, zemin(P) + yerlestir(egitmenBustu("deniz"), 52, 110, 0.92) + `<path d="M92 24H172Q182 24 182 34V66Q182 76 172 76H118L100 92L104 76H92Q82 76 82 66V34Q82 24 92 24Z" fill="#FFFFFF"/>${yazi(132, 46, "Ben böyle", 14, "#3B2F66")}${yazi(132, 64, "hissettim.", 14, "#3B2F66")}`),
      oge("4. Güvenli yere çek", "Gerginsen mola ver, sakinleşmeden yola devam etme.", S, yolSahnesi("aksam", false) + agacYan(36, 102, 1.05) + levhaDiregi(154, 104, parkLevhasi, 19, 52) + yanArac("otomobil", "#2F6FD6", 88, 128, 0.94)),
    ] }],
  },
  "alkol-etki": {
    bolumler: [{ sutun: 1, ogeler: [
      oge("Refleks yavaşlar", "Tepki süresi uzar, görüş alanı daralır (tünel görüşü).", K, tunelGorusu()),
      oge("Yasal sınırlar", "Hususi otomobilde 0,50 promil; diğer araçlarda ve aday sürücüde 0,20.", M, zemin(M) + `<rect x="54" y="20" width="92" height="116" rx="16" fill="#000000" opacity="0.16"/><rect x="50" y="16" width="92" height="116" rx="16" fill="#2B3138"/><path d="M62 16V6Q62 2 66 2H86Q90 2 90 6V16Z" fill="#E9EDF1"/><rect x="60" y="30" width="72" height="42" rx="6" fill="#BFE3C9"/>${yazi(96, 58, "0,50", 24, "#17442A")}${yazi(96, 90, "PROMİL", 11, "#9AA6B1")}<circle cx="96" cy="110" r="11" fill="${Y}"/><path d="M96 104V110" stroke="#FFFFFF" stroke-width="3.4" stroke-linecap="round"/>`),
      oge("İlk yakalanma", "Sürücü belgesi 6 ay geri alınır. Ölçümü reddedersen 5 yıl.", S, zemin(S) + ehliyet(14, 24) + carpi(166, 116, 18)),
      oge("5 yıl içinde tekrar", "İkincide 2 yıl; üçüncü ve sonrasında 5 yıl geri alınır, psikoteknik ve muayene istenir.", K, zemin(K) + `<rect x="46" y="28" width="108" height="100" rx="10" fill="#000000" opacity="0.16"/><rect x="42" y="24" width="108" height="100" rx="10" fill="#FBFCFD"/><path d="M42 52V34Q42 24 52 24H140Q150 24 150 34V52Z" fill="${K}"/><path d="M66 16V32M126 16V32" stroke="#59636D" stroke-width="6" stroke-linecap="round"/>${yazi(96, 44, "5 YIL", 15, B)}` + [0, 1, 2, 3, 4].map((i) => [0, 1, 2].map((j) => `<rect x="${52 + i * 18.4}" y="${62 + j * 19}" width="14" height="14" rx="3" fill="${j < 2 || i < 4 ? "#F3C4BF" : "#DDE3E8"}"/>`).join("")).join("") + carpi(150, 112, 18)),
    ] }],
  },
};

// ---------------- Büyük tek çizimler ----------------

function yolKesiti(): string {
  const etiket = (y: number, s: string, renk = KOYU) => {
    const w = s.length * 6.9 + 20;
    return `<rect x="12" y="${y - 11}" width="${n(w)}" height="22" rx="11" fill="${renk}"/>${yazi(12 + w / 2, y + 4.4, s, 12.2, B)}`;
  };
  const banket = (y: number) => `<rect y="${y}" width="340" height="24" fill="#8A8378"/>` + asfaltDokusu(0, y, 340, 24, 1, y);
  const yol = (y: number) => `<rect y="${y}" width="340" height="52" fill="${RENK.asfalt}"/>` + asfaltDokusu(0, y, 340, 52, 1, y + 2) + cizgi(0, y + 2, 340, y + 2, RENK.cizgi, 2) + cizgi(0, y + 50, 340, y + 50, RENK.cizgi, 2) + cizgi(0, y + 26, 340, y + 26, RENK.cizgi, 2, "16 12");
  const ayrac = (y: number, h: number) => `<rect x="308" y="${y}" width="32" height="${h}" fill="${KOYU}" opacity="0.88"/><path d="M308 ${y + 2}H316V${y + h - 2}H308" fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-linejoin="round"/>`;
  return (
    cim(0, 0, 340, 212, 1, 4) + banket(10) + yol(34) + `<rect y="86" width="340" height="40" fill="${RENK.bordur}"/>` + cim(0, 90, 340, 32, 0.8, 9) + yol(126) + banket(178) +
    [220, 256, 292].map((x, i) => agac(x, 106, 11, 3 + i * 5)).join("") + ustArac("#2FA36B", 256, 47, 180, 40) + ustArac("#C9D2DA", 188, 73, 180, 40) + ustArac("#F2652B", 214, 165, 0, 40) + ustArac("#2F6FD6", 276, 139, 0, 40) +
    yolOku(166, 47, 22, 180, "duz", 0.6) + yolOku(166, 165, 22, 0, "duz", 0.6) +
    etiket(22, "Banket", "#5E574C") + etiket(60, "Taşıt yolu (geliş)") + etiket(106, "Refüj (ayırıcı)", "#2F6B3A") + etiket(152, "Taşıt yolu (gidiş)") + etiket(190, "Banket", "#5E574C") + ayrac(10, 76) + ayrac(126, 76) +
    `<g transform="translate(328 48) rotate(-90)">${yazi(0, 2, "Platform", 10.5, B)}</g><g transform="translate(328 164) rotate(-90)">${yazi(0, 2, "Platform", 10.5, B)}</g>`
  );
}

function olcu(x0: number, x1: number, y: number, s: string): string {
  const o = (x0 + x1) / 2;
  const w = s.length * 9 + 14;
  return `<path d="M${x0} ${y}H${x1}M${x0} ${y - 6}V${y + 6}M${x1} ${y - 6}V${y + 6}" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/><rect x="${n(o - w / 2)}" y="${y - 11}" width="${w}" height="22" rx="11" fill="${KOYU}"/>${yazi(o, y + 5, s, 14, B)}`;
}
function muslukSahnesi(): string {
  return (
    yolSahnesi("gunduz", true, 5) +
    yerlestir(`<ellipse cx="0" cy="0" rx="17" ry="3.4" fill="#000000" opacity="0.25"/><rect x="-11" y="-6" width="22" height="6" rx="2" fill="#A5211B"/><rect x="-8" y="-38" width="16" height="34" rx="2" fill="${K}"/><path d="M-10 -36H10V-40Q8 -50 0 -50Q-8 -50 -10 -40Z" fill="#B92620"/><rect x="-3" y="-55" width="6" height="6" rx="1.6" fill="#8E1F1A"/><rect x="-15" y="-29" width="30" height="10" rx="3" fill="#B92620"/><circle cy="-24" r="4.6" fill="#F4D9A0"/><path d="M-5 -34V-10" stroke="#FFFFFF" stroke-opacity="0.35" stroke-width="2.6" stroke-linecap="round"/>`, 34, 102, 1) +
    yanArac("otomobil", "#2F6FD6", 142, 128, 0.74) + olcu(36, 98, 118, "5 m")
  );
}
function durakSahnesi(): string {
  return (
    yolSahnesi("gunduz", true, 14) +
    `<g transform="translate(40 102)"><rect x="-28" y="-54" width="56" height="54" fill="#BFE0EC" opacity="0.65"/><path d="M-28 0V-54M28 0V-54" stroke="#3B4552" stroke-width="3.4"/><path d="M-34 -60H34V-52H-34Z" fill="${M}"/>${yazi(0, -53.6, "DURAK", 7.6, B)}<rect x="-20" y="-16" width="36" height="4" rx="1.6" fill="#A8743F"/><path d="M-16 -12V0M12 -12V0" stroke="#59636D" stroke-width="2.4"/></g>` + yerlestir(insanYan(KISI.kadin, AYAKTA), 58, 102, 0.44) +
    yanArac("otomobil", "#E1483E", 152, 128, 0.66) + olcu(40, 112, 118, "15 m")
  );
}
function saatSahnesi(): string {
  const cent = Array.from({ length: 12 }, (_, i) => `<path d="M0 -41V-${i % 3 ? 36 : 33}" stroke="${KOYU}" stroke-width="${i % 3 ? 2.4 : 4}" stroke-linecap="round" transform="rotate(${i * 30})"/>`).join("");
  return zemin(M) + `<g transform="translate(96 72)"><circle cx="3" cy="4" r="56" fill="#000000" opacity="0.15"/><circle r="56" fill="#24406E"/><circle r="48" fill="#FBFCFD"/><path d="M0 0V-47A47 47 0 0 1 23.5 -40.7Z" fill="${S}" opacity="0.85"/>${cent}<path d="M0 0L18 -31.2" stroke="${KOYU}" stroke-width="4.4" stroke-linecap="round"/><path d="M0 4V-24" stroke="${KOYU}" stroke-width="6" stroke-linecap="round"/><circle r="5.4" fill="${K}"/></g>`;
}
function havaYastigi(): string {
  return (
    zemin(M) + `<path d="M192 0H164Q150 30 142 64Q138 86 142 144H192Z" fill="#2B3138"/><path d="M164 0Q150 30 142 64" stroke="#59636D" stroke-width="2.4" fill="none"/>` +
    `<path d="M10 144L14 62Q16 44 30 44H40Q52 46 53 62L58 118H112Q124 120 124 132V144Z" fill="#3E4B5C"/><path d="M58 118H112Q124 120 124 132" stroke="#5B6B80" stroke-width="3" fill="none"/><rect x="16" y="10" width="22" height="38" rx="9" fill="#4E5D70"/>` +
    yerlestir(insanYan(KISI.surucu, { bas: [2, -80, 10], omuz: [0, -76], kalca: [-1, -46], bacakArka: [[21, -47], [28, -26]], bacakOn: [[20, -45], [25, -24]], kolOn: [[9, -63], [23, -61]], kolArka: [[11, -66], [24, -64]] }), 56, 176, 1.38) +
    `<path d="M49 71L64 113" stroke="#14181D" stroke-width="8" stroke-linecap="round"/><path d="M49 71L64 113" stroke="#8D969F" stroke-width="1.4"/><path d="M46 113H66" stroke="#14181D" stroke-width="8" stroke-linecap="round"/>` +
    `<defs>${yuvarlakGecis("hy", [[0, "#FFFFFF"], [0.75, "#EAF0F4"], [1, "#C4D0D9"]])}</defs><path d="M150 98L136 58" stroke="#14181D" stroke-width="9" stroke-linecap="round"/><path d="M118 28Q143 26 147 58Q147 98 122 104Q94 104 88 70Q88 34 118 28Z" fill="url(#hy)"/><path d="M102 48Q108 36 120 36" stroke="#FFFFFF" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M95 84Q117 92 141 80" stroke="#B4C2CC" stroke-width="2" fill="none"/>`
  );
}
function cocukKoltugu(): string {
  return (
    zemin(S) + `<path d="M46 142Q38 60 58 34Q70 14 96 14Q122 14 134 34Q154 60 146 142Z" fill="#33414F"/><path d="M58 142Q52 70 68 44Q78 28 96 28Q114 28 124 44Q140 70 134 142Z" fill="#E0774B"/><path d="M50 62Q44 80 50 100L62 96V60ZM142 62Q148 80 142 100L130 96V60Z" fill="#26323E"/>` +
    `<path d="M70 144Q68 98 82 92H110Q124 98 122 144Z" fill="#5B9BD0"/>` + uzuv([[74, 104], [66, 122], [80, 134]], [13, 11, 9], "#4E8ABD", 0.2) + uzuv([[118, 104], [126, 122], [112, 134]], [13, 11, 9], "#4E8ABD", 0.2) + eller(82, 135, "#F0C09A", 5) + eller(110, 135, "#F0C09A", 5) +
    `<path d="M88 84V96Q96 102 104 96V84Z" fill="#D49E76"/>` + yerlestir(basOn({ ten: "#F0C09A", sac: "#5A3A22", sacTuru: "kisa" }), 96, 66, 1.12) +
    `<path d="M80 92L92 120M112 92L100 120" stroke="#14181D" stroke-width="7" stroke-linecap="round"/><rect x="87" y="114" width="18" height="14" rx="4" fill="${K}"/><path d="M96 128V144" stroke="#14181D" stroke-width="7"/>` + tik(164, 30, 16)
  );
}
function yesilMavi(): string {
  const y = (id: string, x: number, yy: number, c: string) => `<circle cx="${x}" cy="${yy}" r="38" fill="url(#${c === "#5AA2FF" ? "gm" : "gy"})"/><g transform="translate(${x - 31} ${yy - 31}) scale(0.645)">${ikonYolu(id, c)}</g>`;
  return `<defs>${gecisli("pn", "d", [[0, "#222931"], [1, "#0F1216"]])}${yuvarlakGecis("gy", [[0, "#3BE07A", 0.32], [1, "#3BE07A", 0]])}${yuvarlakGecis("gm", [[0, "#5AA2FF", 0.36], [1, "#5AA2FF", 0]])}</defs><rect width="192" height="144" fill="url(#pn)"/>` + y("gs-sinyal", 96, 42, "#3BE07A") + y("gs-kisa-far", 52, 104, "#3BE07A") + y("gs-uzun-far", 140, 104, "#5AA2FF");
}
function isikDiregi(x: number, y: number, yanan: 0 | 1 | 2): string {
  const r = ["#FF3B30", "#FFC42E", "#33D06A"];
  return (
    `<defs>${yuvarlakGecis("il", [[0, r[yanan], 0.7], [1, r[yanan], 0]])}</defs><rect x="${x - 2}" y="${y - 34}" width="4" height="34" fill="#6F7983"/><rect x="${x - 13}" y="${y - 92}" width="26" height="60" rx="7" fill="#1B2026" stroke="#59626C" stroke-width="1.4"/>` +
    [0, 1, 2].map((i) => `<circle cx="${x}" cy="${y - 80 + i * 18}" r="7" fill="${i === yanan ? r[i] : ton(r[i], -0.7)}"/>`).join("") + `<circle cx="${x}" cy="${y - 80 + yanan * 18}" r="24" fill="url(#il)"/>`
  );
}
function tunelGorusu(): string {
  return (
    gokyuzu(192, 66, "aksam") + tepeler(192, 68, "aksam") + `<rect y="66" width="192" height="78" fill="#6B7A52"/><path d="M86 66H106L176 144H16Z" fill="#4B525B"/><path d="M96 70V76M96 84V96M96 108V130" stroke="${RENK.cizgi}" stroke-width="4"/><path d="M87 66L20 144M105 66L172 144" stroke="${RENK.cizgi}" stroke-width="2.6"/>` +
    `<g transform="translate(112 92) scale(0.34)">${ayir(insanOn(KISI.cocuk), "c_")}</g>` + `<defs>${yuvarlakGecis("tg", [[0.28, "#0B0E12", 0], [0.52, "#0B0E12", 0.72], [0.8, "#0B0E12", 0.97]])}</defs><rect x="-72" y="-96" width="336" height="336" fill="url(#tg)"/>`
  );
}
