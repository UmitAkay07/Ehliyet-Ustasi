import React from "react";
import { Linking, Pressable, Text, View } from "react-native";
import { Card, Screen, ScreenHeader } from "@/components/ui";
import { useTheme } from "@/theme";
import { ISARET_KAYNAKLARI } from "@/data/isaretKaynaklari";

const COMMONS_KATEGORI = "https://commons.wikimedia.org/wiki/Category:SVG_road_signs_in_Turkey";
const LISANS_URL = "https://creativecommons.org/licenses/by-sa/4.0/deed.tr";

const YAZILIMLAR = [
  "React, React Native, Expo ve Expo Router (MIT)",
  "Reanimated, Gesture Handler, Screens, SVG, Calendars, View Shot (MIT)",
  "Zustand ve AsyncStorage (MIT)",
  "Ionicons (MIT)",
  "Nunito yazı tipi (SIL Open Font License 1.1)",
];

const BILGI_KAYNAKLARI = [
  "2918 sayılı Karayolları Trafik Kanunu ve 2026 değişiklikleri",
  "Karayolları Trafik Yönetmeliği",
  "Karayolları Genel Müdürlüğü trafik işaretleri",
  "Sağlık Bakanlığı ilk yardım eğitim kaynakları",
];

function ac(url: string) {
  Linking.openURL(url).catch(() => {});
}

function Baglanti({ yazi, url }: { yazi: string; url: string }) {
  const { colors, fontSize, fontFamily } = useTheme();
  return (
    <Pressable onPress={() => ac(url)} hitSlop={10} accessibilityRole="link">
      <Text style={{ color: colors.primary, fontSize: fontSize.sm, fontFamily: fontFamily.bold }}>{yazi}</Text>
    </Pressable>
  );
}

export default function KaynaklarScreen() {
  const { colors, fontSize, fontFamily, spacing } = useTheme();
  const baslik = { color: colors.text, fontSize: fontSize.md, fontFamily: fontFamily.extrabold };
  const govde = { fontFamily: fontFamily.regular, color: colors.textMuted, fontSize: fontSize.sm, lineHeight: 21 };

  return (
    <Screen>
      <ScreenHeader title="Kaynaklar ve Lisanslar" />

      <Card elevated>
        <View style={{ gap: spacing.sm }}>
          <Text style={baslik}>Levha görselleri</Text>
          <Text style={govde}>
            Levha çizimleri Wikimedia Commons kullanıcılarına aittir. Dosyalar SVG’den PNG’ye çevrildi ve yeniden
            boyutlandırıldı. CC BY-SA 4.0 lisanslı çizimlerden üretilen görseller de aynı lisansla sunulur.
          </Text>
          <Baglanti yazi="Wikimedia Commons sayfası" url={COMMONS_KATEGORI} />
          <Baglanti yazi="CC BY-SA 4.0 lisans metni" url={LISANS_URL} />
        </View>
      </Card>

      {ISARET_KAYNAKLARI.map((k) => (
        <View key={`${k.yazar}-${k.lisans}`} style={{ gap: 4 }}>
          <Text style={{ color: colors.text, fontSize: fontSize.sm, fontFamily: fontFamily.bold }}>
            {k.yazar} · {k.lisans} · {k.dosyalar.length} dosya
          </Text>
          <Text style={{ fontFamily: fontFamily.regular, color: colors.textMuted, fontSize: fontSize.xs, lineHeight: 18 }}>
            {k.dosyalar.map((d) => d.replace(/^(Turkey|TR) road sign /, "").replace(/\.svg$/, "")).join(", ")}
          </Text>
        </View>
      ))}

      <View style={{ gap: spacing.sm }}>
        <Text style={baslik}>Bilgi kaynakları</Text>
        {BILGI_KAYNAKLARI.map((s) => (
          <Text key={s} style={govde}>• {s}</Text>
        ))}
        <Text style={govde}>
          Sorular özgündür, gerçek sınavdan alınmamıştır. Uygulama hiçbir resmî kurumu temsil etmez.
        </Text>
      </View>

      <View style={{ gap: spacing.sm }}>
        <Text style={baslik}>Açık kaynak yazılımlar</Text>
        {YAZILIMLAR.map((s) => (
          <Text key={s} style={govde}>• {s}</Text>
        ))}
      </View>
    </Screen>
  );
}
