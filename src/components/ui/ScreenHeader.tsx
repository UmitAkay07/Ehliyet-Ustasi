import React from "react";
import { Pressable, Text, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useTheme } from "@/theme";
import { useGeriDon } from "@/services/geriDon";

interface ScreenHeaderProps {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  right?: React.ReactNode;
  showBack?: boolean;
}

export function ScreenHeader({
  title,
  subtitle,
  onBack,
  right,
  showBack = true,
}: ScreenHeaderProps) {
  const { colors, fontSize, fontWeight, fontFamily, radius, spacing } = useTheme();
  const geriDon = useGeriDon();
  const handleBack = onBack ?? geriDon;

  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.md,
        marginBottom: spacing.xs,
      }}
    >
      {showBack && (
        <Pressable
          onPress={handleBack}
          hitSlop={12}
          accessibilityRole="button"
          accessibilityLabel="Geri"
          style={({ pressed }) => ({
            width: 32,
            height: 32,
            alignItems: "center",
            justifyContent: "center",
            marginLeft: -6,
            opacity: pressed ? 0.5 : 1,
          })}
        >
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </Pressable>
      )}
      <View style={{ flex: 1 }}>
        <Text
          numberOfLines={1}
          style={{ color: colors.text, fontSize: fontSize.xl, fontFamily: fontFamily.extrabold }}
        >
          {title}
        </Text>
        {subtitle && (
          <Text numberOfLines={1} style={{ fontFamily: fontFamily.regular, color: colors.textMuted, fontSize: fontSize.sm }}>
            {subtitle}
          </Text>
        )}
      </View>
      {right}
    </View>
  );
}
