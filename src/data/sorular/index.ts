import type { DersId, Soru } from "@/types";
import { TRAFIK_SORULARI } from "./trafik";
import { ILKYARDIM_SORULARI } from "./ilkyardim";
import { MOTOR_SORULARI } from "./motor";
import { ADAB_SORULARI } from "./adab";
import { SENARYO_SORULARI } from "./senaryo";
import { ISARET_SORULARI } from "./isaret-sorulari";
import { EKSTRA_SORULAR } from "./ekstra";
import { MEB_KALITE_SORULARI } from "./meb-kalite";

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

/** Sadece zor (eleme niteliğindeki çeldiricili) MEB soruları */
export function zorSorular(adet?: number): Soru[] {
  const havuz = karistir(SORULAR.filter((s) => s.zorluk === "zor"));
  return adet ? havuz.slice(0, adet) : havuz;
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

  const trafikSec = [
    ...trafikAnim.slice(0, 1),
    ...trafikIsaret.slice(0, 1),
    ...trafikDiger.slice(0, 2),
  ];

  const iySec = karistir(sorularByDers("ilkyardim")).slice(0, 2);
  const mtSec = karistir(sorularByDers("motor")).slice(0, 2);
  const adSec = karistir(sorularByDers("adab")).slice(0, 2);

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
  const animSec = trafikAnim.slice(0, Math.min(4, trafikAnim.length));
  const gorselSec = trafikGorsel.slice(0, Math.min(10, trafikGorsel.length));
  const kalanTrafik = dagilim.trafik - animSec.length - gorselSec.length;
  const metinSec = trafikMetin.slice(0, Math.max(0, kalanTrafik));
  secilen.push(...karistir([...animSec, ...gorselSec, ...metinSec]).slice(0, dagilim.trafik));

  (Object.keys(dagilim) as DersId[]).forEach((dersId) => {
    if (dersId === "trafik") return;
    const havuz = sorularByDers(dersId);
    const istenen = dagilim[dersId];
    let secim = karistir(havuz).slice(0, istenen);
    if (secim.length < istenen && havuz.length > 0) {
      let i = 0;
      while (secim.length < istenen) {
        secim.push(havuz[i % havuz.length]);
        i++;
      }
    }
    secilen.push(...secim);
  });
  return karistir(secilen);
}

export { karistir };
