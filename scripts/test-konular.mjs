// Konu anlatımları, çizgi film kapakları ve bölüm görselleri kalite testleri.
// Çalıştır: node --test scripts/test-konular.mjs
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  EGITMENLER,
  KONU_KAPAK_IDS,
  KONU_KAPAK_META,
  karakterAvatarSvg,
} from "../src/animations/konuKapakMotoru.ts";
import { KONU_ANIM_IDS, KONU_BILGI_IDS, KONU_GORSEL_IDS, KONU_GORSEL_META } from "../src/animations/konuGorselMotoru.ts";
import { KAPAK_FILM_IDS, kapakFilmi } from "../src/animations/kapakFilmleri.ts";
import { KONU_FILM_ADIMLARI, konuFilmi } from "../src/animations/konuFilmleri.ts";
import { KONU_BILGILERI } from "../src/animations/konuBilgileri.ts";
import { CIZILEN_ISARET_IDS, isaretCizimSvg } from "../src/animations/cizim/isaretCizimleri.ts";
import { MANEVRA_SIMGE_IDS, manevraSimgeSvg } from "../src/animations/manevraSimgeleri.ts";
import { avKapakSvg } from "../src/animations/gostergeMotoru.ts";
import { filmDerle, filmSvg } from "../src/animations/cizim/film.ts";

/** SVG'nin telefonda hata vermeden çizilebilmesi için aranan koşullar */
function svgSaglam(svg, ad) {
  assert.ok(!/NaN|Infinity|undefined|null/.test(svg), `${ad} geçersiz sayı/değer içeriyor`);
  assert.ok(!svg.includes("&"), `${ad} içinde & bulunmamalı (Android SvgXml)`);
  const idler = [...svg.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(new Set(idler).size, idler.length, `${ad} içinde yinelenen renk geçişi kimliği var`);
  for (const [, id] of svg.matchAll(/url\(#([^)]+)\)/g)) assert.ok(idler.includes(id), `${ad} tanımsız renk geçişi: ${id}`);
  let derinlik = 0;
  for (const [etiket] of svg.matchAll(/<\/?[a-zA-Z][^>]*>/g)) {
    if (etiket.startsWith("</")) derinlik--;
    else if (!etiket.endsWith("/>")) derinlik++;
    assert.ok(derinlik >= 0, `${ad} fazladan kapanan etiket`);
  }
  assert.equal(derinlik, 0, `${ad} kapanmayan etiket var`);
}
function filmSaglam(film, ad) {
  const gez = (k, yol) => {
    if (k.svg) svgSaglam(k.svg, yol);
    k.alt.forEach((a, i) => gez(a, `${yol}.${i}`));
  };
  const d = filmDerle(film);
  svgSaglam(film.zemin, `${ad} zemin`);
  d.katmanlar.forEach((k, i) => gez(k, `${ad} katman ${i}`));
  for (const t of [0, 0.25, 0.5, 0.75, 1]) assert.ok(!/NaN|Infinity|undefined/.test(filmSvg(film, t)), `${ad} t=${t}`);
}

const KONU_DOSYALARI = [
  { dosya: "src/data/konular/trafik.ts", ders: "trafik", beklenen: 12 },
  { dosya: "src/data/konular/ilkyardim.ts", ders: "ilkyardim", beklenen: 7 },
  { dosya: "src/data/konular/motor.ts", ders: "motor", beklenen: 8 },
  { dosya: "src/data/konular/adab.ts", ders: "adab", beklenen: 5 },
];

function konuDosyalariniOku() {
  return KONU_DOSYALARI.map((k) => ({
    ...k,
    metin: fs.readFileSync(path.resolve(k.dosya), "utf8"),
  }));
}

function konuIdleriniCikar(metin) {
  return [...metin.matchAll(/^\s{4}id:\s*"([^"]+)"/gm)].map((m) => m[1]);
}

test("4 derste tam 32 benzersiz konu vardır (12 + 7 + 8 + 5)", () => {
  const dosyalar = konuDosyalariniOku();
  const tumIdler = [];
  for (const d of dosyalar) {
    const idler = konuIdleriniCikar(d.metin);
    assert.equal(idler.length, d.beklenen, `${d.dosya} beklenen konu sayısı`);
    tumIdler.push(...idler);
  }
  assert.equal(tumIdler.length, 32);
  assert.equal(new Set(tumIdler).size, 32, "Tekrarlayan konu ID olmamalı");
});

test("32 konunun her birinin benzersiz çizgi film kapak sahnesi ve konuşma balonu vardır", () => {
  const dosyalar = konuDosyalariniOku();
  const tumIdler = dosyalar.flatMap((d) => konuIdleriniCikar(d.metin));
  assert.equal(KONU_KAPAK_IDS.length, 32);

  const balonlar = new Set();
  for (const id of tumIdler) {
    const meta = KONU_KAPAK_META[id];
    assert.ok(meta, `${id} için kapak metadatası eksik`);
    const balon = `${meta.balon1}|${meta.balon2}`;
    assert.ok(!balonlar.has(balon), `${id} konuşma balonu tekrar ediyor: ${balon}`);
    balonlar.add(balon);

    const film = kapakFilmi(id);
    assert.ok(film, `${id} kapak filmi eksik`);
    filmSaglam(film, id);
  }
  assert.deepEqual([...KAPAK_FILM_IDS].sort(), [...tumIdler].sort());
});

test("4 eğitmen karakterinin avatar SVG'si geçerlidir", () => {
  for (const id of Object.keys(EGITMENLER)) {
    const svg = karakterAvatarSvg(id, 44);
    assert.ok(svg.startsWith("<svg ") && svg.endsWith("</svg>"), `${id} avatar SVG bozuk`);
    assert.ok(!svg.includes("NaN") && !svg.includes("undefined"));
  }
});

test("35 bölüm görseli: 16 film ve 19 resimli bilgi kartı sağlamdır (koyu & açık tema)", () => {
  assert.ok(KONU_GORSEL_IDS.length >= 35, `En az 35 görsel bekleniyor, mevcut: ${KONU_GORSEL_IDS.length}`);
  assert.ok(KONU_ANIM_IDS.size >= 16, `En az 16 animasyon bekleniyor, mevcut: ${KONU_ANIM_IDS.size}`);
  for (const id of KONU_GORSEL_IDS) {
    assert.ok(KONU_GORSEL_META[id], `${id} meta eksik`);
    assert.notEqual(KONU_ANIM_IDS.has(id), KONU_BILGI_IDS.has(id), `${id} ya film ya kart olmalı`);
  }
  for (const id of KONU_ANIM_IDS) {
    for (const karanlik of [true, false]) filmSaglam(konuFilmi(id, karanlik), `${id} ${karanlik ? "koyu" : "açık"}`);
    const adimlar = KONU_FILM_ADIMLARI[id];
    assert.equal(adimlar[0].t, 0, `${id} açıklaması baştan başlamalı`);
    adimlar.forEach((a, i) => {
      assert.ok(a.baslik && a.metin, `${id} boş açıklama`);
      if (i) assert.ok(a.t > adimlar[i - 1].t && a.t < 1, `${id} açıklama sırası bozuk`);
    });
  }
  for (const id of KONU_BILGI_IDS) {
    for (const b of KONU_BILGILERI[id].bolumler) {
      assert.ok(b.ogeler.length > 0);
      for (const o of b.ogeler) {
        assert.ok(o.baslik && o.metin, `${id} boş öğe`);
        svgSaglam(o.cizim, `${id} / ${o.baslik}`);
      }
    }
  }
});

test("Konu bölümlerindeki tüm gorsel referansları geçerlidir ve aynı konuda tekrar etmez", () => {
  const dosyalar = konuDosyalariniOku();
  for (const d of dosyalar) {
    const bloklar = d.metin.split(/\n  \{\n    id: "/).slice(1);
    for (const b of bloklar) {
      const id = b.slice(0, b.indexOf('"'));
      const bolumGorselleri = [...b.matchAll(/^\s+gorsel:\s*"([^"]+)"/gm)].map((m) => m[1]);
      const gorulen = new Set();
      for (const g of bolumGorselleri) {
        assert.ok(KONU_GORSEL_META[g], `${id} içindeki gorsel geçersiz: ${g}`);
        assert.ok(!gorulen.has(g), `${id} içinde aynı görsel iki kez kullanılmış: ${g}`);
        gorulen.add(g);
      }
    }
  }
});

test("Eski hatalı MEB ifadeleri ve yazım yanlışları tamamen temizlenmiştir", () => {
  const tumMetin = konuDosyalariniOku()
    .map((d) => d.metin)
    .join("\n");

  const yasakli = [
    /cenaze arac[ıi].*ge[çc]i[şs]\s+[üu]st[üu]nl[üu][ğg][üu]\s+vard[ıi]r/i,
    /kasişleri/i,
    /vitesde/i,
    // 2026'da değişen ya da kaynağı olmayan eski kurallar
    /3 kez kırmızı ışık \/ hız/i,
    /135 cm'den kısa/i,
    /reddetme 2 yıl/i,
    /EN GEÇ 5 İŞ GÜNÜ/i,
    /burun kanatları 5 d/i,
  ];
  for (const r of yasakli) {
    assert.ok(!r.test(tumMetin), `Yasaklı/hatalı ifade bulundu: ${r}`);
  }
});

test("Kritik güncel MEB müfredat bilgileri eksiksiz yer almaktadır", () => {
  const tumMetin = konuDosyalariniOku()
    .map((d) => d.metin)
    .join("\n");

  const zorunlu = [
    "CİPS",
    "140",
    "30 km/s",
    "75 CEZA PUANINI",
    "GEVŞETİLMEZ ve AÇILMAZ",
    "Rentek",
    "1.6 MM",
    "4,5 SAAT",
    "EN GEÇ 10 GÜN",
    "V (Vantilatör) Kayışı",
    "Siyah Duman",
    "Mavi Duman",
    "Beyaz Duman",
    "Fasılalı Yanıp Sönen Kırmızı",
  ];
  for (const k of zorunlu) {
    assert.ok(tumMetin.includes(k), `Kritik MEB bilgisi eksik: ${k}`);
  }
});

test("Küçük çizimler sağlamdır: ders simgeleri, çizilen işaretler, Levha Avı kapağı", () => {
  const dersler = fs.readFileSync("src/data/direksiyon.ts", "utf8");
  const dersIdleri = [...new Set([...dersler.matchAll(/id:\s*"(dr-[^"]+)"/g)].map((m) => m[1]))];
  assert.deepEqual([...MANEVRA_SIMGE_IDS].sort(), dersIdleri.sort());
  for (const id of MANEVRA_SIMGE_IDS) svgSaglam(manevraSimgeSvg(id, "#F2652B"), id);
  svgSaglam(avKapakSvg(), "av kapağı");
  for (const id of CIZILEN_ISARET_IDS) svgSaglam(isaretCizimSvg(id), id);

  // Kataloktaki her işaretin ya resmî görseli ya çizimi vardır
  const katalog = [...fs.readFileSync("src/data/isaretler.ts", "utf8").matchAll(/^\s{4}id:\s*"([^"]+)"/gm)].map((m) => m[1]);
  const resimli = new Set([...fs.readFileSync("src/data/isaretImageMap.ts", "utf8").matchAll(/^\s*"?([\w-]+)"?:\s*require/gm)].map((m) => m[1]));
  assert.ok(katalog.length > 300);
  assert.deepEqual(katalog.filter((id) => !resimli.has(id) && !CIZILEN_ISARET_IDS.includes(id)), []);
});
