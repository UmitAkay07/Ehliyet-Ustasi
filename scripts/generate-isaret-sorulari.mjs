/**
 * Trafik levhası görselli soru havuzu üretir.
 * Çalıştır: node scripts/generate-isaret-sorulari.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const ISARETLER = path.join(ROOT, "src", "data", "isaretler.ts");
const KGM_MAP = path.join(ROOT, "assets", "isaretler", "kgm-map.json");
const OUT = path.join(ROOT, "src", "data", "sorular", "isaret-sorulari.ts");

/**
 * Elle yazılmış sorular (levha id → soru). Şıklar gerçek sürücü yanılgılarından seçildi; doğru şık en uzun
 * şık olmasın ve cevap yalnızca şıklara bakarak bulunamasın.
 */
const OZEL = {
  "is-08": {
    metin: "Görseldeki levhanın anlamı nedir?",
    secenekler: ["Tam durup sonra geçmek zorunludur", "Diğer yoldaki araçlara yol verilir", "Bu yola giriş yasaktır", "Geçiş önceliği bu yoldadır"],
    dogruIndex: 1,
    aciklama: "Ters üçgen 'Yol ver' levhasıdır; kesişen yoldaki araçlara ilk geçiş hakkı verilir. Yol boşsa tam durmak gerekmez.",
    konuId: "gecis-ustunlugu",
  },
  "is-15": {
    metin: "Görseldeki levhada, yol boş görünüyorsa sürücü ne yapmalıdır?",
    secenekler: ["Yavaşlayıp durmadan geçmeli", "Tam durup kontrol ettikten sonra geçmeli", "Yalnızca sağdan gelen varsa durmalı", "Selektör yaparak öncelik istemeli"],
    dogruIndex: 1,
    aciklama: "Sekizgen DUR levhasında yol boş olsa da tam durulur; kontrol edilip güvenliyse geçilir.",
    konuId: "gecis-ustunlugu",
  },
  "is-16": {
    metin: "Bu levha ne anlama gelir?",
    secenekler: ["Yol her iki yönde taşıtlara kapalıdır", "Bu yönden giriş yasaktır", "Duraklamak ve park etmek yasaktır", "İleride yol çıkmazdır"],
    dogruIndex: 1,
    aciklama: "Kırmızı daire içindeki yatay beyaz şerit 'Girişi olmayan yol' levhasıdır; bu yönden girilmez, karşıdan taşıt gelebilir.",
    konuId: "trafik-isaretleri",
  },
  "is-13": {
    metin: "Görseldeki işaret bulunduğu yolda neyi yasaklar?",
    secenekler: ["Yan yana iki araçla gitmeyi", "Öndeki taşıtı geçmeyi", "Takip mesafesini kısaltmayı", "Kamyonların sol şeride girmesini"],
    dogruIndex: 1,
    aciklama: "Kırmızı ve siyah iki otomobil bulunan levha, öndeki taşıtı geçmenin (sollamanın) yasak olduğunu bildirir.",
    konuId: "sollama",
  },
  "is-26": {
    metin: "Bu levhanın bulunduğu yerde hangisi yasaktır?",
    secenekler: ["Yalnızca park etmek", "Duraklamak ve park etmek", "Yalnızca 5 dakikadan uzun duraklamak", "Taşıtla yola girmek"],
    dogruIndex: 1,
    aciklama: "Mavi zemin üzerinde kırmızı çarpı (X): hem duraklamak hem park etmek yasaktır. Tek çizgili olan yalnızca parkı yasaklar.",
    konuId: "duraklama-park",
  },
  "is-27": {
    metin: "Görseldeki levhanın bulunduğu yerde hangisi yapılabilir?",
    secenekler: ["10 dakikalık park", "Yolcu indirmek için kısa süre duraklama", "Gece saatlerinde park", "Dörtlüleri yakıp park"],
    dogruIndex: 1,
    aciklama: "Tek çapraz çizgi yalnızca park etmeyi yasaklar; yolcu indirip bindirmek ya da yük alıp boşaltmak için duraklanabilir.",
    konuId: "duraklama-park",
  },
  "is-28": {
    metin: "Görseldeki trafik ışığı yanarken sürücü ne yapmalıdır?",
    secenekler: ["Yol boşsa yavaşça geçmeli", "Dur çizgisinin gerisinde durmalı", "Yaya geçidinin üstünde beklemeli", "Kavşağın ortasına kadar ilerleyip durmalı"],
    dogruIndex: 1,
    aciklama: "Kırmızı ışık 'dur' anlamındadır; dur çizgisinin gerisinde tam durulur.",
    konuId: "isikli-isaretler",
  },
  "is-29": {
    metin: "Yeşilden sonra görseldeki ışık yandı ve güvenle durabilecek mesafedesiniz. Ne yapmalısınız?",
    secenekler: ["Kırmızı yanmadan geçmek için hızlanmalı", "Dur çizgisinde durmalı", "Aynı hızla kavşağı geçmeli", "Kavşağın içinde durup beklemeli"],
    dogruIndex: 1,
    aciklama: "Yeşilden sonra yanan sarı ışık kırmızıya geçileceğini bildirir; güvenle durulabiliyorsa durulur.",
    konuId: "isikli-isaretler",
  },
  "is-30": {
    metin: "Görseldeki ışık yandı ama kavşağın çıkışı araçlarla dolu. Ne yapmalısınız?",
    secenekler: ["Işık yeşil olduğu için girip kavşakta beklemeli", "Kavşak boşalana kadar girmeyip beklemeli", "Kornayla öndekileri uyararak girmeli", "Boş olan karşı şeritten geçmeli"],
    dogruIndex: 1,
    aciklama: "Yeşil ışık geçiş hakkı verir; ancak kavşağı kapatacak durum varsa ışık yeşil olsa da kavşağa girilmez.",
    konuId: "isikli-isaretler",
  },
  "is-50": {
    metin: "Yanıp sönen kırmızı ışıkta nasıl davranılır?",
    secenekler: ["Yavaşlanır, durmadan geçilir", "Durulur, yol uygunsa geçilir", "Sabit kırmızı yanana kadar beklenir", "Yalnızca yaya varsa durulur"],
    dogruIndex: 1,
    aciklama: "Yanıp sönen kırmızı ışık DUR levhası ile aynı anlamdadır: durulur, yol verilir, güvenliyse geçilir.",
    konuId: "isikli-isaretler",
  },
  "is-05": {
    metin: "Görseldeki uyarı levhası sürücüye neyi bildirir?",
    secenekler: ["Okul geçidine yaklaşıldığını", "Yaya geçidine yaklaşıldığını", "Yolun yayalara kapalı olduğunu", "Yaya bölgesinin başladığını"],
    dogruIndex: 1,
    aciklama: "Üçgen tehlike uyarı levhası ileride yaya geçidi olduğunu bildirir; yavaşlanır ve yayalara ilk geçiş hakkı verilir.",
    konuId: "yaya-gecit",
  },
  "is-04": {
    metin: "Bu levhayı gören sürücü ne yapmalıdır?",
    secenekler: ["Yalnızca okul giriş saatlerinde yavaşlamalı", "Yavaşlayıp durmaya hazır olmalı", "Hızını koruyup korna ile uyarmalı", "Ancak trafik görevlisi varsa yavaşlamalı"],
    dogruIndex: 1,
    aciklama: "Okul geçidi levhasında günün her saatinde hız düşürülür, çocukların yola çıkabileceği düşünülerek durmaya hazır olunur.",
    konuId: "yaya-gecit",
  },
  "is-17": {
    metin: "Görseldeki mavi yuvarlak levha sürücüye ne bildirir?",
    secenekler: ["Yolun tek yönlü olduğunu", "Yalnızca ileri gidilebileceğini", "İleri yöndeki trafiğin öncelikli olduğunu", "İleri gitmenin önerildiğini"],
    dogruIndex: 1,
    aciklama: "Mavi yuvarlak levhalar mecburiyet bildirir: ok yönünde, yani yalnızca ileri gidilir. Tek yön levhası ise dikdörtgendir.",
    konuId: "trafik-isaretleri",
  },
  "is-19": {
    metin: "Görseldeki mavi levha sürücüye ne bildirir?",
    secenekler: ["İleride dönel kavşak olabileceğini", "Ada etrafında ok yönünde dönüleceğini", "U dönüşünün serbest olduğunu", "Kavşağa girenin öncelikli olduğunu"],
    dogruIndex: 1,
    aciklama: "'Ada etrafında dönünüz' mecburiyet levhasıdır; dönel kavşakta ada, okların gösterdiği yönde dönülür.",
    konuId: "gecis-ustunlugu",
  },
  "is-44": {
    metin: "Bu levhadan sonra sürücü için ne değişir?",
    secenekler: ["Şehirler arası hız sınırları başlar", "Yerleşim yeri içi hız sınırları başlar", "Yol yalnızca o ilçedekilere açılır", "Park etmek tümüyle yasaklanır"],
    dogruIndex: 1,
    aciklama: "Yerleşim yeri başlangıcı levhasıdır; aksi belirtilmedikçe yerleşim yeri içi hız kuralları geçerli olur.",
    konuId: "hiz-kurallari",
  },
  "is-45": {
    metin: "Bu levha ne anlama gelir?",
    secenekler: ["Yerleşim yerine giriş yasaktır", "Yerleşim yeri sona ermiştir", "O yöne giden yol kapalıdır", "Hız sınırlaması tümüyle kalkmıştır"],
    dogruIndex: 1,
    aciklama: "Üzeri çizili yerleşim yeri levhası yerleşim yerinin bittiğini bildirir; yerleşim yeri dışı hız kuralları geçerli olur.",
    konuId: "hiz-kurallari",
  },
  "is-25": {
    metin: "Bu levhanın başlattığı yolda hangisi doğrudur?",
    secenekler: ["Traktör ve bisikletler sağ şeridi kullanabilir", "Yaya, bisiklet ve traktör yola giremez", "Zorunlu hâl dışında da sağda durulabilir", "Çıkışı kaçıran sürücü geri gelebilir"],
    dogruIndex: 1,
    aciklama: "Otoyol başlangıcı levhasıdır. Otoyola yaya, hayvan, bisiklet, traktör gibi araçlar giremez; durmak, geri gitmek ve dönmek yasaktır.",
    konuId: "hiz-kurallari",
  },
};

/** Kapsamı geniş levhalar: "… giremez" türü yakın levhalar da doğru sayılabileceği için şıklar elle verildi */
const OZEL_CELDIRICI = {
  "is-09": ["Duraklamak ve park etmek yasaktır", "Bütün yasaklama ve kısıtlamaların sonu", "Park etmek yasaktır"],
  "kgm-tt-6": ["Motosiklet giremez", "Bisiklet giremez", "Öndeki taşıtı geçmek yasaktır"],
  "kgm-tt-18": ["Bisiklet giremez", "Yaya giremez", "Öndeki taşıtı geçmek yasaktır"],
  "kgm-tt-19": ["Yaya giremez", "Bisiklet giremez", "Öndeki taşıtı geçmek yasaktır"],
  "is-46": ["Hastane", "Yaya öncelikli yol", "Rampalı yaya üst geçidi"],
  "kgm-tt-2a": ["Yaya giremez", "Yol ver", "Yaya öncelikli yol"],
  "is-54": ["Önceliği olan yön", "İki yönlü trafik", "Öndeki taşıtı geçmek yasaktır"],
  "is-34": ["Karşıdan gelene yol ver", "Önceliği olan yön", "İki taraftan daralan kaplama"],
  "kgm-b-52": ["Önceliği olan yön", "Karşıdan gelene yol ver", "Bölünmüş yol öncesi yön levhası"],
  "is-21": ["Durak", "Polis", "Park etmek yasaktır"],
  "kgm-p-3f": ["Tünel", "Otogar", "Tamirhane"],
  "kgm-p-3g": ["İstasyon", "Otogar", "Motorlu taşıt yolu başlangıcı"],
  "kgm-p-3h": ["Tramvay durağı", "Tramvay hattı kavşağı", "Otogar"],
  "is-22": ["İlk yardım", "Otel veya motel", "Durak"],
  "is-23": ["Hastane", "Yangın tehlikesi", "Telefon"],
  "is-47": ["Otogar", "Tramvay durağı", "İstasyon"],
  "is-24": ["Okul geçidi", "Yaya öncelikli yol", "Yaya üst geçidi"],
  "is-53": ["Yaya geçidi", "Yaya öncelikli yol", "Yaya alt geçidi"],
  "kgm-b-14d": ["Yaya öncelikli yol (taşıtlar yavaş girebilir)", "Okul geçidi (yalnızca okul saatlerinde geçerli)", "Mecburi yaya yolu (bisikletliler de girebilir)"],
  "kgm-b-14e": ["Yaya öncelikli yol (taşıtlar yavaş girebilir)", "Park yeri (yükleme araçlarına ayrılmış)", "Kamyon yolu (yükleme yapılması yasaktır)"],
  "kgm-b-14f": ["Yaya öncelikli yol (motorlu taşıtlar yavaş girebilir)", "Park yeri (yalnızca yükleme araçlarına ayrılmış)", "Kamyon yolu (yayaların girmesi yasaktır)"],
  "is-42": ["İleri mecburi yön", "İleri çıkmaz yol", "Motorlu taşıt yolu başlangıcı"],
  "kgm-b-16b": ["İleri mecburi yön", "İleri çıkmaz yol", "Önceliği olan yön"],
  "is-58": ["Otoyol başlangıcı", "Motorlu taşıt yolu sonu", "Yerleşim yeri sonu"],
  "kgm-b-20": ["Otoyol başlangıcı", "Otoyol sonu", "Motorlu taşıt yolu sonu"],
  "kgm-b-21": ["Otoyol sonu", "Motorlu taşıt yolu başlangıcı", "Yerleşim yeri sonu"],
  "kgm-b-39": ["Anayol", "Önceliği olan yön", "Bütün yasaklama ve kısıtlamaların sonu"],
  "kgm-pl-11-2": ["Anayol", "Kavşak öncesi yön levhası", "Girişi olmayan yol kavşağı"],
  "kgm-b-58b": ["İstasyon", "Tramvay durağı", "Kapalı park yeri"],
};

/** Levhası değişen sorular: resmi sınavda karşılığı olmayan şantiye levhası yerine turistik yön levhası */
const LEVHA_DEGISTI = { "s-is-119": "kgm-b-5b" };

function parseSigns() {
  const src = fs.readFileSync(ISARETLER, "utf8");
  return [...src.matchAll(/  \{\r?\n    id: "([^"]+)",[\s\S]*?\n  \},/g)].map(([blok, id]) => {
    const al = (k) => {
      const m = blok.match(new RegExp(`${k}: ("(?:[^"\\\\]|\\\\.)*")`));
      return m ? JSON.parse(m[1]) : undefined;
    };
    return { id, ad: al("ad"), kategori: al("kategori"), anlam: al("anlam"), grup: al("grup") };
  });
}

/** Soru kimlikleri kullanıcı kayıtlarına bağlı: numara ve levha eşleşmesi mevcut dosyadan okunur, değişmez */
function mevcutSorular() {
  const src = fs.readFileSync(OUT, "utf8");
  return [
    ...src.matchAll(
      /id: "(s-is-\d+)"[\s\S]*?konuId: "([^"]+)"[\s\S]*?metin: ("(?:[^"\\]|\\.)*")[\s\S]*?zorluk: "([^"]+)"[\s\S]*?gorselIsaretId: "([^"]+)"/g
    ),
  ].map((m) => ({ id: m[1], konuId: m[2], metin: JSON.parse(m[3]), zorluk: m[4], levha: LEVHA_DEGISTI[m[1]] ?? m[5] }));
}

/** Tohumlu üreteç: betik her çalıştığında aynı dosyayı yazar */
function uretec(metin) {
  let h = 2166136261;
  for (const c of metin) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  };
}

function karistir(arr, rng) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Aynı kategoride KGM numarası yakın levhalar birbirine benzer (ör. T-7…T-10 zemin, TT-20…TT-25 sınırlama) */
function yakinlik(a, b, kodlar) {
  const [, on1, no1] = (kodlar[a.id] ?? "").match(/^([A-Z]+)-(\d+)/) ?? [];
  const [, on2, no2] = (kodlar[b.id] ?? "").match(/^([A-Z]+)-(\d+)/) ?? [];
  if (a.kategori !== b.kategori || on1 !== on2) return 1000;
  return Math.abs(Number(no1) - Number(no2));
}

const ayniAnlamda = (a, b) => a.ad === b.ad || (a.grup && a.grup === b.grup);

function yanlisSecenekler(sign, all, kodlar, rng) {
  if (OZEL_CELDIRICI[sign.id]) return OZEL_CELDIRICI[sign.id];
  // "Taşıt giremez" gibi kapsamı geniş levhalar tek bir aracı yasaklayan levhaya şık olmaz
  const kapsayan = (s) => /giremez/.test(sign.ad) && s.grup === "kapali-yol-tasit-giremez";
  const sirali = karistir(all.filter((s) => s.id !== sign.id && !kapsayan(s)), rng).sort(
    (a, b) => yakinlik(sign, a, kodlar) - yakinlik(sign, b, kodlar)
  );
  const sec = (liste) => {
    const s = [sign];
    for (const l of liste) if (s.length < 4 && !s.some((x) => ayniAnlamda(x, l))) s.push(l);
    return s.slice(1);
  };
  // En yakın 8 levhadan rastgele üçlü; doğru ad en uzun şık olarak kalmasın diye birkaç deneme yapılır
  const yakin = sirali.slice(0, 8);
  let secilen = sec([...karistir(yakin, rng), ...sirali]);
  for (let i = 0; i < 40 && !secilen.some((l) => l.ad.length >= sign.ad.length); i++) {
    secilen = sec([...karistir(yakin, rng), ...sirali]);
  }
  return secilen.map((l) => l.ad);
}

function main() {
  const signs = parseSigns();
  const kodlar = Object.fromEntries(
    Object.entries(JSON.parse(fs.readFileSync(KGM_MAP, "utf8"))).map(([id, v]) => [id, v.kgm])
  );
  const sorular = mevcutSorular().map(({ levha, ...soru }) => {
    const sign = signs.find((s) => s.id === levha);
    if (!sign) throw new Error(`${soru.id}: ${levha} katalogda yok`);
    if (OZEL[levha]) return { ...soru, ...OZEL[levha], gorselIsaretId: levha };
    const rng = uretec(soru.id);
    const secenekler = karistir([sign.ad, ...yanlisSecenekler(sign, signs, kodlar, rng)], rng);
    return {
      ...soru,
      secenekler,
      dogruIndex: secenekler.indexOf(sign.ad),
      aciklama: sign.anlam,
      gorselIsaretId: levha,
    };
  });

  const lines = [
    `import type { Soru } from "@/types";`,
    ``,
    `/** Levha görselli sorular — otomatik üretildi (scripts/generate-isaret-sorulari.mjs) */`,
    `export const ISARET_SORULARI: Soru[] = [`,
    ...sorular.map((s, i) => {
      const opts = JSON.stringify(s.secenekler);
      return `  {
    id: "${s.id}",
    dersId: "trafik",
    konuId: "${s.konuId}",
    metin: ${JSON.stringify(s.metin)},
    secenekler: ${opts},
    dogruIndex: ${s.dogruIndex},
    aciklama: ${JSON.stringify(s.aciklama)},
    zorluk: "${s.zorluk ?? "kolay"}",
    gorselIsaretId: "${s.gorselIsaretId}",
  }${i < sorular.length - 1 ? "," : ""}`;
    }),
    `];`,
    ``,
  ];

  fs.writeFileSync(OUT, lines.join("\n"));
  console.log("Üretildi:", sorular.length, "görselli levha sorusu →", OUT);
}

main();
