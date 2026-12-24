import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AppState, BackHandler, Pressable, Text, View, useWindowDimensions } from "react-native";
import { SvgXml } from "react-native-svg";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Screen, ScreenHeader, Button } from "@/components/ui";
import { IsaretGorseli } from "@/components/IsaretGorseli";
import { avKapakSvg, gostergeSvg } from "@/animations/gostergeMotoru";
import { GOSTERGE_LAMBALARI } from "@/data/gostergeler";
import { TRAFIK_ISARETLERI } from "@/data/isaretler";
import { ISARET_IMAGES } from "@/data/isaretImageMap";
import {
  AV_BASLANGIC_CAN,
  AV_BONUS_SERI,
  AV_BONUS_SURE_SN,
  AV_SURE_SN,
  avDereceHesapla,
  avLevhaHavuzu,
  avSorusuUret,
  komboCarpani,
  puanHesapla,
} from "@/utils/avOyunu";
import type { AvModu, AvSorusu } from "@/utils/avOyunu";
import { useAppStore } from "@/store/useAppStore";
import { usePuanIstegiTetikle } from "@/store/usePuanIstegi";
import { useTheme } from "@/theme";
import type { IconName } from "@/types";

type Asama = "giris" | "oyun" | "sonuc";

interface YanlisKaydi {
  soru: AvSorusu;
  secilenAd: string;
}

const MODLAR: { id: AvModu; baslik: string; aciklama: string; ikon: IconName }[] = [
  {
    id: "karma",
    baslik: "Karma Av",
    aciklama: "Trafik levhaları + 22 gösterge lambası birlikte",
    ikon: "flash",
  },
  {
    id: "levha",
    baslik: "Sadece Levhalar",
    aciklama: "Sınavda öne çıkan trafik işaretleri",
    ikon: "warning",
  },
  {
    id: "gosterge",
    baslik: "Sadece Göstergeler",
    aciklama: "Kırmızı · sarı · yeşil · mavi araç ikaz lambaları",
    ikon: "speedometer",
  },
];

/** Yanlış cevapta doğru şık ve anlam bu kadar görünür (süre bu sırada durur) */
const YANLIS_GOSTERIM_MS = 2800;

const AV_LEVHALARI = avLevhaHavuzu(TRAFIK_ISARETLERI, (id) => id in ISARET_IMAGES);

export default function LevhaAviScreen() {
  const { colors, fontSize, fontFamily, spacing, radius } = useTheme();
  const { height } = useWindowDimensions();
  const avRekor = useAppStore((s) => s.avRekor);
  const avSkorKaydet = useAppStore((s) => s.avSkorKaydet);

  const [asama, setAsama] = useState<Asama>("giris");
  const [mod, setMod] = useState<AvModu>("karma");
  const [kalanSn, setKalanSn] = useState(AV_SURE_SN);
  const [can, setCan] = useState(AV_BASLANGIC_CAN);
  const [skor, setSkor] = useState(0);
  const [seri, setSeri] = useState(0);
  const [enIyiSeri, setEnIyiSeri] = useState(0);
  const [dogruSayisi, setDogruSayisi] = useState(0);
  const [yanlislar, setYanlislar] = useState<YanlisKaydi[]>([]);
  const [yeniRekor, setYeniRekor] = useState(false);

  const [soru, setSoru] = useState<AvSorusu | null>(null);
  const [secilenIdx, setSecilenIdx] = useState<number | null>(null);
  const [bildirim, setBildirim] = useState<{ metin: string; renk: string } | null>(null);

  const gorulenRef = useRef<string[]>([]);
  const gecisTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const bittiRef = useRef(false);
  const skorRef = useRef(0);
  const enIyiSeriRef = useRef(0);
  const oncekiRekorRef = useRef(0);
  const sureDurduRef = useRef(false);
  const canRef = useRef(AV_BASLANGIC_CAN);
  const [duraklatildi, setDuraklatildi] = useState(false);

  skorRef.current = skor;
  enIyiSeriRef.current = enIyiSeri;
  canRef.current = can;

  // Yarıda bırakılan ya da kötü geçen turun hemen ardından puan istenmez
  usePuanIstegiTetikle(asama === "sonuc" && dogruSayisi >= 5);

  const kapakXml = useMemo(() => avKapakSvg(), []);

  const oyunuBitir = useCallback(() => {
    if (bittiRef.current) return;
    bittiRef.current = true;
    if (gecisTimerRef.current) {
      clearTimeout(gecisTimerRef.current);
      gecisTimerRef.current = null;
    }
    const finalSkor = skorRef.current;
    const finalSeri = enIyiSeriRef.current;
    setYeniRekor(finalSkor > 0 && finalSkor > oncekiRekorRef.current);
    avSkorKaydet(finalSkor, finalSeri);
    setAsama("sonuc");
  }, [avSkorKaydet]);

  // Geri sayım sayacı
  useEffect(() => {
    if (asama !== "oyun") return;
    const id = setInterval(() => {
      // Cevap gösterilirken ve oyun duraklatılmışken süre işlemez
      if (sureDurduRef.current) return;
      setKalanSn((onceki) => {
        if (onceki <= 1) {
          clearInterval(id);
          queueMicrotask(oyunuBitir);
          return 0;
        }
        return onceki - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [asama, oyunuBitir]);

  // Ekrandan çıkarken bekleyen timer'ı temizle
  useEffect(() => {
    return () => {
      if (gecisTimerRef.current) clearTimeout(gecisTimerRef.current);
    };
  }, []);

  const sonrakiSoru = useCallback(
    (hedefMod: AvModu) => {
      const yeni = avSorusuUret(hedefMod, AV_LEVHALARI, GOSTERGE_LAMBALARI, gorulenRef.current);
      gorulenRef.current = [...gorulenRef.current.slice(-18), yeni.id];
      setSoru(yeni);
      setSecilenIdx(null);
      setBildirim(null);
      sureDurduRef.current = false;
    },
    []
  );

  // Uygulama arka plana geçince oyun durur; dönünce yeni soruyla sürer (arada bakıp düşünmek avantaj olmasın)
  useEffect(() => {
    if (asama !== "oyun") return;
    const abonelik = AppState.addEventListener("change", (durum) => {
      if (durum === "active" || bittiRef.current) return;
      if (gecisTimerRef.current) clearTimeout(gecisTimerRef.current);
      gecisTimerRef.current = null;
      sureDurduRef.current = true;
      setDuraklatildi(true);
    });
    return () => abonelik.remove();
  }, [asama]);

  const devamEt = () => {
    setDuraklatildi(false);
    if (canRef.current <= 0) oyunuBitir();
    else sonrakiSoru(mod);
  };

  /** Çıkış: cevap verildiyse skor kaydedilip sonuç gösterilir, verilmediyse mod seçimine dönülür */
  const oyundanCik = useCallback(() => {
    if (dogruSayisi + yanlislar.length > 0) {
      oyunuBitir();
      return;
    }
    bittiRef.current = true;
    if (gecisTimerRef.current) clearTimeout(gecisTimerRef.current);
    setAsama("giris");
  }, [dogruSayisi, yanlislar.length, oyunuBitir]);

  useEffect(() => {
    if (asama !== "oyun") return;
    const abonelik = BackHandler.addEventListener("hardwareBackPress", () => {
      oyundanCik();
      return true;
    });
    return () => abonelik.remove();
  }, [asama, oyundanCik]);

  const oyunuBaslat = (seciliMod: AvModu = mod) => {
    if (gecisTimerRef.current) clearTimeout(gecisTimerRef.current);
    bittiRef.current = false;
    oncekiRekorRef.current = avRekor?.enYuksekSkor ?? 0;
    gorulenRef.current = [];
    setMod(seciliMod);
    setKalanSn(AV_SURE_SN);
    setCan(AV_BASLANGIC_CAN);
    setSkor(0);
    setSeri(0);
    setEnIyiSeri(0);
    setDogruSayisi(0);
    setYanlislar([]);
    setYeniRekor(false);
    setDuraklatildi(false);
    sonrakiSoru(seciliMod);
    setAsama("oyun");
  };

  const secenekSec = (idx: number) => {
    if (!soru || secilenIdx !== null || bittiRef.current) return;
    setSecilenIdx(idx);
    sureDurduRef.current = true;

    const dogru = idx === soru.dogruIndex;
    if (dogru) {
      const yeniSeri = seri + 1;
      const { kazanilanPuan, carpan, bonusSureSn } = puanHesapla(yeniSeri);
      setSeri(yeniSeri);
      setEnIyiSeri((e) => Math.max(e, yeniSeri));
      setDogruSayisi((d) => d + 1);
      setSkor((s) => s + kazanilanPuan);
      if (bonusSureSn > 0) {
        setKalanSn((sn) => Math.min(AV_SURE_SN, sn + bonusSureSn));
        setBildirim({
          metin: `+${kazanilanPuan} puan · ${yeniSeri} seri! +${bonusSureSn} sn bonus`,
          renk: colors.success,
        });
      } else {
        setBildirim({
          metin: carpan > 1 ? `+${kazanilanPuan} puan (×${carpan} kombo!)` : `+${kazanilanPuan} puan`,
          renk: colors.success,
        });
      }
      gecisTimerRef.current = setTimeout(() => {
        if (!bittiRef.current) sonrakiSoru(mod);
      }, 520);
    } else {
      const kalanCan = can - 1;
      setCan(kalanCan);
      setSeri(0);
      setYanlislar((prev) => [...prev, { soru, secilenAd: soru.secenekler[idx] }]);
      setBildirim({ metin: soru.anlam, renk: colors.danger });

      gecisTimerRef.current = setTimeout(() => {
        if (bittiRef.current) return;
        if (kalanCan <= 0) oyunuBitir();
        else sonrakiSoru(mod);
      }, YANLIS_GOSTERIM_MS);
    }
  };

  // ══════════════════ 1. GİRİŞ EKRANI ══════════════════
  if (asama === "giris") {
    return (
      <Screen>
        <ScreenHeader title="Levha ve Gösterge Avı" subtitle="60 saniyede hızlı tanıma oyunu" />

        {/* Özel çizgi film konseptli oyun afişi */}
        <View
          style={{
            borderRadius: radius.lg,
            overflow: "hidden",
            borderWidth: 1,
            borderColor: colors.border,
            backgroundColor: colors.surfaceAlt,
          }}
        >
          <View style={{ width: "100%", aspectRatio: 360 / 156 }}>
            <SvgXml xml={kapakXml} width="100%" height="100%" />
          </View>
        </View>

        {/* Rekor özeti */}
        <View
          style={{
            flexDirection: "row",
            backgroundColor: colors.surfaceAlt,
            borderRadius: radius.lg,
            borderWidth: 1,
            borderColor: colors.border,
            paddingVertical: spacing.md,
          }}
        >
          {[
            { ikon: "trophy" as IconName, renk: colors.warning, deger: avRekor?.enYuksekSkor ?? 0, ad: "Rekor Skor" },
            { ikon: "flame" as IconName, renk: colors.danger, deger: `${avRekor?.enYuksekSeri ?? 0} seri`, ad: "En Uzun Seri" },
            { ikon: "game-controller" as IconName, renk: colors.primary, deger: avRekor?.oynananOyun ?? 0, ad: "Oynanan" },
          ].map((item, idx) => (
            <View
              key={item.ad}
              style={{
                flex: 1,
                alignItems: "center",
                gap: 3,
                borderLeftWidth: idx === 0 ? 0 : 1,
                borderLeftColor: colors.border,
              }}
            >
              <Ionicons name={item.ikon} size={17} color={item.renk} />
              <Text style={{ color: colors.text, fontSize: fontSize.md, fontFamily: fontFamily.extrabold }}>
                {item.deger}
              </Text>
              <Text style={{ color: colors.textFaint, fontSize: 11, fontFamily: fontFamily.bold }}>{item.ad}</Text>
            </View>
          ))}
        </View>

        {/* Mod seçimi */}
        <View style={{ gap: spacing.sm }}>
          <Text style={{ color: colors.textMuted, fontSize: fontSize.sm, fontFamily: fontFamily.extrabold }}>
            Oyun Modu Seç
          </Text>
          {MODLAR.map((m) => {
            const secili = mod === m.id;
            return (
              <Pressable
                key={m.id}
                onPress={() => setMod(m.id)}
                style={({ pressed }) => ({
                  flexDirection: "row",
                  alignItems: "center",
                  gap: spacing.md,
                  padding: spacing.md,
                  borderRadius: radius.lg,
                  backgroundColor: secili ? colors.primarySoft : colors.surfaceAlt,
                  borderWidth: 1.5,
                  borderColor: secili ? colors.primary : colors.border,
                  opacity: pressed ? 0.78 : 1,
                })}
              >
                <View
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 12,
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: secili ? colors.primary : colors.surface,
                  }}
                >
                  <Ionicons name={m.ikon} size={20} color={secili ? colors.onPrimary : colors.primary} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ color: colors.text, fontSize: fontSize.md, fontFamily: fontFamily.extrabold }}>
                    {m.baslik}
                  </Text>
                  <Text style={{ color: colors.textMuted, fontSize: 12, fontFamily: fontFamily.semibold, marginTop: 1 }}>
                    {m.aciklama}
                  </Text>
                </View>
                <Ionicons
                  name={secili ? "checkmark-circle" : "ellipse-outline"}
                  size={20}
                  color={secili ? colors.primary : colors.textFaint}
                />
              </Pressable>
            );
          })}
        </View>

        <Button label="60 Saniye Avına Başla" icon="play" size="lg" onPress={() => oyunuBaslat(mod)} />
      </Screen>
    );
  }

  // ══════════════════ 3. SONUÇ EKRANI ══════════════════
  if (asama === "sonuc") {
    const derece = avDereceHesapla(skor, dogruSayisi);
    const toplam = dogruSayisi + yanlislar.length;
    const yuzde = toplam > 0 ? Math.round((dogruSayisi / toplam) * 100) : 0;

    return (
      <Screen>
        <ScreenHeader title="Av Tamamlandı" subtitle={MODLAR.find((m) => m.id === mod)?.baslik} />

        {/* Skor kahraman kartı */}
        <View
          style={{
            backgroundColor: colors.surfaceAlt,
            borderRadius: radius.xl,
            borderWidth: 1.5,
            borderColor: yeniRekor ? colors.warning : colors.primary,
            padding: spacing.xl,
            alignItems: "center",
            gap: spacing.sm,
          }}
        >
          {yeniRekor ? (
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 5,
                paddingHorizontal: 12,
                paddingVertical: 4,
                borderRadius: radius.pill,
                backgroundColor: colors.warningSoft,
              }}
            >
              <Ionicons name="trophy" size={14} color={colors.warning} />
              <Text style={{ color: colors.warning, fontSize: 11.5, fontFamily: fontFamily.extrabold }}>
                YENİ REKOR!
              </Text>
            </View>
          ) : null}

          <Text style={{ color: colors.primary, fontSize: 48, fontFamily: fontFamily.extrabold, letterSpacing: -1 }}>
            {skor}
          </Text>
          <Text style={{ color: colors.text, fontSize: fontSize.lg, fontFamily: fontFamily.extrabold }}>
            {derece.unvan}
          </Text>
          <Text
            style={{
              color: colors.textMuted,
              fontSize: fontSize.sm,
              fontFamily: fontFamily.semibold,
              textAlign: "center",
              lineHeight: 20,
            }}
          >
            {derece.mesaj}
          </Text>

          <View
            style={{
              flexDirection: "row",
              width: "100%",
              marginTop: spacing.md,
              paddingTop: spacing.md,
              borderTopWidth: 1,
              borderTopColor: colors.border,
            }}
          >
            {[
              { ad: "Doğru", deger: `${dogruSayisi}`, renk: colors.success },
              { ad: "İsabet", deger: `%${yuzde}`, renk: colors.primary },
              { ad: "En İyi Seri", deger: `${enIyiSeri}`, renk: colors.warning },
            ].map((s) => (
              <View key={s.ad} style={{ flex: 1, alignItems: "center" }}>
                <Text style={{ color: s.renk, fontSize: fontSize.lg, fontFamily: fontFamily.extrabold }}>
                  {s.deger}
                </Text>
                <Text style={{ color: colors.textFaint, fontSize: 11, fontFamily: fontFamily.bold }}>{s.ad}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Yanlış yapılanların görselli hızlı tekrarı */}
        {yanlislar.length > 0 ? (
          <View style={{ gap: spacing.sm }}>
            <Text style={{ color: colors.textMuted, fontSize: fontSize.sm, fontFamily: fontFamily.extrabold }}>
              Kaçırdığın İşaretler ({yanlislar.length}) — Hemen Öğren
            </Text>
            {yanlislar.map((y, idx) => (
              <View
                key={`${y.soru.id}-${idx}`}
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  gap: spacing.md,
                  padding: spacing.md,
                  borderRadius: radius.lg,
                  backgroundColor: colors.surfaceAlt,
                  borderWidth: 1,
                  borderColor: colors.border,
                }}
              >
                <View
                  style={{
                    width: 54,
                    height: 54,
                    borderRadius: radius.md,
                    backgroundColor: colors.surface,
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {y.soru.tur === "gosterge" && y.soru.gostergeRenk ? (
                    <SvgXml xml={gostergeSvg(y.soru.id, y.soru.gostergeRenk, 48)} width={48} height={48} />
                  ) : (
                    <IsaretGorseli isaretId={y.soru.id} boyut={44} etiket={y.soru.hedefAd} />
                  )}
                </View>
                <View style={{ flex: 1, gap: 2 }}>
                  <Text style={{ color: colors.text, fontSize: fontSize.sm, fontFamily: fontFamily.extrabold }}>
                    {y.soru.hedefAd}
                  </Text>
                  <Text style={{ fontFamily: fontFamily.regular, color: colors.textMuted, fontSize: 12, lineHeight: 17 }}>
                    {y.soru.anlam}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        ) : (
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: spacing.sm,
              padding: spacing.md,
              borderRadius: radius.lg,
              backgroundColor: colors.successSoft,
              borderWidth: 1,
              borderColor: colors.success,
            }}
          >
            <Ionicons name="checkmark-circle" size={20} color={colors.success} />
            <Text style={{ color: colors.text, fontSize: fontSize.sm, fontFamily: fontFamily.bold, flex: 1 }}>
              Sıfır hata! Bu turda hiçbir levha veya göstergeyi kaçırmadın.
            </Text>
          </View>
        )}

        <View style={{ gap: spacing.sm }}>
          <Button label="Tekrar Oyna" icon="refresh" size="lg" onPress={() => oyunuBaslat(mod)} />
          <Button label="Mod Değiştir" variant="secondary" onPress={() => setAsama("giris")} />
        </View>
      </Screen>
    );
  }

  // ══════════════════ 2. AKTİF OYUN EKRANI ══════════════════
  const kritikSure = kalanSn <= 10;
  const carpan = komboCarpani(seri);
  // Kısa telefonda D şıkkı ekranın altında kalmasın: levha kutusu ve boşluklar daralır
  const kisaEkran = height < 720;
  const kutu = kisaEkran ? 92 : 124;
  const sureYuzde = Math.max(0, Math.min(100, (kalanSn / AV_SURE_SN) * 100));

  if (duraklatildi) {
    return (
      <Screen>
        <ScreenHeader title="Oyun Duraklatıldı" subtitle={`${kalanSn} sn · ${skor} puan · ${can} can`} />
        <Text style={{ fontFamily: fontFamily.regular, color: colors.textMuted, fontSize: fontSize.md, lineHeight: 22 }}>
          Süren durdu. Devam ettiğinde yeni bir soruyla sürer.
        </Text>
        <Button label="Devam Et" icon="play" size="lg" onPress={devamEt} />
        <Button label="Oyunu Bitir" variant="secondary" onPress={oyundanCik} />
      </Screen>
    );
  }

  return (
    <Screen contentStyle={{ gap: kisaEkran ? spacing.sm : spacing.md }}>
      {/* Üst HUD: Çıkış · Canlar · Süre · Skor */}
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: spacing.sm }}>
        <Pressable
          onPress={oyundanCik}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel="Oyundan çık"
          style={{
            width: 36,
            height: 36,
            borderRadius: 18,
            backgroundColor: colors.surfaceAlt,
            borderWidth: 1,
            borderColor: colors.border,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Ionicons name="close" size={18} color={colors.text} />
        </Pressable>

        {/* Can (Kalpler) */}
        <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
          {Array.from({ length: AV_BASLANGIC_CAN }).map((_, i) => (
            <Ionicons
              key={i}
              name={i < can ? "heart" : "heart-outline"}
              size={20}
              color={i < can ? colors.danger : colors.textFaint}
            />
          ))}
        </View>

        {/* Süre rozeti */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 5,
            paddingHorizontal: 11,
            paddingVertical: 5,
            borderRadius: radius.pill,
            backgroundColor: kritikSure ? colors.dangerSoft : colors.surfaceAlt,
            borderWidth: 1,
            borderColor: kritikSure ? colors.danger : colors.border,
          }}
        >
          <Ionicons name="timer-outline" size={15} color={kritikSure ? colors.danger : colors.primary} />
          <Text
            style={{
              color: kritikSure ? colors.danger : colors.text,
              fontSize: fontSize.sm,
              fontFamily: fontFamily.extrabold,
              fontVariant: ["tabular-nums"],
            }}
          >
            {kalanSn} sn
          </Text>
        </View>

        {/* Skor rozeti */}
        <View
          style={{
            paddingHorizontal: 11,
            paddingVertical: 5,
            borderRadius: radius.pill,
            backgroundColor: colors.primarySoft,
            borderWidth: 1,
            borderColor: colors.primary,
          }}
        >
          <Text
            style={{
              color: colors.primary,
              fontSize: fontSize.sm,
              fontFamily: fontFamily.extrabold,
              fontVariant: ["tabular-nums"],
            }}
          >
            {skor} p
          </Text>
        </View>
      </View>

      {/* Canlı süre çubuğu */}
      <View style={{ height: 5, borderRadius: 3, backgroundColor: colors.border, overflow: "hidden" }}>
        <View
          style={{
            height: 5,
            borderRadius: 3,
            width: `${sureYuzde}%`,
            backgroundColor: kritikSure ? colors.danger : colors.primary,
          }}
        />
      </View>

      {/* Vitrin Kartı: Büyük Levha veya Otantik Gösterge Kadranı */}
      {soru ? (
        <View
          style={{
            backgroundColor: colors.surfaceAlt,
            borderRadius: radius.xl,
            borderWidth: 1,
            borderColor: colors.border,
            paddingVertical: kisaEkran ? spacing.sm : spacing.lg,
            paddingHorizontal: spacing.md,
            alignItems: "center",
            gap: kisaEkran ? spacing.xs : spacing.sm,
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
            <View
              style={{
                paddingHorizontal: 10,
                paddingVertical: 3,
                borderRadius: radius.pill,
                backgroundColor: colors.surface,
                borderWidth: 1,
                borderColor: colors.border,
              }}
            >
              <Text style={{ color: colors.textMuted, fontSize: 11, fontFamily: fontFamily.extrabold }}>
                {soru.altBilgi}
              </Text>
            </View>
            {seri >= 2 ? (
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 3,
                  paddingHorizontal: 9,
                  paddingVertical: 3,
                  borderRadius: radius.pill,
                  backgroundColor: colors.warningSoft,
                }}
              >
                <Ionicons name="flame" size={12} color={colors.warning} />
                <Text style={{ color: colors.warning, fontSize: 11, fontFamily: fontFamily.extrabold }}>
                  {seri} seri{carpan > 1 ? ` · ×${carpan}` : ""}
                </Text>
              </View>
            ) : null}
          </View>

          <View
            style={{
              width: kutu,
              height: kutu,
              borderRadius: 24,
              backgroundColor: soru.tur === "gosterge" ? "#0D121B" : colors.surface,
              borderWidth: 1,
              borderColor: colors.border,
              alignItems: "center",
              justifyContent: "center",
              marginVertical: 4,
            }}
          >
            {soru.tur === "gosterge" && soru.gostergeRenk ? (
              <SvgXml xml={gostergeSvg(soru.id, soru.gostergeRenk, kutu - 16)} width={kutu - 16} height={kutu - 16} />
            ) : (
              <IsaretGorseli isaretId={soru.id} boyut={kutu - 22} />
            )}
          </View>

          <Text style={{ color: colors.textMuted, fontSize: 12.5, fontFamily: fontFamily.bold }}>
            {soru.tur === "gosterge"
              ? "Bu gösterge paneli ikaz lambası ne anlama gelir?"
              : "Bu trafik işareti neyi bildirir?"}
          </Text>
        </View>
      ) : null}

      {/* Anlık geri bildirim şeridi (sabit yükseklikli, zıplama yapmaz) */}
      <View style={{ minHeight: 38, justifyContent: "center" }}>
        {bildirim ? (
          <View
            style={{
              paddingHorizontal: spacing.md,
              paddingVertical: 7,
              borderRadius: radius.md,
              backgroundColor: bildirim.renk === colors.success ? colors.successSoft : colors.dangerSoft,
              borderWidth: 1,
              borderColor: bildirim.renk,
            }}
          >
            <Text
              style={{
                color: colors.text,
                fontSize: 12,
                fontFamily: fontFamily.bold,
                textAlign: "center",
                lineHeight: 17,
              }}
              numberOfLines={3}
            >
              {bildirim.metin}
            </Text>
          </View>
        ) : (
          <Text style={{ color: colors.textFaint, fontSize: 11.5, fontFamily: fontFamily.semibold, textAlign: "center" }}>
            Her {AV_BONUS_SERI} üst üste doğruda +{AV_BONUS_SURE_SN} sn bonus süre!
          </Text>
        )}
      </View>

      {/* 4 Geniş Seçenek */}
      {soru ? (
        <View style={{ gap: spacing.sm }}>
          {soru.secenekler.map((secenek, i) => {
            const cevaplandi = secilenIdx !== null;
            const buDogru = i === soru.dogruIndex;
            const buSecilen = i === secilenIdx;

            let bg = colors.surfaceAlt;
            let border = colors.border;
            let metinRenk = colors.text;

            if (cevaplandi) {
              if (buDogru) {
                bg = colors.successSoft;
                border = colors.success;
                metinRenk = colors.success;
              } else if (buSecilen) {
                bg = colors.dangerSoft;
                border = colors.danger;
                metinRenk = colors.danger;
              }
            }

            return (
              <Pressable
                key={`${soru.id}-${i}`}
                disabled={cevaplandi}
                onPress={() => secenekSec(i)}
                style={({ pressed }) => ({
                  flexDirection: "row",
                  alignItems: "center",
                  gap: spacing.sm,
                  minHeight: 52,
                  paddingHorizontal: spacing.md,
                  paddingVertical: 11,
                  borderRadius: radius.lg,
                  backgroundColor: bg,
                  borderWidth: 1.5,
                  borderColor: border,
                  opacity: pressed ? 0.78 : 1,
                })}
              >
                <View
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: 12,
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: colors.surface,
                    borderWidth: 1,
                    borderColor: border,
                  }}
                >
                  <Text style={{ color: metinRenk, fontSize: 11.5, fontFamily: fontFamily.extrabold }}>
                    {["A", "B", "C", "D"][i]}
                  </Text>
                </View>
                <Text
                  style={{
                    flex: 1,
                    color: metinRenk,
                    fontSize: fontSize.sm,
                    fontFamily: fontFamily.extrabold,
                    lineHeight: 19,
                  }}
                  numberOfLines={2}
                >
                  {secenek}
                </Text>
                {cevaplandi && buDogru ? (
                  <Ionicons name="checkmark-circle" size={20} color={colors.success} />
                ) : cevaplandi && buSecilen ? (
                  <Ionicons name="close-circle" size={20} color={colors.danger} />
                ) : null}
              </Pressable>
            );
          })}
        </View>
      ) : null}
    </Screen>
  );
}
