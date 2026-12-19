import { Image, StyleSheet, Text, View } from "react-native";
import { colors, radius, spacing, typography } from "@/theme/tokens";

/**
 * Sticky mobile header aligned with Stitch `header-mobile` shell.
 */
export function MobileHeader() {
  return (
    <View style={styles.header}>
      <Image
        source={require("../../../assets/limaocoom.png")}
        style={styles.logo}
        resizeMode="contain"
        accessibilityLabel="Limão.Coom"
      />
      <View style={styles.badge}>
        <Text style={styles.badgeText}>Parceiro B2B</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 64,
    paddingHorizontal: spacing.xl,
    backgroundColor: colors.background,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  logo: {
    width: 120,
    height: 36,
  },
  badge: {
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
    backgroundColor: colors.accent,
  },
  badgeText: {
    ...typography.xs,
    fontWeight: "600",
    color: colors.primary,
  },
});
