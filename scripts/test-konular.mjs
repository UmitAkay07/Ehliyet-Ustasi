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
  konuKapakSvg,
} from "../src/animations/konuKapakMotoru.ts";
import {
  KONU_ANIM_IDS,
  KONU_GORSEL_IDS,
  KONU_GORSEL_META,
  konuGorselSvg,
} from "../src/animations/konuGorselMotoru.ts";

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

    for (const t of [0, 0.25, 0.5, 0.75]) {
      const svg = konuKapakSvg(id, t);
      assert.ok(svg.startsWith("<svg ") && svg.endsWith("</svg>"), `${id} SVG yapısı bozuk`);
      assert.ok(!svg.includes("NaN") && !svg.includes("Infinity") && !svg.includes("undefined"), `${id} SVG geçersiz sayı/değer içeriyor`);
      assert.ok(!svg.includes("&amp;"), `${id} SVG içinde Android SvgXml uyumsuz &amp; bulunmamalı`);
    }
  }
});

test("4 eğitmen karakterinin avatar SVG'si geçerlidir", () => {
  for (const id of Object.keys(EGITMENLER)) {
    const svg = karakterAvatarSvg(id, 44);
    assert.ok(svg.startsWith("<svg ") && svg.endsWith("</svg>"), `${id} avatar SVG bozuk`);
    assert.ok(!svg.includes("NaN") && !svg.includes("undefined"));
  }
});

test("35 bölüm görseli ve 16 animasyon geçerli SVG üretir (koyu & açık tema)", () => {
  assert.ok(KONU_GORSEL_IDS.length >= 35, `En az 35 görsel bekleniyor, mevcut: ${KONU_GORSEL_IDS.length}`);
  assert.ok(KONU_ANIM_IDS.size >= 16, `En az 16 animasyon bekleniyor, mevcut: ${KONU_ANIM_IDS.size}`);

  for (const id of KONU_GORSEL_IDS) {
    assert.ok(KONU_GORSEL_META[id], `${id} meta eksik`);
    for (const karanlik of [true, false]) {
      const fazlar = KONU_ANIM_IDS.has(id) ? [0, 0.25, 0.5, 0.75] : [0];
      for (const t of fazlar) {
        const svg = konuGorselSvg(id, t, karanlik);
        assert.ok(svg.startsWith("<svg ") && svg.endsWith("</svg>"), `${id} SVG bozuk`);
        assert.ok(!svg.includes("NaN") && !svg.includes("Infinity") && !svg.includes("undefined"), `${id} geçersiz değer içeriyor`);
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
