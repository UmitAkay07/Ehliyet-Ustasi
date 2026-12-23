import type { DersId, Soru } from "@/types";
import { TRAFIK_SORULARI } from "./trafik";
import { ILKYARDIM_SORULARI } from "./ilkyardim";
import { MOTOR_SORULARI } from "./motor";
import { ADAB_SORULARI } from "./adab";
import { SENARYO_SORULARI } from "./senaryo";
import { ISARET_SORULARI } from "./isaret-sorulari";
import { EKSTRA_SORULAR } from "./ekstra";
import { MEB_KALITE_SORULARI } from "./meb-kalite";
import { benzersizSec } from "./benzerSorular";

export const SORULAR: Soru[] = [
  ...TRAFIK_SORULARI,
  ...ILKYARDIM_SORULARI,
  ...MOTOR_SORULARI,
  ...ADAB_SORULARI,
  ...SENARYO_SORULARI,
  ...ISARET_SORULARI,
  ...EKSTRA_SORULAR,
  ...MEB_KALITE_SORULARI,
];

export function sorularByDers(dersId: DersId): Soru[] {
  return SORULAR.filter((s) => s.dersId === dersId);
}

export function sorularByKonu(konuId: string): Soru[] {
  return SORULAR.filter((s) => s.konuId === konuId);
}

export function animasyonluSorular(): Soru[] {
  return SENARYO_SORULARI;
}

/** Çözülmemişler önce, sonra yanlış yapılanlar, en son doğru bilinenler; aynı bilgiyi soran iki soru gelmez */
export function testSorulariSec(havuz: Soru[], adet: number, cozulen: Record<string, { dogru: boolean }>): Soru[] {
  const sira = (s: Soru) => (!cozulen[s.id] ? 0 : cozulen[s.id].dogru ? 2 : 1);
  return karistir(benzersizSec(karistir(havuz).sort((a, b) => sira(a) - sira(b)), adet));
}

/** Sadece zor (çeldiricili) sorular */
export function zorSorular(adet?: number): Soru[] {
  const havuz = karistir(SORULAR.filter((s) => s.zorluk === "zor"));
  return adet ? benzersizSec(havuz, adet) : havuz;
}

/**
 * 5 Dakikalık Hızlı Karma Test (10 soru):
 * 4 Trafik (en az 1 animasyonlu + 1 görsel işaret), 2 İlk Yardım, 2 Motor, 2 Trafik Adabı.
 */
export function hizliKarmaSorular(): Soru[] {
  const animIdler = new Set(SENARYO_SORULARI.map((s) => s.id));
  const trafikAnim = karistir(SORULAR.filter((s) => s.dersId === "trafik" && animIdler.has(s.id)));
  const trafikIsaret = karistir(
    SORULAR.filter((s) => s.dersId === "trafik" && Boolean(s.gorselIsaretId) && !animIdler.has(s.id))
  );
  const trafikDiger = karistir(
    SORULAR.filter((s) => s.dersId === "trafik" && !s.gorselIsaretId && !animIdler.has(s.id))
  );

  const kullanilan = new Set<number>();
  const trafikSec = [
    ...benzersizSec(trafikAnim, 1, kullanilan),
    ...benzersizSec(trafikIsaret, 1, kullanilan),
    ...benzersizSec(trafikDiger, 2, kullanilan),
  ];

  const iySec = benzersizSec(karistir(sorularByDers("ilkyardim")), 2);
  const mtSec = benzersizSec(karistir(sorularByDers("motor")), 2);
  const adSec = benzersizSec(karistir(sorularByDers("adab")), 2);

  return karistir([...trafikSec, ...iySec, ...mtSec, ...adSec]);
}

/** Kimlikten soruya hızlı erişim (hata defteri, favoriler, tekrar yüzlerce kez arar); aynı kimlikte ilki geçerli */
const SORU_HARITASI = new Map<string, Soru>();
for (const s of SORULAR) if (!SORU_HARITASI.has(s.id)) SORU_HARITASI.set(s.id, s);

export function soruBul(id: string): Soru | undefined {
  return SORU_HARITASI.get(id);
}

function karistir<T>(arr: T[]): T[] {
  const kopya = [...arr];
  for (let i = kopya.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [kopya[i], kopya[j]] = [kopya[j], kopya[i]];
  }
  return kopya;
}

/** MEB sınav dağılımı: 23/12/9/6 — en az 4 animasyonlu senaryo ve en az 10 görsel işaret sorusu içerir */
export function provaSorulariUret(): Soru[] {
  const dagilim: Record<DersId, number> = {
    trafik: 23,
    ilkyardim: 12,
    motor: 9,
    adab: 6,
  };

  const animasyonluIdler = new Set(SENARYO_SORULARI.map((s) => s.id));
  const gorselli = (s: Soru) => Boolean(s.gorselIsaretId);
  const animasyonlu = (s: Soru) => animasyonluIdler.has(s.id);

  const trafikAnim = karistir(SORULAR.filter((s) => s.dersId === "trafik" && animasyonlu(s)));
  const trafikGorsel = karistir(SORULAR.filter((s) => s.dersId === "trafik" && gorselli(s) && !animasyonlu(s)));
  const trafikMetin = karistir(SORULAR.filter((s) => s.dersId === "trafik" && !gorselli(s) && !animasyonlu(s)));

  const secilen: Soru[] = [];
  const kullanilan = new Set<number>();
  const animSec = benzersizSec(trafikAnim, 4, kullanilan);
  const gorselSec = benzersizSec(trafikGorsel, 10, kullanilan);
  const kalanTrafik = dagilim.trafik - animSec.length - gorselSec.length;
  const metinSec = benzersizSec(trafikMetin, Math.max(0, kalanTrafik), kullanilan);
  secilen.push(...karistir([...animSec, ...gorselSec, ...metinSec]).slice(0, dagilim.trafik));

  (Object.keys(dagilim) as DersId[]).forEach((dersId) => {
    if (dersId === "trafik") return;
    secilen.push(...benzersizSec(karistir(sorularByDers(dersId)), dagilim[dersId]));
  });
  return karistir(secilen);
}

export { karistir };
