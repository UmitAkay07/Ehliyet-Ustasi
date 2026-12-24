// Senaryo sahneleri testleri.  Çalıştır: npm run test:sahne
// Tüm 40 animasyonlu sahnenin geometrik doğruluğunu, çarpışmasızlığını ve SVG bütünlüğünü denetler.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  ARAC_UZUNLUK,
  COCUK_YARICAP,
  YAYA_YARICAP,
  aciHesapla,
  aracDaireleri,
  enYakinMesafe,
  konumHesapla,
  sahneTamSvg,
  sinyalAcikMi,
  zeminSvg,
} from "../src/animations/sahne.ts";
import { SENARYO_SAHNELERI } from "../src/data/senaryolar.ts";

const ORNEK = 400;
const adimlar = Array.from({ length: ORNEK + 1 }, (_, i) => i / ORNEK);
const sahne = (id) => SENARYO_SAHNELERI[id];

// ---------------------------------------------------------------- motor

test("konumHesapla: uç noktalar, duraklama ve sınır dışı t", () => {
  const k = [[0, 0, 10], [0.4, 40, 10], [0.6, 40, 10], [1, 100, 10]];
  assert.deepEqual(konumHesapla(k, 0), { x: 0, y: 10 });
  assert.deepEqual(konumHesapla(k, 1), { x: 100, y: 10 });
  assert.deepEqual(konumHesapla(k, -5), { x: 0, y: 10 });
  assert.deepEqual(konumHesapla(k, 7), { x: 100, y: 10 });
  assert.equal(konumHesapla(k, 0.5).x, 40, "duraklama süresince konum sabit");
  assert.deepEqual(konumHesapla([], 0.5), { x: 0, y: 0 });
  assert.deepEqual(konumHesapla([[0, 3, 4]], 0.5), { x: 3, y: 4 });
});

test("konumHesapla: hareket tek yönlü (geri gitmez) ve süreklidir", () => {
  const k = [[0, 4, 34.5], [0.3, 31, 34.5], [0.62, 31, 34.5], [1, 96, 34.5]];
  let onceki = -Infinity;
  for (const t of adimlar) {
    const { x } = konumHesapla(k, t);
    assert.ok(x >= onceki - 1e-9, `t=${t}: geri gitti`);
    if (onceki !== -Infinity) assert.ok(x - onceki < 3, `t=${t}: zıpladı (${x - onceki})`);
    onceki = x;
  }
});

test("aciHesapla: doğuya 0, kuzeye -90 derece, dururken son yönü korur", () => {
  const dogu = [[0, 0, 30], [1, 100, 30]];
  assert.ok(Math.abs(aciHesapla(dogu, 0.5)) < 1e-6);
  const kuzey = [[0, 50, 60], [1, 50, 0]];
  assert.ok(Math.abs(aciHesapla(kuzey, 0.5) + Math.PI / 2) < 1e-6);
  const dur = [[0, 0, 30], [0.4, 40, 30], [1, 40, 30]];
  assert.ok(Math.abs(aciHesapla(dur, 0.9)) < 1e-6, "durduktan sonra yön korunur");
});

test("sinyal: pencere dışında kapalı, içinde yanıp söner (sol/sağ/dörtlü)", () => {
  const arac = { renk: "yesil", kareler: [[0, 0, 0], [1, 1, 1]], sinyal: { taraf: "dortlu", zaman: [0.2, 0.6] } };
  assert.equal(sinyalAcikMi(arac, 0.1), false);
  assert.equal(sinyalAcikMi(arac, 0.9), false);
  const acik = adimlar.filter((t) => t >= 0.2 && t <= 0.6 && sinyalAcikMi(arac, t)).length;
  const kapali = adimlar.filter((t) => t >= 0.2 && t <= 0.6 && !sinyalAcikMi(arac, t)).length;
  assert.ok(acik > 20 && kapali > 20, "yanıp sönmeli");
});

// ---------------------------------------------------------------- veri bütünlüğü

test("40 senaryo sorusunun hepsinin sahnesi var ve fazladan sahne yok", () => {
  const metin = readFileSync(new URL("../src/data/sorular/senaryo.ts", import.meta.url), "utf8");
  const idler = [...metin.matchAll(/id:\s*"(sen-\d+)"/g)].map((m) => m[1]);
  assert.equal(idler.length, 40);
  for (const id of idler) assert.ok(SENARYO_SAHNELERI[id], `${id} için sahne yok`);
  for (const id of Object.keys(SENARYO_SAHNELERI)) assert.ok(idler.includes(id), `${id} soru dosyasında yok`);
});

test("her sahne geçerli: zaman anahtarları sıralı, 0'dan 1'e, sonlu sayılar, lejant var", () => {
  for (const [id, s] of Object.entries(SENARYO_SAHNELERI)) {
    assert.ok(s.araclar.length >= 1, `${id}: araç yok`);
    assert.ok(s.lejant.length >= 1, `${id}: lejant yok`);
    const hareketliler = [...s.araclar, ...(s.yayalar ?? [])];
    for (const h of hareketliler) {
      const k = h.kareler;
      assert.equal(k[0][0], 0, `${id}: ilk anahtar t=0 olmalı`);
      assert.equal(k[k.length - 1][0], 1, `${id}: son anahtar t=1 olmalı`);
      for (let i = 0; i < k.length; i++) {
        assert.ok(k[i].every(Number.isFinite), `${id}: sonlu olmayan sayı`);
        if (i > 0) assert.ok(k[i][0] >= k[i - 1][0], `${id}: t sıralı değil (${k[i - 1][0]} > ${k[i][0]})`);
      }
    }
  }
});

test("zeminSvg ve sahneTamSvg her sahnede geçerli ve NaN/Infinity içermez", () => {
  for (const [id, s] of Object.entries(SENARYO_SAHNELERI)) {
    const zemin = zeminSvg(s);
    assert.ok(zemin.startsWith("<svg") && zemin.endsWith("</svg>"), `${id}: geçersiz zemin SVG`);
    assert.ok(!zemin.includes("NaN") && !zemin.includes("Infinity"), `${id}: zemin NaN`);
    for (const t of [0, 0.25, 0.5, 0.75, 1]) {
      const tam = sahneTamSvg(s, t);
      assert.ok(tam.startsWith("<svg") && tam.endsWith("</svg>"), `${id}: geçersiz tam SVG`);
      assert.ok(!tam.includes("NaN") && !tam.includes("Infinity"), `${id} t=${t}: NaN`);
      assert.ok(!/&(?!amp;|lt;|gt;|quot;)/.test(tam), `${id}: kaçışsız & işareti`);
    }
  }
});

// ---------------------------------------------------------------- çarpışma

test("araçlar birbirine girmez (tüm 40 sahne, tüm anlar)", () => {
  const ihlaller = [];
  for (const [id, s] of Object.entries(SENARYO_SAHNELERI)) {
    for (let i = 0; i < s.araclar.length; i++) {
      for (let j = i + 1; j < s.araclar.length; j++) {
        for (const t of adimlar) {
          const bosluk = enYakinMesafe(aracDaireleri(s.araclar[i], t), aracDaireleri(s.araclar[j], t));
          if (bosluk < 0.25) {
            ihlaller.push(`${id} t=${t.toFixed(2)} ${s.araclar[i].etiket ?? i}/${s.araclar[j].etiket ?? j} boşluk=${bosluk.toFixed(2)}`);
          }
        }
      }
    }
  }
  assert.deepEqual(ihlaller.slice(0, 10), []);
});

test("yayalar araçların üstüne basmaz (tüm 40 sahne)", () => {
  const ihlaller = [];
  for (const [id, s] of Object.entries(SENARYO_SAHNELERI)) {
    for (const arac of s.araclar) {
      for (const yaya of s.yayalar ?? []) {
        const r = yaya.cocuk ? COCUK_YARICAP : YAYA_YARICAP;
        for (const t of adimlar) {
          const p = konumHesapla(yaya.kareler, t);
          const bosluk = enYakinMesafe(aracDaireleri(arac, t), [{ x: p.x, y: p.y, r }]);
          if (bosluk < 0.25) ihlaller.push(`${id} t=${t.toFixed(2)} boşluk=${bosluk.toFixed(2)}`);
        }
      }
    }
  }
  assert.deepEqual(ihlaller.slice(0, 10), []);
});

// ---------------------------------------------------------------- sürüş gerçekçiliği

test("şerit değiştiren araçlar yumuşak açıyla geçer, düz yolda duran araç düz durur", () => {
  const ihlaller = [];
  for (const [id, s] of Object.entries(SENARYO_SAHNELERI)) {
    if (["donel-kavsak", "otoyol-katilim", "kavsak-tek-yon"].includes(s.zemin)) continue;
    for (const a of s.araclar) {
      const k = a.kareler;
      if (Math.abs(k[k.length - 1][1] - k[0][1]) < 1) continue;
      const taban = k[k.length - 1][1] > k[0][1] ? 0 : Math.PI;
      const sapma = (t) => Math.abs(Math.atan2(Math.sin(aciHesapla(k, t) - taban), Math.cos(aciHesapla(k, t) - taban)) * (180 / Math.PI));
      const en = Math.max(...adimlar.map(sapma));
      if (en > 25) ihlaller.push(`${id} araç ${a.etiket}: ${en.toFixed(0)}°`);
      if (sapma(1) > 4) ihlaller.push(`${id} araç ${a.etiket}: sonda ${sapma(1).toFixed(0)}° yamuk`);
    }
  }
  assert.deepEqual(ihlaller, []);
});

// ---------------------------------------------------------------- pedagojik ve geometrik doğruluk

const KAVSAK_KUTU = { x0: 41, x1: 59, y0: 21, y1: 39 };
const kutuda = (x, y) => x > KAVSAK_KUTU.x0 && x < KAVSAK_KUTU.x1 && y > KAVSAK_KUTU.y0 && y < KAVSAK_KUTU.y1;

test("sıralama sorulan kavşaklarda araçlar cevabı ifşa etmez (kavşak girişinde bekler)", () => {
  for (const id of ["sen-01", "sen-06", "sen-09", "sen-19", "sen-21", "sen-26"]) {
    const s = sahne(id);
    for (const a of s.araclar) {
      assert.ok(a.etiket, `${id}: sıralama sorusunda araç numarası (etiket) olmalı`);
      for (const t of adimlar) {
        const p = konumHesapla(a.kareler, t);
        assert.ok(!kutuda(p.x, p.y), `${id} araç ${a.etiket} t=${t.toFixed(2)}: kavşak içine girmiş`);
      }
    }
  }
});

test("sen-07: 1 numaralı araç sollamadan vazgeçip sağ şeride döner", () => {
  const s = sahne("sen-07");
  const arac1 = s.araclar.find((a) => a.etiket === "1");
  const arac2 = s.araclar.find((a) => a.etiket === "2");
  const enSol = Math.min(...adimlar.map((t) => konumHesapla(arac1.kareler, t).y));
  assert.ok(enSol < 31, "sollamaya başlamalı");
  const son = konumHesapla(arac1.kareler, 1);
  assert.ok(Math.abs(son.y - 34.5) < 0.01, "sağ şeride dönmeli");
  assert.ok(son.x < konumHesapla(arac2.kareler, 1).x, "kamyonun arkasında kalmalı");
});

test("sen-14: dönel kavşakta 1 numaralı araç saat yönünün tersine döner, 2 dışarıda bekler", () => {
  const s = sahne("sen-14");
  const arac1 = s.araclar.find((a) => a.etiket === "1");
  const arac2 = s.araclar.find((a) => a.etiket === "2");
  const p0 = konumHesapla(arac1.kareler, 0);
  const p1 = konumHesapla(arac1.kareler, 1);
  assert.ok(Math.hypot(p0.x - 50, p0.y - 30) > 10 && Math.hypot(p1.x - 50, p1.y - 30) > 10);
  assert.ok(konumHesapla(arac2.kareler, 1).x + ARAC_UZUNLUK / 2 < 35, "2 numaralı araç adaya girmemeli");
});

test("sen-20: 1 numaralı araç 2'yi sollayıp güvenli mesafede sağ şeride döner", () => {
  const s = sahne("sen-20");
  const arac1 = s.araclar.find((a) => a.etiket === "1");
  const arac2 = s.araclar.find((a) => a.etiket === "2");
  const son1 = konumHesapla(arac1.kareler, 1);
  const son2 = konumHesapla(arac2.kareler, 1);
  assert.ok(Math.abs(son1.y - 34.5) < 0.01, "sağ şeritte bitmeli");
  assert.ok(son1.x - son2.x > 15, "güvenli mesafe bırakmalı");
});

test("sen-38: ambulans yaşam koridorundan geçerken 1 sola, 2 sağa açılır", () => {
  const s = sahne("sen-38");
  const a1 = s.araclar.find((a) => a.etiket === "1");
  const a2 = s.araclar.find((a) => a.etiket === "2");
  const amb = s.araclar.find((a) => a.tip === "ambulans");
  assert.ok(konumHesapla(a1.kareler, 0.5).y < 22, "1 sola yanaşmalı");
  assert.ok(konumHesapla(a2.kareler, 0.5).y > 38, "2 sağa yanaşmalı");
  assert.ok(konumHesapla(amb.kareler, 1).x > 85, "ambulans koridordan geçmeli");
});
