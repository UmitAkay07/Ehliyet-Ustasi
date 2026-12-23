/**
 * Uygulamada görseli olan her levhanın Wikimedia Commons yazarını ve lisansını okur;
 * src/data/isaretKaynaklari.ts ve assets/isaretler/ATTRIBUTION.md dosyalarını üretir.
 * Çalıştır: node scripts/isaret-kaynaklari-uret.mjs   (yalnızca okur, görsel indirmez)
 */
import fs from "node:fs";

const harita = JSON.parse(fs.readFileSync("assets/isaretler/kgm-map.json", "utf8"));
const gorselli = [...fs.readFileSync("src/data/isaretImageMap.ts", "utf8").matchAll(/"([^"]+)": require/g)].map((m) => m[1]);
const dosyaIdleri = new Map();
const kaynaksiz = [];
for (const id of gorselli) {
  const dosya = harita[id]?.file;
  if (!dosya) kaynaksiz.push(id);
  else dosyaIdleri.set(dosya, [...(dosyaIdleri.get(dosya) ?? []), id]);
}

const dosyalar = [...dosyaIdleri.keys()];
const gruplar = new Map();
const bulunamayan = [];
for (let i = 0; i < dosyalar.length; i += 40) {
  const p = new URLSearchParams({
    action: "query", format: "json", prop: "imageinfo", iiprop: "extmetadata|user", redirects: "1",
    iiextmetadatafilter: "LicenseShortName|LicenseUrl|Artist",
    titles: dosyalar.slice(i, i + 40).map((d) => `File:${d}`).join("|"),
  });
  const yanit = await fetch(`https://commons.wikimedia.org/w/api.php?${p}`, { headers: { "User-Agent": "license-check/1.0" } });
  if (!yanit.ok) throw new Error(`Commons ${yanit.status}`);
  const { query } = await yanit.json();
  const eskiAd = new Map((query.redirects ?? []).map((r) => [r.to, r.from]));
  for (const sayfa of Object.values(query.pages)) {
    const dosya = (eskiAd.get(sayfa.title) ?? sayfa.title).replace(/^File:/, "");
    const b = sayfa.imageinfo?.[0];
    if (!b) { bulunamayan.push(dosya); continue; }
    const yazar = (b.extmetadata.Artist?.value ?? "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim() || b.user;
    const lisans = b.extmetadata.LicenseShortName?.value ?? "?";
    const lisansUrl = b.extmetadata.LicenseUrl?.value ?? "";
    const anahtar = `${yazar}|${lisans}`;
    const g = gruplar.get(anahtar) ?? { yazar, lisans, lisansUrl, dosyalar: [] };
    g.dosyalar.push(dosya);
    gruplar.set(anahtar, g);
  }
}
const liste = [...gruplar.values()].sort((a, b) => b.dosyalar.length - a.dosyalar.length);
for (const g of liste) g.dosyalar.sort((a, b) => a.localeCompare(b, "tr", { numeric: true }));

fs.writeFileSync("src/data/isaretKaynaklari.ts", `/** scripts/isaret-kaynaklari-uret.mjs üretir; elle düzenleme. */
export interface IsaretKaynagi {
  yazar: string;
  lisans: string;
  lisansUrl: string;
  /** Wikimedia Commons dosya adları */
  dosyalar: string[];
}

export const ISARET_KAYNAKLARI: IsaretKaynagi[] = ${JSON.stringify(liste, null, 2)};
`);
fs.writeFileSync("assets/isaretler/ATTRIBUTION.md", `# Trafik levha görselleri

Kaynak: [Wikimedia Commons, SVG road signs in Turkey](https://commons.wikimedia.org/wiki/Category:SVG_road_signs_in_Turkey)

Değişiklik: SVG dosyaları PNG'ye çevrildi ve yeniden boyutlandırıldı. CC BY-SA lisanslı görsellerden türetilen PNG'ler de aynı lisansla sunulur.
${liste.map((g) => `
## ${g.yazar} (${g.lisans}${g.lisansUrl ? `, ${g.lisansUrl}` : ""})

${g.dosyalar.map((d) => `- [${d}](https://commons.wikimedia.org/wiki/File:${encodeURIComponent(d.replace(/ /g, "_"))})`).join("\n")}
`).join("")}`);
console.log(liste.map((g) => `${g.yazar} | ${g.lisans} | ${g.dosyalar.length}`).join("\n"));
console.log("kaynak dosyası bilinmeyen:", kaynaksiz, "Commons'ta bulunamayan:", bulunamayan);
