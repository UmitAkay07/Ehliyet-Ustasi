// 2026-12-24 denetiminde bulunan hataların geri gelmesini önleyen testler.
// Çalıştır: node --test scripts/test-denetim.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { sikSirasi } from "../src/utils/sikSirasi.ts";
import { metniBol, SES_PARCA_SINIRI } from "../src/utils/metinBol.ts";
import { gunIndeksi } from "../src/utils/gunSecimi.ts";

test("şıklar oturumdan oturuma yer değiştirir, aynı oturumda sabit kalır", () => {
  const s = ["elma", "armut", "kiraz", "üzüm"];
  const yer = [0, 0, 0, 0];
  for (let t = 0; t < 4000; t++) {
    const sira = sikSirasi("ornek-01", s, t * 7919);
    assert.deepEqual([...sira].sort(), [0, 1, 2, 3]);
    assert.deepEqual(sira, sikSirasi("ornek-01", s, t * 7919));
    yer[sira.indexOf(1)]++;
  }
  for (const n of yer) assert.ok(n > 850 && n < 1150, `doğru şık dengesiz dağılıyor: ${yer}`);
});

test("öncüllü şıklar düzenini korur, sayılar küçükten büyüğe dizilir", () => {
  assert.deepEqual(sikSirasi("a", ["Yalnız I", "I ve II", "II ve III", "I, II ve III"], 5), [0, 1, 2, 3]);
  assert.deepEqual(sikSirasi("a", ["90", "50", "120", "110"], 5), [1, 0, 3, 2]);
  assert.deepEqual(sikSirasi("a", ["10 metre", "5 metre", "3 metre", "15 metre"], 5), [2, 1, 0, 3]);
});

test("sesli okuma metni sınırı aşmaz ve kelime kaybetmez", () => {
  const metin = "Bu bir deneme cümlesidir. ".repeat(400);
  const parcalar = metniBol(metin);
  assert.ok(parcalar.length > 1);
  for (const p of parcalar) assert.ok(p.length <= SES_PARCA_SINIRI);
  assert.equal(parcalar.join(" ").replace(/\s+/g, " "), metin.trim());
  assert.deepEqual(metniBol("kısa"), ["kısa"]);
  assert.equal(metniBol("x".repeat(9000)).join("").length, 9000);
});

test("günün sorusu bütün havuz bitmeden tekrar etmez ve komşu günler yan yana sorulara düşmez", () => {
  const adet = 680;
  const gorulen = new Set();
  let onceki = null;
  for (let g = 0; g < adet; g++) {
    const gun = new Date(Date.UTC(2026, 11, 24) + g * 86400000).toISOString().slice(0, 10);
    const i = gunIndeksi(gun, adet);
    assert.ok(!gorulen.has(i), "soru tekrar etti");
    gorulen.add(i);
    if (onceki !== null) assert.ok(Math.abs(i - onceki) > 50);
    onceki = i;
  }
});
