import React, { useMemo } from "react";
import { View } from "react-native";
import { SvgXml } from "react-native-svg";
import { manevraSimgeSvg } from "@/animations/manevraSimgeleri";

/** Direksiyon dersinin küçük sahnesi (liste satırları için) */
export function ManevraIcon({ type, size = 52, color }: { type: string; size?: number; color: string }) {
  const xml = useMemo(() => manevraSimgeSvg(type, color), [type, color]);
  if (!xml) return null;
  return (
    <View style={{ width: size, height: size, borderRadius: size * 0.26, overflow: "hidden" }}>
      <SvgXml xml={xml} width={size} height={size} />
    </View>
  );
}
