import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import * as Notifications from "expo-notifications";
import { yarimProvaSil } from "@/services/yarimProva";
import type { DersId, Soru } from "@/types";
import { kalanGunHesapla, tekrarGuncelle } from "@/utils/tekrar";
import type { TekrarKaydi } from "@/utils/tekrar";
import { kayitliDurumuAyikla, type AlanTuru } from "@/utils/depoDogrula";
import { puanIstegiSayisi } from "@/utils/puanKurali";

export type ThemeMode = "auto" | "light" | "dark";

export interface CozulenSoru {
  dogru: boolean;
  tarih: number;
  deneme: number;
}

export interface HataKaydi {
  soruId: string;
  dersId: DersId;
  konuId: string;
  eklenme: number;
}

export interface ProvaSonucu {
  id: string;
  tarih: number;
  dogru: number;
  yanlis: number;
  bos: number;
  puan: number;
  gecti: boolean;
  sureSaniye: number;
}

export interface AvRekor {
  enYuksekSkor: number;
  enYuksekSeri: number;
  oynananOyun: number;
}

interface Settings {
  themeMode: ThemeMode;
  onboardingTamam: boolean;
  /** ISO gün (YYYY-MM-DD) veya null */
  sinavTarihi: string | null;
  /** Simülasyon ses efektleri (sinyal, park sensörü, anons...) */
  simulasyonSesi: boolean;
}

interface AppState {
  settings: Settings;
  okunanKonular: Record<string, number>; // konuId -> okunma zamanı
  cozulenSorular: Record<string, CozulenSoru>;
  hatalar: Record<string, HataKaydi>;
  /** Aralıklı tekrar takvimi: soruId -> kutu ve sıradaki tekrar zamanı (bkz. utils/tekrar.ts) */
  tekrar: Record<string, TekrarKaydi>;
  provaGecmisi: ProvaSonucu[];
  gunlukAktivite: Record<string, number>; // YYYY-MM-DD -> çözülen soru sayısı
  /** Günün sorusu cevaplandı mı: YYYY-MM-DD -> soruId */
  gununSorusuCevap: Record<string, string>;
  /** Günün sorusunda seçilen şık: YYYY-MM-DD -> özgün şık indeksi (eski kayıtlarda yok) */
  gununSorusuSecim: Record<string, number>;
  /** Favori sorular: soruId -> eklenme zamanı */
  favoriler: Record<string, number>;
  /** Ehliyet yol haritasında tamamlanan adımlar: adım kimliği -> tamamlanma zamanı */
  yolHaritasi: Record<string, number>;
  /** Uygulamayı puanlama isteği gösterildi mi (kabul ya da ret fark etmez, bir daha sorulmaz; sıfırlamada da korunur) */
  puanIstegiGosterildi: boolean;
  /** Puan isteği kaç kez gösterildi, en son ne zaman, kullanıcı "Puan ver"e dokundu mu (kurallar: utils/puanKurali.ts; sıfırlamada korunur) */
  puanIstegiSayisi: number;
  puanIstegiSon: number;
  puanVerildi: boolean;
  sonProvaDetayi: unknown | null;
  /** 60 Saniyede Levha ve Gösterge Avı rekor kaydı */
  avRekor: AvRekor;
  /** Hızlı Tekrar Cep Kartları: öğrenildi işaretli kartlar (kartId -> zaman) */
  ogrenilenCepKartlari: Record<string, number>;

  setThemeMode: (mode: ThemeMode) => void;
  setSimulasyonSesi: (acik: boolean) => void;
  puanIstegiGosterildiIsaretle: () => void;
  puanVerildiIsaretle: () => void;
  setSinavTarihi: (tarih: string | null) => void;
  gununSorusuIsaretle: (gun: string, soruId: string, secilenIndex: number) => void;
  favoriDegistir: (soruId: string) => void;
  yolAdimiDegistir: (adimId: string) => void;
  onboardingiTamamla: () => void;
  konuOkundu: (konuId: string) => void;
  soruCevapla: (soru: Soru, secilenIndex: number) => boolean;
  /** Birden çok cevabı tek kayıtta işler (prova bitişi) */
  cevaplariIsle: (cevaplar: { soru: Soru; secilenIndex: number }[]) => void;
  hataSil: (soruId: string) => void;
  provaKaydet: (sonuc: Omit<ProvaSonucu, "id" | "tarih">) => void;
  setSonProvaDetayi: (detay: unknown | null) => void;
  avSkorKaydet: (skor: number, enYuksekSeri: number) => void;
  cepKartiDurumDegistir: (kartId: string, ogrenildi: boolean) => void;
  herseyiSifirla: () => void;
}

function bugunAnahtar(d = new Date()): string {
  // Use local timezone instead of UTC so streaks don't break based on midnight offsets
  const local = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

const baslangicSettings: Settings = {
  themeMode: "dark",
  onboardingTamam: false,
  sinavTarihi: null,
  simulasyonSesi: true,
};

const baslangicAvRekor: AvRekor = {
  enYuksekSkor: 0,
  enYuksekSeri: 0,
  oynananOyun: 0,
};

const DEPO_ADI = "ehliyet-ustasi-store-v1";

/** Kayıttaki alanların beklenen türleri; türü bozuk alan varsayılana döner (merge) */
const KAYIT_SEMASI: Record<string, AlanTuru> = {
  settings: "nesne",
  okunanKonular: "nesne",
  cozulenSorular: "nesne",
  hatalar: "nesne",
  tekrar: "nesne",
  provaGecmisi: "dizi",
  gunlukAktivite: "nesne",
  gununSorusuCevap: "nesne",
  gununSorusuSecim: "nesne",
  favoriler: "nesne",
  yolHaritasi: "nesne",
  puanIstegiGosterildi: "mantiksal",
  puanIstegiSayisi: "sayi",
  puanIstegiSon: "sayi",
  puanVerildi: "mantiksal",
  sonProvaDetayi: "nesneVeyaNull",
  avRekor: "nesne",
  ogrenilenCepKartlari: "nesne",
};

/**
 * Kayıt okunamazsa (bozuk JSON, depolama hatası) zustand "yüklendi" demez ve uygulama açılış ekranında
 * sonsuza dek kalırdı. Önce iki kez yeniden denenir (geçici hata olabilir; ilerleme silinmesin diye
 * hemen varsayılana geçilmez). Yine okunamazsa ham kayıt ayrı bir anahtara yedeklenir ve uygulama
 * varsayılanlarla açılır.
 */
let okumaHatasiSayisi = 0;
let depoKurtarmaBitti = false;
const kurtarmaDinleyicileri = new Set<() => void>();

function depoOkumaHatasi(hata: unknown): void {
  okumaHatasiSayisi += 1;
  console.warn(`[depo] kayıtlı veri okunamadı (deneme ${okumaHatasiSayisi}):`, String(hata));
  if (okumaHatasiSayisi <= 2) {
    setTimeout(() => {
      useAppStore.persist.rehydrate();
    }, okumaHatasiSayisi * 700);
    return;
  }
  AsyncStorage.getItem(DEPO_ADI)
    .then((ham) => (ham ? AsyncStorage.setItem(`${DEPO_ADI}-okunamayan-${Date.now()}`, ham) : undefined))
    .catch((e) => console.warn("[depo] okunamayan kayıt yedeklenemedi:", String(e)))
    .finally(() => {
      depoKurtarmaBitti = true;
      kurtarmaDinleyicileri.forEach((dinleyici) => dinleyici());
    });
}

/** Kayıt okunamadığı için uygulama varsayılanlarla açılmaya karar verdi mi */
export function depoKurtarildi(): boolean {
  return depoKurtarmaBitti;
}

export function depoKurtarildiginda(dinleyici: () => void): () => void {
  kurtarmaDinleyicileri.add(dinleyici);
  return () => {
    kurtarmaDinleyicileri.delete(dinleyici);
  };
}

type IlerlemeAlanlari = Pick<AppState, "settings" | "cozulenSorular" | "hatalar" | "tekrar" | "gunlukAktivite">;

/** Bir cevabın ilerlemeye etkisi: çözülenler, hata defteri, tekrar takvimi, günlük aktivite */
function cevabiIsle(state: IlerlemeAlanlari, soru: Soru, secilenIndex: number): IlerlemeAlanlari {
  const dogru = secilenIndex === soru.dogruIndex;
  const gun = bugunAnahtar();
  const simdi = Date.now();

  const hatalar = { ...state.hatalar };
  if (dogru) {
    delete hatalar[soru.id];
  } else {
    hatalar[soru.id] = {
      soruId: soru.id,
      dersId: soru.dersId,
      konuId: soru.konuId,
      eklenme: hatalar[soru.id]?.eklenme ?? simdi,
    };
  }

  // Tekrar takvimi yardımcı bir özelliktir: bir hata olsa bile cevap, hata defteri ve
  // günlük aktivite kaydedilmeye devam etmeli.
  let tekrar = state.tekrar;
  try {
    tekrar = tekrarGuncelle(
      state.tekrar,
      soru.id,
      dogru,
      simdi,
      kalanGunHesapla(state.settings.sinavTarihi, simdi),
      // eski sürümden kalan, tekrar kaydı olmayan hata girdisi kaybolmasın
      state.hatalar[soru.id]?.eklenme
    );
  } catch (hata) {
    console.warn("Tekrar takvimi güncellenemedi", hata);
  }

  return {
    settings: state.settings,
    cozulenSorular: {
      ...state.cozulenSorular,
      [soru.id]: { dogru, tarih: simdi, deneme: (state.cozulenSorular[soru.id]?.deneme ?? 0) + 1 },
    },
    hatalar,
    tekrar,
    gunlukAktivite: { ...state.gunlukAktivite, [gun]: (state.gunlukAktivite[gun] ?? 0) + 1 },
  };
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      settings: baslangicSettings,
      okunanKonular: {},
      cozulenSorular: {},
      hatalar: {},
      tekrar: {},
      provaGecmisi: [],
      gunlukAktivite: {},
      gununSorusuCevap: {},
      gununSorusuSecim: {},
      favoriler: {},
      yolHaritasi: {},
      puanIstegiGosterildi: false,
      puanIstegiSayisi: 0,
      puanIstegiSon: 0,
      puanVerildi: false,
      sonProvaDetayi: null,
      avRekor: baslangicAvRekor,
      ogrenilenCepKartlari: {},

      puanIstegiGosterildiIsaretle: () =>
        set((s) => ({
          puanIstegiGosterildi: true,
          puanIstegiSayisi: puanIstegiSayisi({ sayi: s.puanIstegiSayisi, gosterildi: s.puanIstegiGosterildi }) + 1,
          puanIstegiSon: Date.now(),
        })),
      puanVerildiIsaretle: () => set({ puanVerildi: true }),

      setThemeMode: (mode) =>
        set((s) => ({ settings: { ...s.settings, themeMode: mode } })),

      setSimulasyonSesi: (acik) =>
        set((s) => ({ settings: { ...s.settings, simulasyonSesi: acik } })),

      setSinavTarihi: (tarih) =>
        set((s) => ({ settings: { ...s.settings, sinavTarihi: tarih } })),

      gununSorusuIsaretle: (gun, soruId, secilenIndex) =>
        set((s) => ({
          gununSorusuCevap: { ...s.gununSorusuCevap, [gun]: soruId },
          gununSorusuSecim: { ...s.gununSorusuSecim, [gun]: secilenIndex },
        })),

      favoriDegistir: (soruId) =>
        set((s) => {
          const kopya = { ...(s.favoriler ?? {}) };
          if (kopya[soruId]) delete kopya[soruId];
          else kopya[soruId] = Date.now();
          return { favoriler: kopya };
        }),

      yolAdimiDegistir: (adimId) =>
        set((s) => {
          const kopya = { ...(s.yolHaritasi ?? {}) };
          if (kopya[adimId]) delete kopya[adimId];
          else kopya[adimId] = Date.now();
          return { yolHaritasi: kopya };
        }),

      onboardingiTamamla: () =>
        set((s) => ({ settings: { ...s.settings, onboardingTamam: true } })),

      konuOkundu: (konuId) =>
        set((s) => ({
          okunanKonular: { ...s.okunanKonular, [konuId]: Date.now() },
        })),

      soruCevapla: (soru, secilenIndex) => {
        set(cevabiIsle(get(), soru, secilenIndex));
        return secilenIndex === soru.dogruIndex;
      },

      cevaplariIsle: (cevaplar) => {
        // Tek yazım: her cevap için ayrı yazınca prova bitişinde kayıt 50 kez baştan yazılıyordu
        const son = cevaplar.reduce<IlerlemeAlanlari>((d, c) => cevabiIsle(d, c.soru, c.secilenIndex), get());
        set({
          cozulenSorular: son.cozulenSorular,
          hatalar: son.hatalar,
          tekrar: son.tekrar,
          gunlukAktivite: son.gunlukAktivite,
        });
      },

      hataSil: (soruId) =>
        set((s) => {
          const kopya = { ...s.hatalar };
          delete kopya[soruId];
          // Yalnızca listeden kaldırır; aralıklı tekrar takvimi sürer (hatalar.tsx'teki metinle tutarlı)
          return { hatalar: kopya };
        }),

      provaKaydet: (sonuc) =>
        set((s) => ({
          provaGecmisi: [
            {
              ...sonuc,
              id: `prova-${Date.now()}`,
              tarih: Date.now(),
            },
            ...s.provaGecmisi,
          ].slice(0, 50),
        })),

      setSonProvaDetayi: (detay) => set({ sonProvaDetayi: detay }),

      avSkorKaydet: (skor, enYuksekSeri) =>
        set((s) => {
          const onceki = s.avRekor ?? baslangicAvRekor;
          return {
            avRekor: {
              enYuksekSkor: Math.max(onceki.enYuksekSkor ?? 0, skor),
              enYuksekSeri: Math.max(onceki.enYuksekSeri ?? 0, enYuksekSeri),
              oynananOyun: (onceki.oynananOyun ?? 0) + 1,
            },
          };
        }),

      cepKartiDurumDegistir: (kartId, ogrenildi) =>
        set((s) => {
          const kopya = { ...(s.ogrenilenCepKartlari ?? {}) };
          if (ogrenildi) kopya[kartId] = Date.now();
          else delete kopya[kartId];
          return { ogrenilenCepKartlari: kopya };
        }),

      herseyiSifirla: () => {
        Notifications.cancelAllScheduledNotificationsAsync().catch(() => {});
        yarimProvaSil();
        // Okunamayan kayıttan kalan yedek kopyalar da silinir
        AsyncStorage.getAllKeys()
          .then((k) => AsyncStorage.multiRemove(k.filter((ad) => ad.startsWith(`${DEPO_ADI}-okunamayan-`))))
          .catch((e) => console.warn("[depo] yedekler silinemedi:", String(e)));
        set((s) => ({
          okunanKonular: {},
          cozulenSorular: {},
          hatalar: {},
          tekrar: {},
          provaGecmisi: [],
          gunlukAktivite: {},
          gununSorusuCevap: {},
          gununSorusuSecim: {},
          favoriler: {},
          yolHaritasi: {},
          sonProvaDetayi: null,
          avRekor: baslangicAvRekor,
          ogrenilenCepKartlari: {},
          settings: { ...baslangicSettings, themeMode: s.settings.themeMode },
        }));
      },
    }),
    {
      name: DEPO_ADI,
      storage: createJSONStorage(() => AsyncStorage),
      onRehydrateStorage: () => (_durum, hata) => {
        if (hata) depoOkumaHatasi(hata);
      },
      partialize: (s) => ({
        settings: s.settings,
        okunanKonular: s.okunanKonular,
        cozulenSorular: s.cozulenSorular,
        hatalar: s.hatalar,
        tekrar: s.tekrar,
        provaGecmisi: s.provaGecmisi,
        gunlukAktivite: s.gunlukAktivite,
        gununSorusuCevap: s.gununSorusuCevap,
        gununSorusuSecim: s.gununSorusuSecim,
        favoriler: s.favoriler,
        yolHaritasi: s.yolHaritasi,
        puanIstegiGosterildi: s.puanIstegiGosterildi,
        puanIstegiSayisi: s.puanIstegiSayisi,
        puanIstegiSon: s.puanIstegiSon,
        puanVerildi: s.puanVerildi,
        sonProvaDetayi: s.sonProvaDetayi,
        avRekor: s.avRekor,
        ogrenilenCepKartlari: s.ogrenilenCepKartlari,
      }),
      merge: (persisted, current) => {
        const { gecerli, atilan } = kayitliDurumuAyikla(persisted, KAYIT_SEMASI);
        if (atilan.length > 0) console.warn("[depo] türü bozuk alanlar varsayılana döndü:", atilan.join(", "));
        const p = gecerli as Partial<AppState>;
        return {
          ...current,
          ...p,
          settings: {
            ...baslangicSettings,
            ...current.settings,
            ...(p.settings ?? {}),
          },
          avRekor: {
            ...baslangicAvRekor,
            ...(p.avRekor ?? {}),
          },
        };
      },
    }
  )
);

// Türetilmiş yardımcılar (selector değil, saf fonksiyon)
export function seriHesapla(gunlukAktivite: Record<string, number>): number {
  let seri = 0;
  const d = new Date();
  for (;;) {
    const anahtar = bugunAnahtar(d);
    if ((gunlukAktivite[anahtar] ?? 0) > 0) {
      seri += 1;
      d.setDate(d.getDate() - 1);
    } else if (seri === 0 && anahtar === bugunAnahtar()) {
      // bugün henüz çözülmediyse dünden devam edebilir
      d.setDate(d.getDate() - 1);
      const dunAnahtar = bugunAnahtar(d);
      if ((gunlukAktivite[dunAnahtar] ?? 0) > 0) {
        continue;
      }
      break;
    } else {
      break;
    }
  }
  return seri;
}

export { bugunAnahtar };
