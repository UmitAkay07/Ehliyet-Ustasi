import React, { useMemo } from "react";
import { Text, View } from "react-native";
import { SvgXml } from "react-native-svg";
import { useTheme } from "@/theme";
import { KonuAnimasyonu, konuAnimasyonluMu } from "@/animations/KonuAnimasyonu";
import {
  GORSEL_GENISLIK,
  KONU_GORSEL_IDS,
  KONU_GORSEL_META,
  konuGorselSvg,
} from "@/animations/konuGorselMotoru";

export { KONU_GORSEL_IDS };

/**
 * Konu içi diyagram / infografik / animasyonlu görsel bileşeni.
 * Animasyonlu görseller otomatik olarak interaktif KonuAnimasyonu oynatıcısına yönlenir.
 */
export function KonuGorseli({ id }: { id: string }) {
  const { scheme, colors, fontSize, fontFamily, spacing, radius } = useTheme();
  const karanlik = scheme === "dark";

  const animasyonlu = konuAnimasyonluMu(id);
  const meta = KONU_GORSEL_META[id];
  const xml = useMemo(
    () => (meta && !animasyonlu ? konuGorselSvg(id, 0, karanlik) : ""),
    [id, karanlik, meta, animasyonlu],
  );

  if (animasyonlu) return <KonuAnimasyonu id={id} />;

  if (!meta) return null;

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
      <View style={{ paddingHorizontal: spacing.md, paddingTop: spacing.sm, paddingBottom: 6 }}>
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
      <View style={{ width: "100%", aspectRatio: GORSEL_GENISLIK / meta.yukseklik }}>
        <SvgXml xml={xml} width="100%" height="100%" />
      </View>
    </View>
  );
}
