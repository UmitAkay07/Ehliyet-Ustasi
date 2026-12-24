import React, { useEffect } from "react";
import { ScrollView, StyleProp, View, ViewStyle } from "react-native";
import { SafeAreaView, Edge, useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme, ICERIK_MAX_GENISLIK } from "@/theme";
import { useKaydirIpucu } from "./KaydirIpucu";

interface ScreenProps {
  children: React.ReactNode;
  scroll?: boolean;
  padded?: boolean;
  edges?: Edge[];
  contentStyle?: StyleProp<ViewStyle>;
  footer?: React.ReactNode;
  /** Altta görünmeyen içerik varsa "aşağı kaydır" ipucu göster (uzun soru ekranları için) */
  kaydirmaIpucu?: boolean;
  /** Değişince sayfa başa döner (yeni soru uzun bir sorunun ortasından başlamasın); yalnızca kaydirmaIpucu ile */
  basaSarAnahtari?: string | number;
  /** Sayfanın sonuna inilince (ya da sayfa zaten sığıyorsa) çağrılır; birden çok kez çağrılabilir */
  onSonaGelindi?: () => void;
  /** Ortalanan içeriğin en fazla genişliği */
  maxGenislik?: number;
  /** Kısa içerik de ekran boyunu doldursun (tablette dikey ortalama için) */
  ekraniDoldur?: boolean;
}

export function Screen({
  children,
  scroll = true,
  padded = true,
  edges = ["top"],
  contentStyle,
  footer,
  kaydirmaIpucu = false,
  basaSarAnahtari,
  onSonaGelindi,
  maxGenislik = ICERIK_MAX_GENISLIK,
  ekraniDoldur = false,
}: ScreenProps) {
  const { colors, spacing } = useTheme();
  const insets = useSafeAreaInsets();
  const ipucuKancasi = useKaydirIpucu(onSonaGelindi, footer || edges.includes("bottom") ? 0 : insets.bottom);

  useEffect(() => {
    if (basaSarAnahtari !== undefined) ipucuKancasi.ref.current?.scrollTo({ y: 0, animated: false });
  }, [basaSarAnahtari]);

  const inner = (
    <View
      style={[
        {
          padding: padded ? spacing.lg : 0,
          gap: spacing.lg,
          flexGrow: 1,
        },
        contentStyle,
      ]}
    >
      {children}
    </View>
  );

  return (
    <SafeAreaView
      edges={edges}
      style={{ flex: 1, width: "100%", maxWidth: maxGenislik, alignSelf: "center", backgroundColor: colors.background }}
    >
      {scroll ? (
        <View style={{ flex: 1 }}>
          <ScrollView
            ref={kaydirmaIpucu ? ipucuKancasi.ref : undefined}
            {...(kaydirmaIpucu || onSonaGelindi ? ipucuKancasi.scrollProps : {})}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: spacing.xxxl, flexGrow: ekraniDoldur ? 1 : undefined }}
            keyboardShouldPersistTaps="handled"
          >
            {inner}
          </ScrollView>
          {kaydirmaIpucu ? ipucuKancasi.ipucu : null}
        </View>
      ) : (
        <View style={{ flex: 1 }}>{inner}</View>
      )}
      {footer && (
        <View style={{ paddingBottom: insets.bottom > 0 ? insets.bottom + 5 : 0 }}>
          {footer}
        </View>
      )}
    </SafeAreaView>
  );
}
