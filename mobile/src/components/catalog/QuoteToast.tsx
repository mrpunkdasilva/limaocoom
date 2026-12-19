import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, radius, spacing, typography } from "@/theme/tokens";

interface QuoteToastProps {
  visible: boolean;
  message: string;
  actionLabel?: string;
  onAction: () => void;
}

/**
 * Floating feedback toast aligned with Stitch `#quote-toast`.
 */
export function QuoteToast({
  visible,
  message,
  actionLabel = "Ver itens",
  onAction,
}: QuoteToastProps) {
  if (!visible) return null;

  return (
    <View style={styles.toast} accessibilityLiveRegion="polite">
      <View style={styles.left}>
        <Ionicons name="checkmark-circle" size={18} color={colors.accent} />
        <Text style={styles.message} numberOfLines={1}>
          {message}
        </Text>
      </View>
      <Pressable onPress={onAction} hitSlop={8}>
        <Text style={styles.action}>{actionLabel}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  toast: {
    position: "absolute",
    left: spacing.lg,
    right: spacing.lg,
    bottom: spacing.md,
    backgroundColor: colors.foreground,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.md,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    flex: 1,
  },
  message: {
    ...typography.xs,
    fontWeight: "600",
    color: colors.background,
    flex: 1,
  },
  action: {
    ...typography.xs,
    fontWeight: "700",
    color: colors.accent,
    textDecorationLine: "underline",
  },
});
