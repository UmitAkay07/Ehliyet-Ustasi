// Hızlı Tekrar Cep Kartları veri bütünlüğü testleri.
// Çalıştır: node --test scripts/test-cep-kartlari.mjs
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { CEP_KARTLARI } from "../src/data/cepKartlari.ts";

test("36 benzersiz cep kartı vardır ve 4 derse dengeli dağılmıştır", () => {
  assert.equal(CEP_KARTLARI.length, 36);
  const idler = new Set(CEP_KARTLARI.map((k) => k.id));
  assert.equal(idler.size, 36);

  const dagilim = { trafik: 0, ilkyardim: 0, motor: 0, adab: 0 };
  for (const k of CEP_KARTLARI) {
    assert.ok(k.onYuz.trim().length >= 12, `${k.id} ön yüz çok kısa`);
    assert.ok(k.arkaYuz.trim().length >= 30, `${k.id} arka yüz çok kısa`);
    assert.ok(k.vurguluDeger.trim().length >= 3, `${k.id} vurgulu değer boş`);
    assert.ok(k.ipucu.trim().length >= 10, `${k.id} ipucu çok kısa`);
    dagilim[k.dersId] += 1;
  }
  assert.ok(dagilim.trafik >= 8);
  assert.ok(dagilim.ilkyardim >= 8);
  assert.ok(dagilim.motor >= 8);
  assert.ok(dagilim.adab >= 8);
});

test("her cep kartı gerçekten var olan bir konuId'ye bağlıdır", () => {
  const konuDosyalari = [
    "src/data/konular/trafik.ts",
    "src/data/konular/ilkyardim.ts",
    "src/data/konular/motor.ts",
    "src/data/konular/adab.ts",
  ];
  const gecerliKonuIdler = new Set();
  for (const f of konuDosyalari) {
    const txt = fs.readFileSync(path.resolve(f), "utf8");
    for (const m of txt.matchAll(/^\s{4}id:\s*"([^"]+)"/gm)) gecerliKonuIdler.add(m[1]);
  }
  for (const k of CEP_KARTLARI) {
    assert.ok(gecerliKonuIdler.has(k.konuId), `${k.id} geçersiz konuId: ${k.konuId}`);
  }
});
