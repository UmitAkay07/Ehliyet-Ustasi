/**
 * Konu anlatımlarının eğitmen kadrosu ve kapak cümleleri (saf). Kapak sahneleri `kapakFilmleri.ts` dosyasındadır.
 */
import { gecisli, ton } from "./cizim/film.ts";
import { egitmenBustu } from "./cizim/insan.ts";

export type EgitmenId = "kemal" | "elif" | "ali" | "deniz";

export interface EgitmenProfili {
  id: EgitmenId;
  ad: string;
  /** "-den" ekli ad: ek ünlü ve sertlik uyumu isimden isime değişir */
  adEkli: string;
  unvan: string;
  dersId: "trafik" | "ilkyardim" | "motor" | "adab";
  renk: string;
  acikRenk: string;
  koyuRenk: string;
}

export const EGITMENLER: Record<EgitmenId, EgitmenProfili> = {
  kemal: {
    id: "kemal",
    ad: "Usta Kemal",
    adEkli: "Usta Kemal'den",
    unvan: "Trafik Eğitmeni",
    dersId: "trafik",
    renk: "#3B82F6",
    acikRenk: "#DBEAFE",
    koyuRenk: "#1E3A8A",
  },
  elif: {
    id: "elif",
    ad: "Dr. Elif",
    adEkli: "Dr. Elif'ten",
    unvan: "İlk Yardım Uzmanı",
    dersId: "ilkyardim",
    renk: "#EF4444",
    acikRenk: "#FEE2E2",
    koyuRenk: "#991B1B",
  },
  ali: {
    id: "ali",
    ad: "Usta Ali",
    adEkli: "Usta Ali'den",
    unvan: "Araç Tekniği Ustası",
    dersId: "motor",
    renk: "#D97706",
    acikRenk: "#FEF3C7",
    koyuRenk: "#92400E",
  },
  deniz: {
    id: "deniz",
    ad: "Deniz",
    adEkli: "Deniz'den",
    unvan: "Trafik Adabı Rehberi",
    dersId: "adab",
    renk: "#10B981",
    acikRenk: "#D1FAE5",
    koyuRenk: "#065F46",
  },
};

export function dersEgitmeni(dersId: "trafik" | "ilkyardim" | "motor" | "adab"): EgitmenProfili {
  if (dersId === "ilkyardim") return EGITMENLER.elif;
  if (dersId === "motor") return EGITMENLER.ali;
  if (dersId === "adab") return EGITMENLER.deniz;
  return EGITMENLER.kemal;
}

/** Yuvarlak eğitmen portresi */
export function karakterAvatarSvg(id: EgitmenId, boyut = 44, goz: "acik" | "kapali" = "acik"): string {
  const e = EGITMENLER[id];
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${boyut}" height="${boyut}" viewBox="-40 -60 80 80">` +
    `<defs>${gecisli("av", "d", [[0, e.acikRenk], [1, ton(e.renk, 0.45)]])}</defs><rect x="-40" y="-60" width="80" height="80" fill="url(#av)"/>${egitmenBustu(id, goz)}</svg>`
  );
}

export interface KonuKapakMeta {
  konuId: string;
  egitmen: EgitmenId;
  /** Eğitmenin konuşma balonundaki iki satır */
  balon1: string;
  balon2: string;
}

export const KONU_KAPAK_META: Record<string, KonuKapakMeta> = {
  // TRAFİK (12)
  "trafik-kavramlar": { konuId: "trafik-kavramlar", egitmen: "kemal", balon1: "Önce yolun dilini", balon2: "öğrenelim: banket, şerit!" },
  "trafik-isaretleri": { konuId: "trafik-isaretleri", egitmen: "kemal", balon1: "Şekle bak, anlamı bil!", balon2: "Polis her şeyden üstün." },
  "yer-isaretlemeleri": { konuId: "yer-isaretlemeleri", egitmen: "kemal", balon1: "Devamlı çizgi duvar,", balon2: "kesik çizgi geçit gibidir!" },
  "isikli-isaretler": { konuId: "isikli-isaretler", egitmen: "kemal", balon1: "Fasılalı kırmızı = DUR,", balon2: "fasılalı sarı = YOL VER!" },
  "gecis-ustunlugu": { konuId: "gecis-ustunlugu", egitmen: "kemal", balon1: "CİPS sırasını unutma,", balon2: "fermuar koridoru aç!" },
  "hiz-kurallari": { konuId: "hiz-kurallari", egitmen: "kemal", balon1: "Hızın yarısı metre,", balon2: "okul önünde levhaya uy!" },
  sollama: { konuId: "sollama", egitmen: "kemal", balon1: "Ayna, sinyal, kontrol!", balon2: "Viraj ve tepede geçme." },
  "duraklama-park": { konuId: "duraklama-park", egitmen: "kemal", balon1: "5 dakika duraklama,", balon2: "yokuşta tekeri çevir!" },
  "yaya-gecit": { konuId: "yaya-gecit", egitmen: "kemal", balon1: "Yaya her zaman öncelikli!", balon2: "Hemzemin geçitte durma." },
  "aydinlatma-sinyal": { konuId: "aydinlatma-sinyal", egitmen: "kemal", balon1: "Karşıdan araç gelince", balon2: "hemen kısa fara geç!" },
  "cevre-guvenlik": { konuId: "cevre-guvenlik", egitmen: "kemal", balon1: "Kemer ön-arka zorunlu,", balon2: "sakin sürüş yakıt korur!" },
  "belgeler-cezalar": { konuId: "belgeler-cezalar", egitmen: "kemal", balon1: "100 ceza puanı ve", balon2: "aday sürücü 75 puan!" },

  // İLK YARDIM (7)
  "iy-temel-kavramlar": { konuId: "iy-temel-kavramlar", egitmen: "elif", balon1: "İlaçsız, sakin ve doğru", balon2: "ilk müdahale hayat kurtarır!" },
  "iy-olay-yeri": { konuId: "iy-olay-yeri", egitmen: "elif", balon1: "Önce kendi güvenliğin!", balon2: "112'ye net bilgi ver." },
  "iy-tyd": { konuId: "iy-tyd", egitmen: "elif", balon1: "30 göğüs basısı + 2 nefes!", balon2: "Derinlik 5 cm, hız 100-120." },
  "iy-tikanma": { konuId: "iy-tikanma", egitmen: "elif", balon1: "Öksürebiliyorsa dokunma,", balon2: "tam tıkanmada Heimlich!" },
  "iy-kanama-sok": { konuId: "iy-kanama-sok", egitmen: "elif", balon1: "Baskı yap, bezi kaldırma!", balon2: "Turnike son çaredir." },
  "iy-kirik-yanik": { konuId: "iy-kirik-yanik", egitmen: "elif", balon1: "Kırığı düzeltme, sabitle!", balon2: "Yanığa yoğurt-macun sürme." },
  "iy-bilinc-tasima": { konuId: "iy-bilinc-tasima", egitmen: "elif", balon1: "Solunum varsa koma,", balon2: "yangında Rentek manevrası!" },

  // MOTOR / ARAÇ TEKNİĞİ (8)
  "mt-motor-calisma": { konuId: "mt-motor-calisma", egitmen: "ali", balon1: "Emme, sıkıştırma,", balon2: "ateşleme ve egzoz!" },
  "mt-yaglama-sogutma": { konuId: "mt-yaglama-sogutma", egitmen: "ali", balon1: "Yağ ve hararet yanarsa", balon2: "motoru derhal durdur!" },
  "mt-yakit-atesleme": { konuId: "mt-yakit-atesleme", egitmen: "ali", balon1: "Siyah, mavi, beyaz duman:", balon2: "egzoz arızayı söyler!" },
  "mt-aktarma": { konuId: "mt-aktarma", egitmen: "ali", balon1: "Güç motordan tekerleğe", balon2: "debriyaj ve şanzımanla gider." },
  "mt-fren": { konuId: "mt-fren", egitmen: "ali", balon1: "ABS'de pedala tam bas,", balon2: "uzun inişte motor freni!" },
  "mt-elektrik-aku": { konuId: "mt-elektrik-aku", egitmen: "ali", balon1: "Marş en fazla 10-15 sn!", balon2: "Akü 12V, kutup (+ → -)." },
  "mt-lastik-bakim": { konuId: "mt-lastik-bakim", egitmen: "ali", balon1: "En az 1.6 mm diş derinliği,", balon2: "basınç soğukken ölçülür!" },
  "mt-gosterge-guvenlik": { konuId: "mt-gosterge-guvenlik", egitmen: "ali", balon1: "Kırmızı = hemen dur,", balon2: "sarı = en kısa sürede servis!" },

  // TRAFİK ADABI (5)
  "ad-temel-degerler": { konuId: "ad-temel-degerler", egitmen: "deniz", balon1: "Trafikte her kural", balon2: "bir insan hakkını korur!" },
  "ad-ofke-stres": { konuId: "ad-ofke-stres", egitmen: "deniz", balon1: "Derin nefes al, karşılık", balon2: "verme, 'ben dili' kullan!" },
  "ad-takip-mesafesi": { konuId: "ad-takip-mesafesi", egitmen: "deniz", balon1: "88 - 89 diye say!", balon2: "Kör noktayı aynayla yokla." },
  "ad-alkol-yorgunluk": { konuId: "ad-alkol-yorgunluk", egitmen: "deniz", balon1: "Alkol ve uykusuzluk", balon2: "refleksi yarıya indirir!" },
  "ad-kaza-davranis": { konuId: "ad-kaza-davranis", egitmen: "deniz", balon1: "Önce reflektör ve 112,", balon2: "sigortaya 10 günde bildir!" },
};

export const KONU_KAPAK_IDS = Object.keys(KONU_KAPAK_META);
