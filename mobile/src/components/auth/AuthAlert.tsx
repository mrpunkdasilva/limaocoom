import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, radius, spacing, typography } from "@/theme/tokens";

interface AuthAlertProps {
  variant: "error" | "success" | "info";
  title?: string;
  message: string;
  iconName?: keyof typeof Ionicons.glyphMap;
}

/**
 * Inline status or error banner aligned with Stitch onboarding screens.
 */
export function AuthAlert({ variant, title, message, iconName }: AuthAlertProps) {
  const isError = variant === "error";
  const resolvedIcon: keyof typeof Ionicons.glyphMap =
    iconName ?? (isError ? "alert-circle-outline" : "checkmark-circle-outline");

  return (
    <View
      accessibilityRole="alert"
      style={[styles.container, isError ? styles.errorContainer : styles.successContainer]}
    >
      <Ionicons
        name={resolvedIcon}
        size={20}
        color={isError ? colors.destructive : colors.primary}
        style={styles.icon}
      />
      <View style={styles.textWrap}>
        {title ? (
          <Text style={[styles.title, isError ? styles.errorText : styles.successText]}>
            {title}
          </Text>
        ) : null}
        <Text style={[styles.message, isError ? styles.errorText : styles.successText]}>
          {message}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing.sm,
    padding: spacing.md,
    borderRadius: radius.lg,
    borderWidth: 1,
  },
  errorContainer: {
    backgroundColor: "#fef2f2",
    borderColor: "rgba(239, 68, 68, 0.3)",
  },
  successContainer: {
    backgroundColor: colors.accent,
    borderColor: "rgba(0, 191, 99, 0.25)",
  },
  icon: {
    marginTop: 2,
  },
  textWrap: {
    flex: 1,
    gap: 2,
  },
  title: {
    ...typography.sm,
    fontWeight: "700",
  },
  message: {
    ...typography.sm,
  },
  errorText: {
    color: "#991b1b",
  },
  successText: {
    color: "#14532d",
  },
});
