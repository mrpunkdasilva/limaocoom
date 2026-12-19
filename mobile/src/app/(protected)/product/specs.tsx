import { useState } from "react";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui";
import { t } from "@/i18n";
import { useAppState } from "@/store/AppStateContext";
import { colors, radius, spacing, typography } from "@/theme/tokens";
import { formatCurrency } from "@/utils/format";

export default function ProductSpecsScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ id?: string }>();
  const { products, cartItems, cartCount, addToCart } = useAppState();
  const [addedId, setAddedId] = useState<string | null>(null);

  const product = products.find((p) => p.id === params.id) ?? products[0];

  if (!product) {
    return (
      <SafeAreaView style={styles.emptySafeArea} edges={["top", "bottom", "left", "right"]}>
        <Card>
          <CardHeader>
            <CardTitle>{t("product.notFound")}</CardTitle>
            <CardDescription>{t("product.notFoundDescription")}</CardDescription>
          </CardHeader>
          <CardContent>
            <Button title={t("product.backToHome")} onPress={() => router.replace("/(protected)/home")} />
          </CardContent>
        </Card>
      </SafeAreaView>
    );
  }

  const specs = Object.entries(product.specs);
  const inCartItem = cartItems.find((i) => i.id === product.id);
  const recommendedProducts = products
    .filter((p) => p.id !== product.id && p.categoryName === product.categoryName)
    .slice(0, 3);

  const handleQuickAdd = (item: (typeof products)[number]) => {
    addToCart(item, 1);
    setAddedId(item.id);
    setTimeout(() => setAddedId((prev) => (prev === item.id ? null : prev)), 1500);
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
          <Text style={styles.topTitle}>Ficha Técnica</Text>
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

        <View style={styles.titleBlock}>
          <Text style={styles.skuText}>SKU: {product.sku}</Text>
          <Text style={styles.productTitle}>{product.name}</Text>
        </View>

        {/* Specifications */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>{t("product.specifications")}</Text>
          <Card>
            <CardContent style={styles.specsList}>
              {specs.map(([key, value]) => (
                <View key={key} style={styles.specRow}>
                  <Text style={styles.specKey}>{key}</Text>
                  <Text style={styles.specValue}>{value}</Text>
                </View>
              ))}
            </CardContent>
          </Card>
        </View>

        {/* Recommended */}
        {recommendedProducts.length > 0 ? (
          <View style={styles.section}>
            <Text style={styles.sectionLabel}>{t("product.recommended")}</Text>
            <View style={styles.recommendedList}>
              {recommendedProducts.map((rec) => {
                const isRecAdded = addedId === rec.id;
                return (
                  <Card key={rec.id}>
                    <CardContent style={styles.recRow}>
                      <Image
                        source={rec.image}
                        style={styles.recImage}
                        resizeMode="cover"
                        accessibilityLabel={rec.name}
                      />
                      <View style={styles.recInfo}>
                        <Text style={styles.recName} numberOfLines={1}>
                          {rec.name}
                        </Text>
                        <Text style={styles.recPrice}>{formatCurrency(rec.price)}</Text>
                      </View>
                      <Button
                        title={isRecAdded ? t("common.added") : t("common.add")}
                        size="sm"
                        variant={isRecAdded ? "secondary" : "primary"}
                        onPress={() => handleQuickAdd(rec)}
                      />
                    </CardContent>
                  </Card>
                );
              })}
            </View>
          </View>
        ) : null}

        <View style={styles.ctaGroup}>
          <Button
            title={addedId === product.id ? t("common.added") : t("product.addToBudget")}
            size="lg"
            onPress={() => handleQuickAdd(product)}
          />
          {inCartItem ? (
            <Button
              title={`Ver (${inCartItem.quantity})`}
              size="lg"
              variant="outline"
              onPress={() => router.push("/(protected)/cart")}
            />
          ) : null}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  emptySafeArea: {
    flex: 1,
    justifyContent: "center",
    padding: spacing.lg,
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
  titleBlock: {
    gap: spacing.xs,
  },
  skuText: {
    ...typography.xs,
    fontWeight: "600",
    color: colors.mutedForeground,
  },
  productTitle: {
    ...typography.xl,
    fontWeight: "700",
    color: colors.foreground,
  },
  section: {
    gap: spacing.sm,
  },
  sectionLabel: {
    ...typography.xs,
    fontWeight: "700",
    textTransform: "uppercase",
    color: colors.mutedForeground,
  },
  specsList: {
    gap: spacing.sm,
  },
  specRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingBottom: spacing.xs,
  },
  specKey: {
    ...typography.xs,
    fontWeight: "600",
    color: colors.mutedForeground,
  },
  specValue: {
    ...typography.xs,
    color: colors.foreground,
    textAlign: "right",
    flex: 1,
  },
  recommendedList: {
    gap: spacing.sm,
  },
  recRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  recImage: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    backgroundColor: colors.accent,
  },
  recInfo: {
    flex: 1,
    gap: 2,
  },
  recName: {
    ...typography.sm,
    fontWeight: "600",
    color: colors.foreground,
  },
  recPrice: {
    ...typography.sm,
    fontWeight: "700",
    color: colors.primary,
  },
  ctaGroup: {
    gap: spacing.sm,
  },
});
