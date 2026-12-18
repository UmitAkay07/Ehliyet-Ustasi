import React from "react";
import { Tabs } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Platform, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "@/theme";
import type { IconName } from "@/types";

export default function TabLayout() {
  const { colors, fontSize } = useTheme();
  const insets = useSafeAreaInsets();
  // iPhone'un ana ekran çubuğu alanı (34 dp) zaten yeterli boşluk; Android'in hareket çubuğuna 5 dp eklenir
  const altBosluk = insets.bottom > 0 ? insets.bottom + (Platform.OS === "ios" ? 0 : 5) : 10;

  const ikon = (aktif: IconName, pasif: IconName) => ({
    tabBarIcon: ({ focused, color }: { focused: boolean; color: string; size: number }) => (
      <View style={{ alignItems: "center", gap: 5 }}>
        <Ionicons name={focused ? aktif : pasif} size={21} color={color} />
        <View style={{ width: 14, height: 2, borderRadius: 1, backgroundColor: focused ? colors.primary : "transparent" }} />
      </View>
    ),
  });

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        // Geniş ekranda (tablet, yan çevrilmiş) ortalanan içeriğin iki yanı da koyu kalsın
        sceneStyle: { backgroundColor: colors.background },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          borderTopWidth: 1,
          height: 58 + altBosluk,
          paddingBottom: altBosluk,
          paddingTop: 8,
          elevation: 0,
        },
        tabBarLabelStyle: { fontSize: 11, fontFamily: "Nunito_700Bold", marginTop: 4 },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ title: "Ana Sayfa", tabBarAccessibilityLabel: "Ana Sayfa sekmesi", ...ikon("home", "home-outline") }}
      />
      <Tabs.Screen
        name="konular"
        options={{ title: "Konular", tabBarAccessibilityLabel: "Konular sekmesi", ...ikon("book", "book-outline") }}
      />
      <Tabs.Screen
        name="testler"
        options={{ title: "Testler", tabBarAccessibilityLabel: "Testler sekmesi", ...ikon("clipboard", "clipboard-outline") }}
      />
      <Tabs.Screen
        name="direksiyon"
        options={{ title: "Direksiyon", tabBarAccessibilityLabel: "Direksiyon sekmesi", ...ikon("car-sport", "car-sport-outline") }}
      />
      <Tabs.Screen
        name="profil"
        options={{ title: "Profil", tabBarAccessibilityLabel: "Profil sekmesi", ...ikon("person", "person-outline") }}
      />
    </Tabs>
  );
}
