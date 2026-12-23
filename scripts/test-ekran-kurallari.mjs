// Tablet düzeni, "okundu" kuralı, hata testi sınırı ve bildirim rotaları.  Çalıştır: node --test scripts/test-ekran-kurallari.mjs
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { ekranDuzeni } from "../src/utils/ekranDuzeni.ts";
import { EN_AZ_OKUMA_MS, EN_COK_OKUMA_MS, gerekenOkumaMs, kalanOkumaMs } from "../src/utils/konuOkuma.ts";
import { HATA_TESTI_LIMITI, hataTestiSec } from "../src/utils/hataTesti.ts";
import { OTURUM_LIMITI } from "../src/utils/tekrar.ts";
import { BILDIRIM_ROTALARI, bildirimKimligi, bildirimRotasi, rotaAcilmali } from "../src/utils/bildirimRotasi.ts";

test("ekran düzeni: telefon tek sütun, dik tablet büyük yazı, yan tablet iki sütun", () => {
  assert.deepEqual(ekranDuzeni(411, 891), { tablet: false, ikiSutun: false, soruGenisligi: 720 });
  assert.deepEqual(ekranDuzeni(891, 411), { tablet: false, ikiSutun: false, soruGenisligi: 720 });
  assert.deepEqual(ekranDuzeni(800, 1280), { tablet: true, ikiSutun: false, soruGenisligi: 720 });
  assert.deepEqual(ekranDuzeni(1280, 800), { tablet: true, ikiSutun: true, soruGenisligi: 1120 });
});

test("konu hemen değil, yeterli süre geçince okundu sayılır", () => {
  assert.equal(gerekenOkumaMs(0), EN_AZ_OKUMA_MS);
  assert.equal(gerekenOkumaMs(3), 36_000);
  assert.equal(gerekenOkumaMs(30), EN_COK_OKUMA_MS);
  assert.equal(kalanOkumaMs(3, 1_000), 35_000);
  assert.equal(kalanOkumaMs(3, 60_000), 0);
  assert.equal(kalanOkumaMs(3, -5_000), 36_000, "saat geri alınırsa süre uzamaz");
});

test("hata testi: en eski denenenler önce, en fazla 20, liste bozulmaz", () => {
  const hatalar = Array.from({ length: 50 }, (_, i) => ({ id: i, son: (i * 37) % 50 }));
  const kopya = [...hatalar];
  const secilen = hataTestiSec(hatalar, (h) => h.son);
  assert.equal(HATA_TESTI_LIMITI, OTURUM_LIMITI);
  assert.deepEqual(secilen.map((h) => h.son), Array.from({ length: 20 }, (_, i) => i));
  assert.deepEqual(hatalar, kopya);
  assert.equal(hataTestiSec(hatalar.slice(0, 3), (h) => h.son).length, 3);
});

test("hata testi: hepsi yine yanlış yapılsa da üç testte 50 sorunun tamamı sorulur", () => {
  const son = new Map(Array.from({ length: 50 }, (_, i) => [i, i]));
  const sorulan = new Set();
  let an = 1000;
  for (let tur = 0; tur < 3; tur++)
    for (const id of hataTestiSec([...son.keys()], (x) => son.get(x))) {
      sorulan.add(id);
      son.set(id, an++);
    }
  assert.equal(sorulan.size, 50);
});

test("bildirim rotası kimlikte taşınır; yabancı kimlik ekran açmaz", () => {
  for (const [hedef, rota] of Object.entries(BILDIRIM_ROTALARI))
    assert.equal(bildirimRotasi(bildirimKimligi(hedef, 1766570400000, 1766500000000)), rota);
  for (const kimlik of ["", "6f1c2a3b-0000-4000-8000-1234567890ab", "yabanci_1_2", "constructor_1_2", "tekrar", "tekrar_1"])
    assert.equal(bildirimRotasi(kimlik), null, kimlik);
  assert.notEqual(bildirimKimligi("ana", 1, 10), bildirimKimligi("ana", 1, 11), "yeniden kurulumda kimlik değişmeli");
});

test("bildirim rotalarının hepsinin ekran dosyası var", () => {
  for (const rota of Object.values(BILDIRIM_ROTALARI))
    assert.ok(fs.existsSync(`app${rota}.tsx`) || fs.existsSync(`app${rota}/index.tsx`), rota);
});

test("bildirimlere data verilmez (R8'li yayın derlemesinde kurulum düşüyor)", () => {
  assert.doesNotMatch(fs.readFileSync("src/services/notifications.ts", "utf8"), /^\s*data:/m);
});

test("bildirim: süren provanın üstüne ve zaten açık ekrana ikinci ekran açılmaz", () => {
  assert.equal(rotaAcilmali("/tekrar", "/prova"), false);
  assert.equal(rotaAcilmali("/tekrar", "/tekrar"), false);
  assert.equal(rotaAcilmali("/(tabs)", "/"), false);
  assert.equal(rotaAcilmali("/(tabs)/testler", "/testler"), false);
  assert.equal(rotaAcilmali("/(tabs)", "/testler"), true);
  assert.equal(rotaAcilmali("/tekrar", "/"), true);
});
