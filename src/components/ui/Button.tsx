import React from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleProp,
  Text,
  View,
  ViewStyle,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useTheme } from "@/theme";
import { okunurYazi } from "@/utils/kontrast";
import type { IconName } from "@/types";

type Variant = "primary" | "secondary" | "ghost" | "danger" | "success";
type Size = "sm" | "md" | "lg";

interface ButtonProps {
  label: string;
  onPress?: () => void;
  variant?: Variant;
  size?: Size;
  icon?: IconName;
  iconRight?: IconName;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
  accessibilityHint?: string;
}

export function Button({
  label,
  onPress,
  variant = "primary",
  size = "md",
  icon,
  iconRight,
  disabled,
  loading,
  fullWidth = true,
  style,
  accessibilityLabel,
  accessibilityHint,
}: ButtonProps) {
  const { colors, radius, fontFamily, fontSize, fontWeight, spacing } = useTheme();

  const heights: Record<Size, number> = { sm: 40, md: 50, lg: 58 };
  const fonts: Record<Size, number> = {
    sm: fontSize.sm,
    md: fontSize.md,
    lg: fontSize.lg,
  };

  const bg: Record<Variant, string> = {
    primary: colors.primary,
    secondary: "transparent",
    ghost: "transparent",
    danger: colors.danger,
    success: colors.success,
  };
  const fg: Record<Variant, string> = {
    primary: colors.onPrimary,
    secondary: colors.text,
    ghost: colors.primary,
    danger: "#FFFFFF",
    success: okunurYazi(colors.success),
  };

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel || label}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: disabled || loading }}
      style={({ pressed }) => [
        {
          minHeight: heights[size],
          paddingVertical: size === "sm" ? 6 : 10,
          borderRadius: radius.pill,
          backgroundColor: bg[variant],
          borderWidth: variant === "secondary" ? 1.5 : 0,
          borderColor: colors.border,
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "row",
          paddingHorizontal: spacing.lg,
          opacity: disabled ? 0.5 : pressed ? 0.85 : 1,
          alignSelf: fullWidth ? "stretch" : "flex-start",
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={fg[variant]} />
      ) : (
        <View style={{ flexDirection: "row", alignItems: "center", gap: 8, maxWidth: "100%" }}>
          {icon && <Ionicons name={icon} size={fonts[size] + 3} color={fg[variant]} />}
          <Text
            style={{
              color: fg[variant],
              fontSize: fonts[size],
              fontFamily: fontFamily.semibold,
              flexShrink: 1,
              textAlign: "center",
            }}
          >
            {label}
          </Text>
          {iconRight && (
            <Ionicons name={iconRight} size={fonts[size] + 3} color={fg[variant]} />
          )}
        </View>
      )}
    </Pressable>
  );
}
