// 60 Saniyede Levha ve Gösterge Avı testleri.
// Çalıştır: node --test scripts/test-av-oyunu.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { GOSTERGE_LAMBALARI } from "../src/data/gostergeler.ts";
import { avKapakSvg, gostergeSvg } from "../src/animations/gostergeMotoru.ts";
import { TRAFIK_ISARETLERI } from "../src/data/isaretler.ts";
import {
  AV_BONUS_SERI,
  AV_BONUS_SURE_SN,
  avDereceHesapla,
  avLevhaHavuzu,
  avSorusuUret,
  ayniAnlamda,
  komboCarpani,
  puanHesapla,
} from "../src/utils/avOyunu.ts";

// isaretImageMap.ts require() kullandığı için Node'da yüklenemez; kimlik → dosya eşlemesi metinden okunur
const HARITA = new Map(
  [...readFileSync(new URL("../src/data/isaretImageMap.ts", import.meta.url), "utf8").matchAll(
    /"([^"]+)":\s*require\("\.\.\/\.\.\/([^"]+)"\)/g
  )].map((m) => [m[1], m[2]])
);
const LEVHALAR = avLevhaHavuzu(TRAFIK_ISARETLERI, (id) => HARITA.has(id));

test("katalogdaki her levhanın resmi var (trafik ışıkları uygulamada çizilir)", () => {
  const cizilen = ["is-28", "is-29", "is-30", "is-46", "is-50"];
  const eksik = TRAFIK_ISARETLERI.filter((l) => !HARITA.has(l.id)).map((l) => l.id);
  assert.deepEqual(eksik.sort(), cizilen);
  for (const dosya of HARITA.values()) assert.ok(existsSync(new URL(`../${dosya}`, import.meta.url)), dosya);
});

test("av yalnızca gerçek resmi olan levhaları sorar", () => {
  assert.ok(LEVHALAR.length >= 60, `havuz çok küçük: ${LEVHALAR.length}`);
  for (const l of LEVHALAR) {
    assert.ok(existsSync(new URL(`../${HARITA.get(l.id)}`, import.meta.url)), `${l.id} resmi yok`);
  }
  const izinli = new Set(LEVHALAR.map((l) => l.id));
  for (let i = 0; i < 3000; i++) {
    const s = avSorusuUret("levha", LEVHALAR, GOSTERGE_LAMBALARI);
    assert.ok(izinli.has(s.id), `${s.id} havuz dışında`);
    assert.equal(TRAFIK_ISARETLERI.find((l) => l.id === s.id).ad, s.secenekler[s.dogruIndex]);
  }
});

test("av şıklarında anlamı örtüşen iki levha birlikte çıkmaz", () => {
  const adla = new Map(LEVHALAR.map((l) => [l.ad, l]));
  for (let i = 0; i < 20000; i++) {
    const s = avSorusuUret("levha", LEVHALAR, GOSTERGE_LAMBALARI);
    const siklar = s.secenekler.map((ad) => adla.get(ad));
    for (let a = 0; a < 4; a++)
      for (let b = a + 1; b < 4; b++)
        assert.ok(!ayniAnlamda(siklar[a], siklar[b]), `${siklar[a].ad} / ${siklar[b].ad}`);
  }
});

test("gösterge etiketi cevabı söylemez", () => {
  for (let i = 0; i < 2000; i++) {
    const s = avSorusuUret("gosterge", LEVHALAR, GOSTERGE_LAMBALARI);
    const etiket = s.altBilgi.toLocaleLowerCase("tr");
    for (const kelime of s.hedefAd.toLocaleLowerCase("tr").split(/[^a-zçğıöşü]+/).filter((k) => k.length > 3))
      assert.ok(!etiket.includes(kelime), `${s.altBilgi} → ${s.hedefAd}`);
  }
});

test("22 benzersiz gösterge lambasının tamamı geçerli ve Android SvgXml uyumlu SVG üretir", () => {
  assert.equal(GOSTERGE_LAMBALARI.length, 22);
  const idler = new Set(GOSTERGE_LAMBALARI.map((g) => g.id));
  assert.equal(idler.size, 22);

  for (const g of GOSTERGE_LAMBALARI) {
    const svg = gostergeSvg(g.id, g.renk, 108);
    assert.ok(svg.startsWith("<svg ") && svg.endsWith("</svg>"), `${g.id} geçersiz SVG`);
    assert.ok(!svg.includes("NaN") && !svg.includes("undefined") && !svg.includes("&amp;"), `${g.id} hatalı içerik`);
  }

  const kapak = avKapakSvg();
  assert.ok(kapak.startsWith("<svg ") && kapak.endsWith("</svg>"));
  assert.ok(!kapak.includes("&amp;") && !kapak.includes("NaN"));
});

test("kombo çarpanı ve 5'li seri +3 sn bonus süre hesabı doğrudur", () => {
  assert.equal(komboCarpani(1), 1);
  assert.equal(komboCarpani(2), 1);
  assert.equal(komboCarpani(3), 2);
  assert.equal(komboCarpani(6), 3);
  assert.equal(komboCarpani(10), 4);

  const p4 = puanHesapla(4);
  assert.equal(p4.kazanilanPuan, 20);
  assert.equal(p4.bonusSureSn, 0);

  const p5 = puanHesapla(AV_BONUS_SERI);
  assert.equal(p5.kazanilanPuan, 20);
  assert.equal(p5.bonusSureSn, AV_BONUS_SURE_SN);

  const p10 = puanHesapla(10);
  assert.equal(p10.kazanilanPuan, 40);
  assert.equal(p10.bonusSureSn, AV_BONUS_SURE_SN);
});

test("tüm 3 oyun modu da benzersiz 4 şıklı ve geçerli doğru indeksli sorular üretir", () => {
  for (const mod of ["karma", "levha", "gosterge"]) {
    const gorulen = [];
    for (let i = 0; i < 30; i++) {
      const s = avSorusuUret(mod, LEVHALAR, GOSTERGE_LAMBALARI, gorulen);
      assert.equal(s.secenekler.length, 4, `${mod} 4 şık olmalı`);
      assert.equal(new Set(s.secenekler).size, 4, `${mod} şıklar benzersiz olmalı`);
      assert.ok(s.dogruIndex >= 0 && s.dogruIndex < 4);
      assert.equal(s.secenekler[s.dogruIndex], s.hedefAd);
      if (mod === "levha") assert.equal(s.tur, "levha");
      if (mod === "gosterge") assert.equal(s.tur, "gosterge");
      gorulen.push(s.id);
    }
  }
});

test("derece hesaplaması her skor aralığında anlamlı unvan döner", () => {
  assert.equal(avDereceHesapla(0, 0).unvan, "Isınma Turu");
  assert.equal(avDereceHesapla(80, 5).unvan, "İyi Yoldasın");
  assert.equal(avDereceHesapla(160, 10).unvan, "Keskin Göz");
  assert.equal(avDereceHesapla(300, 18).unvan, "Efsane Sürücü");
});
