// Puan isteği kuralı testleri. Çalıştır: node --test scripts/test-puan-istegi.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { iyiSonucMu, puanIstegiAcilmali, puanIstegiSayisi, PUAN_ISTEGI_MAKS, PUAN_ISTEGI_ARALIK_MS } from "../src/utils/puanKurali.ts";

const T0 = 1_800_000_000_000;

test("hiç gösterilmediyse hemen açılır", () => {
  assert.equal(puanIstegiAcilmali({ gosterildi: false }, T0, false), true);
});

test("yalnızca %70 ve üstü sonuçtan sonra istenir", () => {
  assert.equal(iyiSonucMu(35, 50), true);
  assert.equal(iyiSonucMu(34, 50), false);
  assert.equal(iyiSonucMu(7, 10), true);
  assert.equal(iyiSonucMu(0, 0), false);
});

test("puan verdiyse bir daha sorulmaz", () => {
  assert.equal(puanIstegiAcilmali({ gosterildi: true, sayi: 1, son: T0 - 10 * PUAN_ISTEGI_ARALIK_MS, verdi: true }, T0, false), false);
});

test("puan vermediyse 24 saat sonra tekrar sorulur, öncesinde sorulmaz", () => {
  const d = { gosterildi: true, sayi: 1, son: T0 };
  assert.equal(puanIstegiAcilmali(d, T0 + PUAN_ISTEGI_ARALIK_MS - 1, false), false);
  assert.equal(puanIstegiAcilmali(d, T0 + PUAN_ISTEGI_ARALIK_MS, false), true);
});

test("en fazla 3 kez sorulur", () => {
  const d = { gosterildi: true, sayi: PUAN_ISTEGI_MAKS, son: T0 };
  assert.equal(puanIstegiAcilmali(d, T0 + 100 * PUAN_ISTEGI_ARALIK_MS, false), false);
  assert.equal(puanIstegiAcilmali({ ...d, sayi: PUAN_ISTEGI_MAKS - 1 }, T0 + 100 * PUAN_ISTEGI_ARALIK_MS, false), true);
});

test("eski kayıt (yalnızca gosterildi=true) bir gösterim sayılır; zamanı yoksa hemen sorulabilir", () => {
  assert.equal(puanIstegiSayisi({ gosterildi: true }), 1);
  assert.equal(puanIstegiSayisi({ gosterildi: false }), 0);
  assert.equal(puanIstegiAcilmali({ gosterildi: true }, T0, false), true);
});

test("1.0.x'te Google'ın eski penceresi görüldüyse hiç sorulmaz", () => {
  assert.equal(puanIstegiAcilmali({ gosterildi: false }, T0, true), false);
});
