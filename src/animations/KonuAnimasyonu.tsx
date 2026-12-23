import React, { useEffect, useMemo, useRef, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { SvgXml } from "react-native-svg";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useTheme } from "@/theme";
import { useEkranOnde } from "@/services/ekranOdagi";
import {
  GORSEL_GENISLIK,
  KONU_ANIM_IDS,
  KONU_GORSEL_META,
  konuGorselSvg,
} from "./konuGorselMotoru";

export { KONU_ANIM_IDS };

const KARE_ARALIGI_MS = 45; // ~22 fps: akıcı, hafif ve batarya dostu

export function konuAnimasyonluMu(id: string): boolean {
  return KONU_ANIM_IDS.has(id);
}

/**
 * Konu anlatımları içindeki interaktif 2D vektör animasyon oynatıcısı.
 * Dokunarak oynat/duraklat, 0.5x yavaş mod ve baştan başlatma destekler.
 */
export function KonuAnimasyonu({ id }: { id: string }) {
  const { scheme, colors, fontSize, fontFamily, spacing, radius } = useTheme();
  const karanlik = scheme === "dark";
  const meta = KONU_GORSEL_META[id];

  const [oynuyor, setOynuyor] = useState(true);
  const [yavas, setYavas] = useState(false);
  const [t, setT] = useState(0);
  const onde = useEkranOnde();
  const fazRef = useRef(0);
  const hizRef = useRef(1);
  hizRef.current = yavas ? 0.5 : 1;

  const sureMs = meta?.sureMs ?? 4400;

  useEffect(() => {
    fazRef.current = 0;
    setT(0);
  }, [id]);

  useEffect(() => {
    if (!oynuyor || !onde || !meta) return;
    let son = Date.now();
    const timer = setInterval(() => {
      const simdi = Date.now();
      const gecen = Math.min(simdi - son, 200) * hizRef.current;
      son = simdi;
      fazRef.current = (fazRef.current + gecen) % sureMs;
      setT(fazRef.current / sureMs);
    }, KARE_ARALIGI_MS);
    return () => clearInterval(timer);
  }, [oynuyor, onde, sureMs, meta]);

  const xml = useMemo(() => (meta ? konuGorselSvg(id, t, karanlik) : ""), [id, t, karanlik, meta]);

  if (!meta) return null;

  const basaSar = () => {
    fazRef.current = 0;
    setT(0);
    setOynuyor(true);
  };

  return (
    <View
      style={{
        backgroundColor: colors.surfaceAlt,
        borderRadius: radius.lg,
        borderWidth: 1,
        borderColor: colors.border,
        overflow: "hidden",
      }}
    >
      {/* Üst başlık + CANLI rozeti */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          paddingHorizontal: spacing.md,
          paddingTop: spacing.sm,
          paddingBottom: 6,
          gap: spacing.sm,
        }}
      >
        <View style={{ flex: 1 }}>
          <Text
            style={{ color: colors.text, fontSize: fontSize.sm, fontFamily: fontFamily.extrabold }}
            numberOfLines={1}
          >
            {meta.baslik}
          </Text>
          <Text
            style={{ color: colors.textMuted, fontSize: 11, fontFamily: fontFamily.semibold, marginTop: 1 }}
            numberOfLines={2}
          >
            {meta.altBaslik}
          </Text>
        </View>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 4,
            paddingHorizontal: 8,
            paddingVertical: 3,
            borderRadius: radius.pill,
            backgroundColor: colors.primarySoft,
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
          <Text style={{ color: colors.primary, fontSize: 10, fontFamily: fontFamily.extrabold }}>
            ANİMASYON
          </Text>
        </View>
      </View>

      {/* Sahne alanı */}
      <Pressable
        onPress={() => setOynuyor((p) => !p)}
        accessibilityRole="button"
        accessibilityLabel={oynuyor ? "Animasyonu duraklat" : "Animasyonu oynat"}
        style={{
          width: "100%",
          aspectRatio: GORSEL_GENISLIK / meta.yukseklik,
        }}
      >
        <SvgXml xml={xml} width="100%" height="100%" />
      </Pressable>

      {/* İnce ilerleme çubuğu */}
      <View style={{ height: 2.5, width: "100%", backgroundColor: colors.border }}>
        <View style={{ height: 2.5, width: `${Math.round(t * 100)}%`, backgroundColor: colors.primary }} />
      </View>

      {/* Alt kontrol çubuğu */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          paddingHorizontal: spacing.md,
          paddingVertical: 7,
        }}
      >
        <Text style={{ color: colors.textFaint, fontSize: 11, fontFamily: fontFamily.semibold }}>
          {oynuyor ? "Duraklatmak için sahneye dokun" : "Devam etmek için dokun"}
        </Text>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
          <Pressable
            onPress={() => setYavas((v) => !v)}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel={yavas ? "Normal hız" : "Yavaş oynat"}
            style={{
              paddingHorizontal: 7,
              paddingVertical: 3,
              borderRadius: radius.sm,
              borderWidth: 1,
              borderColor: yavas ? colors.primary : colors.border,
              backgroundColor: yavas ? colors.primarySoft : colors.surface,
            }}
          >
            <Text
              style={{
                color: yavas ? colors.primary : colors.textMuted,
                fontSize: 10.5,
                fontFamily: fontFamily.extrabold,
              }}
            >
              {yavas ? "0.5×" : "1×"}
            </Text>
          </Pressable>
          <Pressable
            onPress={() => setOynuyor((p) => !p)}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel={oynuyor ? "Duraklat" : "Oynat"}
          >
            <Ionicons name={oynuyor ? "pause-circle" : "play-circle"} size={24} color={colors.primary} />
          </Pressable>
          <Pressable onPress={basaSar} hitSlop={8} accessibilityRole="button" accessibilityLabel="Baştan oynat">
            <Ionicons name="refresh-circle" size={24} color={colors.primary} />
          </Pressable>
        </View>
      </View>
    </View>
  );
}
