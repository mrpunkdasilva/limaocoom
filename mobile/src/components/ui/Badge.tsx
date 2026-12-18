import {
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from "react-native";
import { colors, radius, spacing, typography } from "@/theme/tokens";

export type BadgeVariant = "default" | "secondary" | "outline" | "destructive" | "success";

export interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}

const variantContainerStyles: Record<BadgeVariant, ViewStyle> = {
  default: { backgroundColor: colors.primary },
  secondary: { backgroundColor: colors.secondary },
  outline: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: colors.border,
  },
  destructive: { backgroundColor: colors.destructive },
  success: { backgroundColor: colors.accent },
};

const variantTextStyles: Record<BadgeVariant, TextStyle> = {
  default: { color: colors.primaryForeground },
  secondary: { color: colors.secondaryForeground },
  outline: { color: colors.foreground },
  destructive: { color: colors.destructiveForeground },
  success: { color: colors.accentForeground },
};

export function Badge({
  label,
  variant = "default",
  style,
  textStyle,
}: BadgeProps) {
  return (
    <View style={[styles.base, variantContainerStyles[variant], style]}>
      <Text style={[styles.text, variantTextStyles[variant], textStyle]}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    alignSelf: "flex-start",
    borderRadius: radius.full,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs,
  },
  text: {
    ...typography.xs,
    fontWeight: "600",
  },
});
