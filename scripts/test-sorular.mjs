// Soru havuzu kalite ve bütünlük testleri.  Çalıştır: node --test scripts/test-sorular.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";

const SORU_DIZINI = new URL("../src/data/sorular/", import.meta.url);
const KONU_DIZINI = new URL("../src/data/konular/", import.meta.url);

function gecerliKonuIdleri() {
  const set = new Set();
  for (const d of readdirSync(KONU_DIZINI)) {
    if (!d.endsWith(".ts") || d === "index.ts") continue;
    const metin = readFileSync(new URL(d, KONU_DIZINI), "utf8");
    for (const m of metin.matchAll(/id:\s*"([^"]+)"/g)) set.add(m[1]);
  }
  return set;
}

function tumSorulariOku() {
  const liste = [];
  const re =
    /id:\s*"([^"]+)"[\s\S]*?dersId:\s*"(trafik|ilkyardim|motor|adab)"[\s\S]*?konuId:\s*"([^"]+)"[\s\S]*?metin:\s*\n?\s*"((?:[^"\\]|\\.)*)"[\s\S]*?secenekler:\s*\[([\s\S]*?)\][\s\S]*?dogruIndex:\s*(\d)[\s\S]*?aciklama:\s*\n?\s*"((?:[^"\\]|\\.)*)"[\s\S]*?zorluk:\s*"(kolay|orta|zor)"/g;
  for (const dosya of readdirSync(SORU_DIZINI)) {
    if (!dosya.endsWith(".ts") || dosya === "index.ts") continue;
    const metin = readFileSync(new URL(dosya, SORU_DIZINI), "utf8");
    for (const m of metin.matchAll(re)) {
      const secenekler = [...m[5].matchAll(/"((?:[^"\\]|\\.)*)"/g)].map((x) => x[1]);
      liste.push({
        dosya,
        id: m[1],
        dersId: m[2],
        konuId: m[3],
        metin: m[4],
        secenekler,
        dogruIndex: Number(m[6]),
        aciklama: m[7],
        zorluk: m[8],
      });
    }
  }
  return liste;
}

const sorular = tumSorulariOku();
const konular = gecerliKonuIdleri();

test("tüm soru havuzu 680 sorudan oluşur ve kimlikler benzersizdir", () => {
  assert.ok(sorular.length >= 680, `beklenenden az soru: ${sorular.length}`);
  const gorulen = new Set();
  const ciftler = [];
  for (const s of sorular) {
    if (gorulen.has(s.id)) ciftler.push(s.id);
    gorulen.add(s.id);
  }
  assert.deepEqual(ciftler, [], `çift soru kimliği: ${ciftler.join(", ")}`);
});

test("her sorunun geçerli konuId, 4 şık, geçerli dogruIndex ve dolu açıklaması vardır", () => {
  for (const s of sorular) {
    assert.ok(konular.has(s.konuId), `${s.id}: geçersiz konuId (${s.konuId})`);
    assert.equal(s.secenekler.length, 4, `${s.id}: 4 şık olmalı (${s.secenekler.length})`);
    for (const sik of s.secenekler) assert.ok(sik.trim().length >= 1, `${s.id}: boş şık`);
    assert.ok(s.dogruIndex >= 0 && s.dogruIndex < 4, `${s.id}: geçersiz dogruIndex (${s.dogruIndex})`);
    assert.ok(s.aciklama.trim().length >= 15, `${s.id}: açıklama çok kısa`);
  }
});

test("zayıf/saçma çeldirici ve bilinen yazım/bilgi hatası kalıpları havuzda yer almaz", () => {
  const yasak =
    /teşekkür edilir|sigara yakmak|sosyal medyada paylaş|utanmaması için|deriye dönük|uzun huzreli|kemersi yolcu|BÇKS|fark etmez|hiçbir şey olmaz|hiçbir zararı yok|hiçbir sakıncası yok|hiçbir etkisi yok/i;
  const yakalanan = [];
  for (const s of sorular) {
    const birlesik = [s.metin, ...s.secenekler, s.aciklama].join(" | ");
    if (yasak.test(birlesik)) yakalanan.push(s.id);
  }
  assert.deepEqual(yakalanan, [], `zayıf/hatalı kalıp bulundu: ${yakalanan.join(", ")}`);
});

test("havuzda MEB formatında öncüllü (I-II-III) ve zor sorular yeterli düzeydedir", () => {
  const oncul = sorular.filter((s) => /I\.\s/.test(s.metin) && /II\.\s/.test(s.metin));
  const zor = sorular.filter((s) => s.zorluk === "zor");
  assert.ok(oncul.length >= 15, `en az 15 öncüllü soru olmalı (${oncul.length})`);
  assert.ok(zor.length >= 50, `en az 50 zor soru olmalı (${zor.length})`);
});

test("doğru cevap şıkların uzunluğuna bakarak bulunamaz", () => {
  // Rastgele dağılımda doğru şık soruların yaklaşık %25'inde en uzun şık olur.
  const say = {};
  for (const s of sorular) {
    const uzunluk = s.secenekler.map((x) => x.length);
    const dogru = uzunluk[s.dogruIndex];
    const digerleri = uzunluk.filter((_, i) => i !== s.dogruIndex);
    const g = (say[s.dersId] ??= { adet: 0, enUzun: 0, enKisa: 0 });
    g.adet++;
    if (dogru > Math.max(...digerleri)) g.enUzun++;
    if (dogru < Math.min(...digerleri)) g.enKisa++;
  }
  for (const [ders, g] of Object.entries(say)) {
    assert.ok(g.enUzun / g.adet <= 0.4, `${ders}: doğru şık soruların %${Math.round((100 * g.enUzun) / g.adet)}'inde en uzun`);
    assert.ok(g.enKisa / g.adet <= 0.4, `${ders}: doğru şık soruların %${Math.round((100 * g.enKisa) / g.adet)}'inde en kısa`);
  }
});

test("bir soruda aynı şık iki kez yazılmaz", () => {
  for (const s of sorular) {
    const sade = s.secenekler.map((x) => x.trim().toLocaleLowerCase("tr"));
    assert.equal(new Set(sade).size, 4, `${s.id} içinde aynı şık var`);
  }
});

test("benzer soru grupları geçerli; aynı gruptan iki soru birlikte seçilmez", async () => {
  const { BENZER_GRUPLAR, benzersizSec } = await import("../src/data/sorular/benzerSorular.ts");
  const kimlikler = new Set(sorular.map((s) => s.id));
  const gorulen = new Set();
  for (const id of BENZER_GRUPLAR.flat()) {
    assert.ok(kimlikler.has(id), `${id} havuzda yok`);
    assert.ok(!gorulen.has(id), `${id} iki grupta`);
    gorulen.add(id);
  }
  const [a, b] = BENZER_GRUPLAR[0];
  const baska = sorular.find((s) => !gorulen.has(s.id)).id;
  assert.deepEqual(benzersizSec([{ id: a }, { id: b }, { id: baska }], 2).map((s) => s.id), [a, baska]);
  // Başka soru yoksa istenen sayı yine tamamlanır
  assert.equal(benzersizSec([{ id: a }, { id: b }], 2).length, 2);
});
