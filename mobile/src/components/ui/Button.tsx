import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  type PressableProps,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from "react-native";
import { colors, radius, spacing, typography } from "@/theme/tokens";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "destructive"
  | "whatsapp";

export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends Omit<PressableProps, "style"> {
  title: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}

const variantContainerStyles: Record<ButtonVariant, ViewStyle> = {
  primary: { backgroundColor: colors.primary },
  secondary: { backgroundColor: colors.secondary },
  outline: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: colors.border,
  },
  ghost: { backgroundColor: "transparent" },
  destructive: { backgroundColor: colors.destructive },
  whatsapp: { backgroundColor: colors.whatsapp },
};

const variantTextStyles: Record<ButtonVariant, TextStyle> = {
  primary: { color: colors.primaryForeground },
  secondary: { color: colors.secondaryForeground },
  outline: { color: colors.foreground },
  ghost: { color: colors.foreground },
  destructive: { color: colors.destructiveForeground },
  whatsapp: { color: colors.whatsappForeground },
};

const sizeContainerStyles: Record<ButtonSize, ViewStyle> = {
  sm: { paddingVertical: spacing.xs + 2, paddingHorizontal: spacing.md },
  md: { paddingVertical: spacing.md - 2, paddingHorizontal: spacing.lg },
  lg: { paddingVertical: spacing.md + 2, paddingHorizontal: spacing.xl },
};

const sizeTextStyles: Record<ButtonSize, TextStyle> = {
  sm: typography.xs,
  md: typography.sm,
  lg: typography.base,
};

/**
 * Primary touch-friendly button component with Limao.Coom variants.
 */
export function Button({
  title,
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  style,
  textStyle,
  ...rest
}: ButtonProps) {
  const isDisabled = Boolean(disabled || loading);
  const labelStyle = variantTextStyles[variant];

  return (
    <Pressable
      accessibilityRole="button"
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.base,
        variantContainerStyles[variant],
        sizeContainerStyles[size],
        pressed && !isDisabled && styles.pressed,
        isDisabled && styles.disabled,
        style,
      ]}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={typeof labelStyle.color === "string" ? labelStyle.color : colors.primaryForeground}
        />
      ) : (
        <Text
          style={[
            styles.text,
            sizeTextStyles[size],
            labelStyle,
            textStyle,
          ]}
        >
          {title}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.lg,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  },
  text: {
    fontWeight: "600",
  },
  pressed: {
    opacity: 0.85,
  },
  disabled: {
    opacity: 0.5,
  },
});
