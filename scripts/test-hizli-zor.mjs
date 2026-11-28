// 10 Soruluk Hızlı Karma Test ve Zor MEB Soruları kalite testleri.
// Çalıştır: node --test scripts/test-hizli-zor.mjs
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

function soruDosyalariniOku() {
  const dir = path.resolve("src/data/sorular");
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".ts") && f !== "index.ts")
    .map((f) => ({ dosya: f, metin: fs.readFileSync(path.join(dir, f), "utf8") }));
}

test("hızlı karma test için tüm 4 derste, animasyonlu ve görsel işaret havuzlarında yeterli soru vardır", () => {
  const dosyalar = soruDosyalariniOku();
  const tumMetin = dosyalar.map((d) => d.metin).join("\n");
  const senaryoMetin = dosyalar.find((d) => d.dosya === "senaryo.ts")?.metin ?? "";

  assert.ok((senaryoMetin.match(/dersId:\s*"trafik"/g) || []).length >= 1);
  assert.ok((tumMetin.match(/gorselIsaretId:\s*"/g) || []).length >= 10);
  assert.ok((tumMetin.match(/dersId:\s*"ilkyardim"/g) || []).length >= 2);
  assert.ok((tumMetin.match(/dersId:\s*"motor"/g) || []).length >= 2);
  assert.ok((tumMetin.match(/dersId:\s*"adab"/g) || []).length >= 2);
});

test("zor MEB soruları kampı için en az 50 adet zor soru mevcuttur", () => {
  const tumMetin = soruDosyalariniOku().map((d) => d.metin).join("\n");
  const zorSayisi = (tumMetin.match(/zorluk:\s*"zor"/g) || []).length;
  assert.ok(zorSayisi >= 50, `En az 50 zor soru bekleniyordu, mevcut: ${zorSayisi}`);
});
