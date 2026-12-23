import type { Soru } from "@/types";
import { soruBul } from "@/data/sorular";
import { useAppStore } from "@/store/useAppStore";

export interface ProvaDetay {
  sorular: Soru[];
  cevaplar: (number | null)[];
  dogru: number;
  yanlis: number;
  bos: number;
  puan: number;
  gecti: boolean;
  sureSaniye: number;
  /** Şık sırası tohumu: inceleme ekranında şıklar provadaki yerinde görünür (eski kayıtlarda yok) */
  tohum?: number;
}

/** Soruların metni değil yalnızca kimlikleri saklanır; kayıt her cevapta baştan yazıldığı için küçük kalmalı */
export function provaDetayKaydet({ sorular, ...detay }: ProvaDetay) {
  useAppStore.getState().setSonProvaDetayi({ ...detay, soruIdler: sorular.map((s) => s.id) });
}

export function provaDetayAl(): ProvaDetay | null {
  const kayit: unknown = useAppStore.getState().sonProvaDetayi;
  // Eski ya da bozuk kayıtta sonuç ekranı çökmesin: beklenen biçimde değilse yok sayılır
  if (!kayit || typeof kayit !== "object") return null;
  const { sorular, soruIdler, cevaplar, ...kalan } = kayit as Partial<ProvaDetay> & { soruIdler?: string[] };
  if (!Array.isArray(cevaplar)) return null;
  // Eski sürüm soruların tamamını saklıyordu
  if (Array.isArray(sorular)) return { ...kalan, sorular, cevaplar } as ProvaDetay;
  if (!Array.isArray(soruIdler)) return null;
  const bulunan = soruIdler.map(soruBul);
  // Güncellemede bir soru kaldırıldıysa cevaplar kaymasın: o sorular birlikte düşer
  return {
    ...kalan,
    sorular: bulunan.filter((s): s is Soru => s !== undefined),
    cevaplar: cevaplar.filter((_, i) => bulunan[i] !== undefined),
  } as ProvaDetay;
}
