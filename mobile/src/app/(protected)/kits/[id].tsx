import { useState } from "react";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Badge, Button, Card, CardContent } from "@/components/ui";
import { PROJECT_KITS } from "@/data/mockKits";
import { t } from "@/i18n";
import { useAppState } from "@/store/AppStateContext";
import { colors, radius, spacing, typography } from "@/theme/tokens";
import { formatCurrency } from "@/utils/format";

export default function KitDetailScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ id?: string }>();
  const { products, cartCount, addToCart } = useAppState();
  const [added, setAdded] = useState(false);

  const kit = PROJECT_KITS.find((k) => k.id === params.id) ?? PROJECT_KITS[0];

  const rawTotal = kit.items.reduce((acc, item) => {
    const prod = products.find((p) => p.id === item.productId);
    return acc + (prod ? prod.price * item.quantity : 0);
  }, 0);
  const discountAmount = (rawTotal * kit.discountPercentage) / 100;
  const finalPixTotal = rawTotal - discountAmount;
  const totalItems = kit.items.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddKit = () => {
    kit.items.forEach((kitItem) => {
      const prod = products.find((p) => p.id === kitItem.productId);
      if (prod) {
        addToCart(prod, kitItem.quantity);
      }
    });
    setAdded(true);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom", "left", "right"]}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Top Bar */}
        <View style={styles.topBar}>
          <Pressable
            accessibilityRole="button"
            style={styles.iconCircleBtn}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={20} color={colors.foreground} />
          </Pressable>
          <Text style={styles.topTitle}>Detalhe do Kit</Text>
          <Pressable
            accessibilityRole="button"
            style={styles.iconCircleBtn}
            onPress={() => router.push("/(protected)/cart")}
          >
            <Ionicons name="cart-outline" size={20} color={colors.foreground} />
            {cartCount > 0 ? (
              <View style={styles.cartBadge}>
                <Text style={styles.cartBadgeText}>{cartCount}</Text>
              </View>
            ) : null}
          </Pressable>
        </View>

        <View style={styles.headerBlock}>
          <View style={styles.badgeRow}>
            <Badge label={kit.badge} variant="success" />
          </View>
          <Text style={styles.title}>{kit.title}</Text>
          <Text style={styles.subtitle}>{kit.subtitle}</Text>
        </View>

        {/* Items in Combo */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionLabel}>{t("kits.itemsInCombo")}</Text>
            <Text style={styles.itemCountText}>{totalItems} itens</Text>
          </View>

          <View style={styles.itemsList}>
            {kit.items.map((item, idx) => {
              const prod = products.find((p) => p.id === item.productId);
              if (!prod) return null;
              return (
                <Pressable
                  key={`${kit.id}-${idx}`}
                  onPress={() =>
                    router.push({
                      pathname: "/(protected)/product/[id]",
                      params: { id: prod.id },
                    })
                  }
                >
                  <Card>
                    <CardContent style={styles.itemRow}>
                      <Image source={prod.image} style={styles.itemImage} resizeMode="cover" />
                      <View style={styles.qtyBadge}>
                        <Text style={styles.qtyText}>{item.quantity}x</Text>
                      </View>
                      <View style={styles.itemInfo}>
                        <Text style={styles.itemName} numberOfLines={2}>
                          {prod.name}
                        </Text>
                        <Text style={styles.itemSku}>SKU: {prod.sku}</Text>
                        <Text style={styles.itemPrice}>
                          {formatCurrency(prod.price * item.quantity)}
                        </Text>
                      </View>
                      <Ionicons name="chevron-forward" size={18} color={colors.mutedForeground} />
                    </CardContent>
                  </Card>
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* Pricing Breakdown */}
        <Card>
          <CardContent style={styles.summaryContent}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Soma avulsa</Text>
              <Text style={styles.summaryValue}>{formatCurrency(rawTotal)}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.discountLabel}>
                Desconto do Kit ({kit.discountPercentage}%)
              </Text>
              <Text style={styles.discountValue}>-{formatCurrency(discountAmount)}</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.summaryRow}>
              <Text style={styles.finalLabel}>Total no PIX</Text>
              <Text style={styles.finalValue}>{formatCurrency(finalPixTotal)}</Text>
            </View>
          </CardContent>
        </Card>

        {added ? (
          <View style={styles.addedBanner}>
            <View style={styles.addedBannerLeft}>
              <Ionicons name="checkmark-circle" size={18} color={colors.primaryForeground} />
              <Text style={styles.addedBannerText}>Kit adicionado ao orçamento</Text>
            </View>
            <Pressable onPress={() => router.push("/(protected)/cart")}>
              <Text style={styles.addedBannerAction}>Ver itens ({cartCount})</Text>
            </Pressable>
          </View>
        ) : null}

        <Button
          title={added ? t("kits.kitAdded") : t("kits.addCompleteKit")}
          size="lg"
          variant={added ? "secondary" : "primary"}
          onPress={handleAddKit}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    padding: spacing.lg,
    gap: spacing.lg,
    paddingBottom: spacing.xl,
  },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: spacing.md,
  },
  iconCircleBtn: {
    width: 42,
    height: 42,
    borderRadius: radius.full,
    backgroundColor: colors.secondary,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  topTitle: {
    ...typography.base,
    fontWeight: "700",
    color: colors.foreground,
    flex: 1,
    textAlign: "center",
  },
  cartBadge: {
    position: "absolute",
    top: -2,
    right: -2,
    minWidth: 18,
    height: 18,
    borderRadius: radius.full,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 4,
  },
  cartBadgeText: {
    fontSize: 10,
    fontWeight: "700",
    color: colors.primaryForeground,
  },
  headerBlock: {
    gap: spacing.xs,
  },
  badgeRow: {
    flexDirection: "row",
  },
  title: {
    ...typography.xl,
    fontWeight: "700",
    color: colors.foreground,
  },
  subtitle: {
    ...typography.sm,
    color: colors.mutedForeground,
  },
  section: {
    gap: spacing.sm,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  sectionLabel: {
    ...typography.xs,
    fontWeight: "700",
    textTransform: "uppercase",
    color: colors.mutedForeground,
  },
  itemCountText: {
    ...typography.xs,
    fontWeight: "600",
    color: colors.mutedForeground,
  },
  itemsList: {
    gap: spacing.sm,
  },
  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  itemImage: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    backgroundColor: colors.accent,
  },
  qtyBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.md,
    backgroundColor: colors.accent,
  },
  qtyText: {
    ...typography.xs,
    fontWeight: "700",
    color: colors.primary,
  },
  itemInfo: {
    flex: 1,
    gap: 2,
  },
  itemName: {
    ...typography.sm,
    fontWeight: "600",
    color: colors.foreground,
  },
  itemSku: {
    ...typography.xs,
    color: colors.mutedForeground,
  },
  itemPrice: {
    ...typography.sm,
    fontWeight: "700",
    color: colors.primary,
  },
  summaryContent: {
    gap: spacing.sm,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  summaryLabel: {
    ...typography.sm,
    color: colors.mutedForeground,
  },
  summaryValue: {
    ...typography.sm,
    fontWeight: "600",
    color: colors.foreground,
  },
  discountLabel: {
    ...typography.sm,
    fontWeight: "600",
    color: colors.primary,
  },
  discountValue: {
    ...typography.sm,
    fontWeight: "700",
    color: colors.primary,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
  },
  finalLabel: {
    ...typography.base,
    fontWeight: "700",
    color: colors.foreground,
  },
  finalValue: {
    ...typography.xl,
    fontWeight: "800",
    color: colors.primary,
  },
  addedBanner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: colors.foreground,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
  },
  addedBannerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
  },
  addedBannerText: {
    ...typography.xs,
    fontWeight: "600",
    color: colors.primaryForeground,
  },
  addedBannerAction: {
    ...typography.xs,
    fontWeight: "700",
    color: colors.primary,
  },
});
