// Google Play telefon görselleri: 6480x1920 tek bir panorama çizilir, altı parçaya bölünür.
// Yol ve taşıtlar bir görselden diğerine geçer; telefonların içinde gerçek uygulama ekranları vardır.
// Sıra: ana ekran önce, sonra en ayırt edici özellikler.
// Aynı yol tasarımıyla 1024x500 geniş tanıtım görseli de üretilir (genis-gorsel.png).
// Kullanım: node scripts/magaza-gorselleri.mjs <malzeme-klasörü> <çıktı-klasörü>
// Malzeme: 1.png..6.png (1080x2220 uygulama ekranları), Nunito_900Black.ttf, Nunito_800ExtraBold.ttf, simge.png (uygulama simgesi).
// App Store için sona --ios ekle: aynı tasarım 1320x2868, iPhone çerçevesi ve durum çubuğuyla (geniş görsel üretilmez).
// Klasör yolunda Türkçe karakter olmamalı (Chrome dosyadan okur).
import { execFile } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { promisify } from "node:util";
import sharp from "sharp";
import { tasit } from "../src/animations/cizim/araclar.ts";
import { agac, cali } from "../src/animations/cizim/cevre.ts";

const IOS = process.argv.includes("--ios");
const [malzeme, cikti] = process.argv.slice(2).filter((a) => !a.startsWith("--")).map((a) => resolve(a));
if (!malzeme || !cikti) {
  console.error("Kullanım: node scripts/magaza-gorselleri.mjs <malzeme-klasörü> <çıktı-klasörü> [--ios]");
  process.exit(1);
}
mkdirSync(cikti, { recursive: true });
const W = 1080;
/** iOS: 1080 genişlikte çizilir, 1320/1080 büyütülür (2868 / 1,2222) */
const H = IOS ? 2347 : 1920;
const OLCEK = IOS ? 1320 / W : 1;
/** Yol, taşıt ve ağaçların yüksekliği (1920'lik çizime göre) */
const yy = (y) => Math.round((y * H) / 1920);
const EN = W * 6;
const MUREKKEP = "#101B33";
/** Telefon (eski mağaza görsellerindeki çerçeve, dik duruyor) */
const TEL_W = IOS ? 830 : 680;
const CERCEVE = TEL_W * 0.034;
const TEL_H = Math.round((TEL_W - CERCEVE * 2) * (IOS ? 2868 / 1320 : 2220 / 1080) + CERCEVE * 2);

const SAYFALAR = [
  { ad: "1-ana-ekran", renk: "#86CDF5", baslik: ["Ehliyet sınavına", "cebinden hazırlan"], alt: "680 soru, internetsiz ve üyeliksiz" },
  { ad: "2-animasyonlu-sorular", renk: "#7FDDBB", baslik: ["Hareketli sorularla", "sınava çalış"], alt: "40 animasyonlu soru" },
  { ad: "3-sinav-provasi", renk: "#F8DA63", baslik: ["Sınavın provasını", "telefonunda yap"], alt: "50 soru, 45 dakika" },
  { ad: "4-direksiyon", renk: "#FFB169", baslik: ["Direksiyonu", "adım adım öğren"], alt: "8 hareketli ders", solma: true },
  { ad: "5-trafik-isaretleri", renk: "#FF9C9C", baslik: ["Trafik işaretlerini", "görerek öğren"], alt: "315 levha ve anlamı", solma: true },
  { ad: "6-konu-anlatimi", renk: "#B7A8F7", baslik: ["Konuları izle,", "dinle, öğren"], alt: "32 konu anlatımı" },
];
/** Tek sayılı görselde yazı üstte, çift sayılıda altta */
const ustte = (i) => i % 2 === 0;
const KENAR = IOS ? 72 : 56;
const telY = (i) => (ustte(i) ? H - TEL_H - KENAR : KENAR);

let sayac = 0;
const ayir = (svg) => {
  const on = `p${sayac++}_`;
  return svg.replace(/\bid="([^"]+)"/g, `id="${on}$1"`).replace(/url\(#([^)]+)\)/g, `url(#${on}$1)`);
};
/** Kuşbakışı taşıt; aci 0 = burun sağa */
const arac = (tur, renk, x, y, boy, en, aci = 0) =>
  `<g transform="translate(${x} ${y}) rotate(${aci})">${ayir(tasit(tur, renk, boy, en).svg)}</g>`;

// Yol: görsel sınırlarında (1080, 2160, ...) yatay geçer, telefonların arkasında kıvrılır
const DURAK = [[-60, 1330], [1080, 800], [2160, 1240], [3240, 800], [4320, 1240], [5400, 800], [6560, 1240]].map(([x, y]) => [x, yy(y)]);
const yolCiz = () => {
  let d = `M${DURAK[0].join(" ")}`;
  for (let i = 1; i < DURAK.length; i++) {
    const [x0, y0] = DURAK[i - 1];
    const [x1, y1] = DURAK[i];
    d += `C${x0 + 560} ${y0} ${x1 - 560} ${y1} ${x1} ${y1}`;
  }
  const c = (renk, en, ek = "") => `<path d="${d}" fill="none" stroke="${renk}" stroke-width="${en}" ${ek}/>`;
  return (
    c("#101B33", 296, 'opacity=".16" transform="translate(0 16)"') + c("#FFFFFF", 290) + c("#3E4653", 266) + c("#FFFFFF", 236) + c("#3E4653", 224) +
    c("#FFFFFF", 9, 'stroke-dasharray="62 46"')
  );
};

const zemin = () => {
  const dur = SAYFALAR.map((s, i) => `<stop offset="${((i + 0.5) / 6).toFixed(4)}" stop-color="${s.renk}"/>`).join("");
  const S = 57; // şerit ortası
  const araclar = [
    arac("otomobil", "#F0561D", 1080, yy(800) + S, 216, 98),
    arac("motosiklet", "#2456B8", 1068, yy(800) - S, 140, 60, 180),
    arac("servis", "#F2B632", 2160, yy(1240) + S, 270, 100),
    arac("otomobil", "#E9E6DD", 3268, yy(800) + S, 216, 98),
    arac("polis", "#F3F5F7", 3098, yy(800) - S + 6, 216, 98, 180),
    arac("kamyon", "#2C5AA8", 4320, yy(1240) + S, 290, 102),
    arac("ambulans", "#FFFFFF", 5420, yy(800) + S, 236, 100),
    arac("otomobil", "#2F9E5F", 5262, yy(800) - S + 5, 216, 98, 180),
  ].join("");
  const bitki = [
    agac(1000, yy(1180), 74, 4), cali(1118, yy(1290), 44, 8), agac(1150, yy(420), 66, 9),
    agac(2080, yy(820), 72, 7), cali(2250, yy(760), 46, 3),
    agac(3170, yy(1200), 66, 10), cali(3300, yy(1290), 46, 5), agac(3310, yy(420), 70, 13),
    cali(4240, yy(850), 48, 6), agac(4390, yy(790), 70, 16),
    agac(5330, yy(1190), 72, 19), cali(5460, yy(1290), 44, 2), agac(5470, yy(400), 66, 22),
  ].join("");
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${EN}" height="${H}" viewBox="0 0 ${EN} ${H}"><defs><linearGradient id="gok">${dur}</linearGradient></defs>` +
    `<rect width="${EN}" height="${H}" fill="url(#gok)"/>${yolCiz()}${bitki}${araclar}</svg>`
  );
};

/** iPhone ekranı: Android durum ve hareket çubuklarının yerine iOS'unkiler gelir (440 pt genişliğe göre) */
const iosEkran = (i) => {
  const pt = (TEL_W - CERCEVE * 2) / 440;
  return (
    `<img class="iosresim" style="bottom:${10 * pt}px" src="${i + 1}.png"><div style="position:absolute;left:0;right:0;top:0;height:${74 * pt}px;background:#131313"></div>` +
    `<div style="position:absolute;left:0;right:0;bottom:0;height:${25 * pt}px;background:#131313"></div>${SAYFALAR[i].solma ? '<i class="solma"></i>' : ""}` +
    `<div style="position:absolute;left:50%;top:${14 * pt}px;width:${125 * pt}px;height:${37 * pt}px;margin-left:${-62.5 * pt}px;border-radius:${19 * pt}px;background:#000"></div>` +
    `<div style="position:absolute;left:${52 * pt}px;top:${21 * pt}px;font:600 ${17 * pt}px/${22 * pt}px 'Segoe UI',Arial;color:#fff">9:41</div>` +
    `<svg style="position:absolute;right:${36 * pt}px;top:${25 * pt}px" width="${78 * pt}" height="${13 * pt}" viewBox="0 0 78 13" fill="#fff"><rect y="8" width="3.2" height="5" rx="1"/><rect x="5" y="5.6" width="3.2" height="7.4" rx="1"/><rect x="10" y="3" width="3.2" height="10" rx="1"/><rect x="15" width="3.2" height="13" rx="1"/>` +
    `<path d="M33.5 2.4c2.4 0 4.6 .9 6.3 2.5l1.3-1.4a11.2 11.2 0 0 0-15.2 0l1.3 1.4a9 9 0 0 1 6.3-2.5zm0 4c1.300 0 2.500 .5 3.400 1.300l1.400-1.400a7 7 0 0 0-9.600 0l1.400 1.400a5 5 0 0 1 3.400-1.300zm2 2.900a3 3 0 0 0-4 0l2 2.100z"/>` +
    `<rect x="48.500" y=".5" width="24" height="12" rx="3.600" fill="none" stroke="#fff" stroke-opacity=".45"/><rect x="50" y="2" width="21" height="9" rx="2.300"/><path d="M74 4.300c1 .4 1.500 1.200 1.500 2.200s-.5 1.800-1.500 2.200z" opacity=".5"/></svg>` +
    `<div style="position:absolute;left:50%;bottom:${8 * pt}px;width:${140 * pt}px;height:${5 * pt}px;margin-left:${-70 * pt}px;border-radius:${3 * pt}px;background:#fff"></div>`
  );
};
const iosDugmeler = [[-10, 0.17, 0.03], [-10, 0.235, 0.06], [-10, 0.31, 0.06], [TEL_W - 8, 0.25, 0.095]]
  .map(([x, y, b]) => `<b style="position:absolute;left:${x}px;top:${y * TEL_H}px;width:9px;height:${b * TEL_H}px;border-radius:4px;background:#16284A"></b>`)
  .join("");

const telefon = (i) => {
  const ic = TEL_W - CERCEVE * 2;
  const x = i * W + (W - TEL_W) / 2;
  if (IOS)
    return (
      `<div class="golge" style="left:${x + TEL_W * 0.05}px;top:${telY(i) + TEL_H - 34}px;width:${TEL_W * 0.9}px"></div>` +
      `<div class="tel" style="left:${x}px;top:${telY(i)}px">${iosDugmeler}<div class="ekran">${iosEkran(i)}</div></div>`
    );
  return (
    `<div class="golge" style="left:${x + TEL_W * 0.05}px;top:${telY(i) + TEL_H - 34}px;width:${TEL_W * 0.9}px"></div>` +
    `<div class="tel" style="left:${x}px;top:${telY(i)}px"><div class="ekran"><img src="${i + 1}.png">${SAYFALAR[i].solma ? '<i class="solma"></i>' : ""}` +
    `<div class="cubuk" style="height:${ic * 0.066}px;padding:0 ${ic * 0.08}px;font-size:${ic * 0.036}px"><span>10:00</span>` +
    `<svg width="${ic * 0.09}" height="${ic * 0.032}" viewBox="0 0 54 19"><path d="M2 6Q14 -4 26 6L14 18Z" fill="#F2F2F0"/><rect x="36" y="3" width="11" height="15" rx="2.5" fill="#F2F2F0"/><rect x="39" y="0.6" width="5" height="3" rx="1" fill="#F2F2F0"/></svg></div></div></div>`
  );
};
const baslik = (s, i) =>
  `<div class="baslik" style="left:${i * W + 72}px;${ustte(i) ? `top:${IOS ? 92 : 64}px` : `top:${telY(i) + TEL_H + (IOS ? 56 : 40)}px`}"><h1>${s.baslik.join("<br>")}</h1><p>${s.alt}</p></div>`;

const stil =
  `@font-face{font-family:Kara;src:url(Nunito_900Black.ttf)}@font-face{font-family:Kalin;src:url(Nunito_800ExtraBold.ttf)}` +
  `*{margin:0;box-sizing:border-box}body{width:${EN}px;height:${H}px;overflow:hidden;position:relative;color:${MUREKKEP}}body>svg{position:absolute;display:block}` +
  `.tel{position:absolute;width:${TEL_W}px;height:${TEL_H}px;border-radius:${TEL_W * 0.12}px;padding:${CERCEVE}px;border:6px solid #16284A;background:linear-gradient(145deg,#3A3F48 0%,#0B0C0E 50%,#23262C 100%);box-shadow:0 34px 70px rgba(16,27,51,.38),inset 0 0 0 3px rgba(255,255,255,.1)}` +
  `.ekran{position:relative;width:100%;height:100%;border-radius:${TEL_W * 0.085}px;overflow:hidden;background:#131313}.ekran img{width:100%;height:100%;object-fit:cover;object-position:top}` +
  `.cubuk{position:absolute;left:0;right:0;top:0;background:#131313;display:flex;align-items:center;justify-content:space-between;font-family:Kalin;color:#F2F2F0}` +
  `.solma{position:absolute;left:0;right:0;bottom:0;height:88px;background:linear-gradient(rgba(19,19,19,0),#131313 24%)}` +
  `.golge{position:absolute;height:60px;border-radius:50%;background:rgba(16,27,51,.4);filter:blur(12px)}` +
  `.baslik{position:absolute;width:${W - 144}px}h1{font:100px/1.04 Kara;letter-spacing:-2px;white-space:nowrap}p{font:50px/1.2 Kalin;margin-top:14px;opacity:.82}` +
  (IOS ? `.tel{border-radius:${TEL_W * 0.165}px}.ekran{border-radius:${TEL_W * 0.135}px}.ekran .iosresim{position:absolute;left:0;height:auto}h1{font-size:108px}p{font-size:54px}` : "");
const sayfa =
  `<!doctype html><meta charset="utf-8"><style>${stil}</style>` +
  zemin() + SAYFALAR.map((_, i) => telefon(i)).join("") + SAYFALAR.map(baslik).join("");

const CHROME = [process.env.CHROME_YOLU, "C:/Program Files/Google/Chrome/Application/chrome.exe", "/usr/bin/google-chrome"].find((p) => p && existsSync(p));
const cek = async (ad, icerik, en, boy, olcek) => {
  const html = join(malzeme, `${ad}.html`);
  const ham = join(malzeme, `${ad}.ham.png`);
  writeFileSync(html, icerik);
  await promisify(execFile)(CHROME, [
    "--headless=new", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files", `--user-data-dir=${join(malzeme, `profil-${ad}`)}`,
    `--force-device-scale-factor=${olcek}`, `--window-size=${en},${boy}`, "--virtual-time-budget=4000", `--screenshot=${ham}`, pathToFileURL(html).href,
  ], { timeout: 50000 });
  return readFileSync(ham);
};

// Geniş tanıtım görseli (özellik grafiği, 1024x500): aynı yol, aynı telefonlar
const genisSayfa = () => {
  const yol = "M-40 424C170 424 330 446 480 392S640 214 790 222S960 330 1070 318";
  const c = (renk, en, ek = "") => `<path d="${yol}" fill="none" stroke="${renk}" stroke-width="${en}" ${ek}/>`;
  const tel = (no, x, y) => {
    const k = 212 / TEL_W;
    return `<div style="position:absolute;left:${x}px;top:${y}px;width:${TEL_W}px;height:${TEL_H}px;transform:scale(${k});transform-origin:0 0">${telefon(no - 1).replace(/left:[\d.]+px;top:[\d.]+px;width/, `left:${TEL_W * 0.05}px;top:${TEL_H - 34}px;width`).replace(/class="tel" style="[^"]+"/, 'class="tel" style="left:0;top:0"')}</div>`;
  };
  return (
    `<!doctype html><meta charset="utf-8"><style>${stil}body{width:1024px;height:500px}.ad{position:absolute;left:48px;top:44px;display:flex;align-items:center;gap:14px;font:30px/1 Kalin}.ad img{width:56px;height:56px;border-radius:14px}` +
    `h1{position:absolute;left:48px;top:122px;font-size:56px;letter-spacing:-1.2px}p{position:absolute;left:48px;top:250px;font-size:27px;margin:0}</style>` +
    `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="500" viewBox="0 0 1024 500"><defs><linearGradient id="gok"><stop offset=".12" stop-color="#86CDF5"/><stop offset=".55" stop-color="#7FDDBB"/><stop offset=".92" stop-color="#F8DA63"/></linearGradient></defs>` +
    `<rect width="1024" height="500" fill="url(#gok)"/>${c("#101B33", 112, 'opacity=".16" transform="translate(0 7)"')}${c("#FFFFFF", 109)}${c("#3E4653", 100)}${c("#FFFFFF", 89)}${c("#3E4653", 84)}${c("#FFFFFF", 3.6, 'stroke-dasharray="24 18"')}` +
    agac(436, 312, 23, 4) + cali(500, 470, 17, 8) + cali(1014, 452, 15, 5) + agac(516, 44, 25, 13) +
    arac("otomobil", "#F0561D", 118, 446, 84, 38, 2) + arac("motosiklet", "#2456B8", 214, 409, 54, 23, 183) + arac("servis", "#F2B632", 356, 452, 104, 39, -5) + `</svg>` +
    tel(4, 556, 58) + tel(1, 790, 26) +
    `<div class="ad"><img src="simge.png">Ehliyet Ustası</div><h1>Ehliyet sınavına<br>cebinden hazırlan</h1><p>İnternetsiz ve üyeliksiz</p>`
  );
};

const [resim, genis] = await Promise.all([cek("panorama", sayfa, EN, H, OLCEK), IOS ? null : cek("genis", genisSayfa(), 1024, 500, 2)]);
if (genis) await sharp(genis).resize(1024, 500).removeAlpha().png({ compressionLevel: 9 }).toFile(join(cikti, "genis-gorsel.png"));
// Saydamlık kanalı olmayan PNG. Play: 1080x1920, App Store 6,9 inç iPhone: 1320x2868
const en = W * OLCEK;
const boy = IOS ? 2868 : H;
for (const [i, s] of SAYFALAR.entries())
  await sharp(resim).extract({ left: i * en, top: 0, width: en, height: boy }).removeAlpha().png({ compressionLevel: 9 }).toFile(join(cikti, `${s.ad}.png`));
await sharp(resim).removeAlpha().resize(3240).jpeg({ quality: 90 }).toFile(join(malzeme, "panorama.jpg"));
console.log("tamam", SAYFALAR.length);
