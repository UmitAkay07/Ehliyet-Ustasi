import React, { useEffect, useMemo, useRef, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { SvgXml } from "react-native-svg";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useTheme } from "@/theme";
import { useEkranOnde } from "@/services/ekranOdagi";
import { SAHNE_GENISLIK, SAHNE_YUKSEKLIK, hareketliSvg, zeminSvg } from "./sahne";
import type { Sahne } from "./sahne";

const VARSAYILAN_SURE_MS = 7000;
/** Döngü sonunda son karede bekleme süresi */
const BEKLEME_MS = 1400;
const KARE_ARALIGI_MS = 33; // ~30 kare/sn: katmanlı SVG ile akıcı ve hafif

function saniyeBicimle(ms: number): string {
  const sn = Math.max(0, Math.floor(ms / 1000));
  return `0:${sn.toString().padStart(2, "0")}`;
}

/**
 * Soru üstünde gösterilen premium animasyonlu senaryo sahnesi.
 * Zemin (asfalt, kaldırım, peyzaj, levhalar) yalnızca bir kez çizilir; hareketli katman
 * (gölgeli araçlar, sinyal/fren/far/çakar, yayalar, ışıklar) 30 fps akıcılıkla güncellenir.
 * Dokunarak oynat/duraklat, yavaş mod (0.5x) ve baştan sarma destekler.
 */
export function SenaryoSahnesi({ sahne, otomatikOynat = true }: { sahne: Sahne; otomatikOynat?: boolean }) {
  const { colors, fontSize, fontFamily, spacing, radius } = useTheme();
  const sureMs = sahne.sureMs ?? VARSAYILAN_SURE_MS;
  const dongu = sureMs + BEKLEME_MS;

  const [oynuyor, setOynuyor] = useState(otomatikOynat);
  const [basladi, setBasladi] = useState(otomatikOynat);
  const [yavasMod, setYavasMod] = useState(false);
  const [t, setT] = useState(0);
  const onde = useEkranOnde();
  const fazRef = useRef(0);
  const hizRef = useRef(1);
  hizRef.current = yavasMod ? 0.5 : 1;

  // Sahne değiştiğinde (sonraki soruya geçince) animasyonu baştan başlat
  useEffect(() => {
    fazRef.current = 0;
    setT(0);
    setOynuyor(otomatikOynat);
    setBasladi(otomatikOynat);
  }, [sahne, otomatikOynat]);

  useEffect(() => {
    if (!oynuyor || !onde) return;
    let son = Date.now();
    const id = setInterval(() => {
      const simdi = Date.now();
      const gecen = Math.min(simdi - son, 200) * hizRef.current;
      son = simdi;
      fazRef.current = (fazRef.current + gecen) % dongu;
      setT(Math.min(1, fazRef.current / sureMs));
    }, KARE_ARALIGI_MS);
    return () => clearInterval(id);
  }, [oynuyor, onde, dongu, sureMs]);

  const zeminXml = useMemo(() => zeminSvg(sahne), [sahne]);
  const hareketliXml = useMemo(() => hareketliSvg(sahne, t), [sahne, t]);

  const basaSar = () => {
    fazRef.current = 0;
    setT(0);
    setOynuyor(true);
    setBasladi(true);
  };
  const oynatDuraklat = () => {
    setBasladi(true);
    setOynuyor((o) => !o);
  };

  const gecenMs = Math.min(sureMs, fazRef.current);

  return (
    <View
      style={{
        backgroundColor: colors.surfaceAlt,
        borderRadius: radius.md,
        borderWidth: 1,
        borderColor: colors.border,
        overflow: "hidden",
      }}
    >
      <Pressable
        onPress={oynatDuraklat}
        accessibilityRole="button"
        accessibilityLabel={oynuyor ? "Animasyonu duraklat" : "Animasyonu oynat"}
        style={{ aspectRatio: SAHNE_GENISLIK / SAHNE_YUKSEKLIK, width: "100%", backgroundColor: "#1E293B" }}
      >
        <SvgXml xml={zeminXml} width="100%" height="100%" style={{ position: "absolute", top: 0, left: 0 }} />
        <SvgXml xml={hareketliXml} width="100%" height="100%" style={{ position: "absolute", top: 0, left: 0 }} />

        {/* Üst bilgi şeridi: video oynatıcı hissi */}
        <View
          pointerEvents="none"
          style={{
            position: "absolute",
            top: 8,
            left: 8,
            right: 8,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 5,
              paddingHorizontal: 8,
              paddingVertical: 3,
              borderRadius: radius.pill,
              backgroundColor: "rgba(15, 23, 42, 0.72)",
            }}
          >
            <View
              style={{
                width: 6,
                height: 6,
                borderRadius: 3,
                backgroundColor: oynuyor ? colors.success : colors.warning,
              }}
            />
            <Text style={{ color: "#F8FAFC", fontSize: 10, fontFamily: fontFamily.extrabold, letterSpacing: 0.4 }}>
              {yavasMod ? "ANİMASYON · 0.5×" : "ANİMASYON"}
            </Text>
          </View>

          <View
            style={{
              paddingHorizontal: 7,
              paddingVertical: 3,
              borderRadius: radius.pill,
              backgroundColor: "rgba(15, 23, 42, 0.72)",
            }}
          >
            <Text
              style={{
                color: "#E2E8F0",
                fontSize: 10,
                fontFamily: fontFamily.bold,
                fontVariant: ["tabular-nums"],
              }}
            >
              {saniyeBicimle(gecenMs)} / {saniyeBicimle(sureMs)}
            </Text>
          </View>
        </View>

        {!basladi ? (
          <View
            pointerEvents="none"
            style={{ position: "absolute", top: 0, right: 0, bottom: 0, left: 0, alignItems: "center", justifyContent: "center" }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 6,
                paddingVertical: 9,
                paddingHorizontal: 16,
                borderRadius: radius.pill,
                backgroundColor: colors.primary,
              }}
            >
              <Ionicons name="play" size={16} color={colors.onPrimary} />
              <Text style={{ color: colors.onPrimary, fontSize: fontSize.sm, fontFamily: fontFamily.bold }}>
                Sahneyi oynat
              </Text>
            </View>
          </View>
        ) : null}
      </Pressable>

      {/* İnce video ilerleme çubuğu */}
      <View style={{ height: 3, width: "100%", backgroundColor: colors.border }}>
        <View style={{ height: 3, width: `${Math.round(t * 100)}%`, backgroundColor: colors.primary }} />
      </View>

      {/* Lejant + oynatıcı kontrolleri */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: spacing.sm,
          paddingHorizontal: spacing.md,
          paddingVertical: spacing.sm,
        }}
      >
        <View style={{ flex: 1, gap: 2 }}>
          {sahne.lejant.map((satir) => (
            <Text
              key={satir}
              style={{ color: colors.textMuted, fontSize: fontSize.xs, fontFamily: fontFamily.semibold, lineHeight: 16 }}
            >
              {satir}
            </Text>
          ))}
        </View>

        <Pressable
          onPress={() => setYavasMod((v) => !v)}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel={yavasMod ? "Normal hıza geç" : "Yavaş oynat"}
          style={{
            paddingHorizontal: 7,
            paddingVertical: 4,
            borderRadius: radius.sm,
            borderWidth: 1,
            borderColor: yavasMod ? colors.primary : colors.border,
            backgroundColor: yavasMod ? colors.primarySoft : colors.surface,
          }}
        >
          <Text
            style={{
              color: yavasMod ? colors.primary : colors.textMuted,
              fontSize: 11,
              fontFamily: fontFamily.extrabold,
              fontVariant: ["tabular-nums"],
            }}
          >
            {yavasMod ? "0.5×" : "1×"}
          </Text>
        </Pressable>

        <Pressable
          onPress={oynatDuraklat}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel={oynuyor ? "Duraklat" : "Oynat"}
        >
          <Ionicons name={oynuyor ? "pause-circle" : "play-circle"} size={28} color={colors.primary} />
        </Pressable>

        <Pressable onPress={basaSar} hitSlop={8} accessibilityRole="button" accessibilityLabel="Baştan oynat">
          <Ionicons name="refresh-circle" size={28} color={colors.primary} />
        </Pressable>
      </View>
    </View>
  );
}
