import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui";
import { t } from "@/i18n";
import { useAppState } from "@/store/AppStateContext";
import { colors, radius, spacing, typography } from "@/theme/tokens";
import { formatCurrency } from "@/utils/format";

export default function ProductDetailScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ id?: string }>();
  const { products, cartItems, addToCart } = useAppState();
  const [added, setAdded] = useState(false);

  const product = products.find((p) => p.id === params.id);

  if (!product) {
    return (
      <SafeAreaView style={styles.emptySafeArea} edges={["top"]}>
        <Card>
          <CardHeader>
            <CardTitle>{t("product.notFound")}</CardTitle>
            <CardDescription>{t("product.notFoundDescription")}</CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              title={t("product.backToHome")}
              onPress={() => router.replace("/(protected)/home")}
            />
          </CardContent>
        </Card>
      </SafeAreaView>
    );
  }

  const inCartItem = cartItems.find((item) => item.id === product.id);
  const specs = Object.entries(product.specs);
  const recommendedProducts = products
    .filter((p) => p.id !== product.id && p.categoryName === product.categoryName)
    .slice(0, 3);

  const handleAdd = () => {
    addToCart(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Top Bar */}
        <View style={styles.topBar}>
          <Button title={t("common.back")} variant="ghost" size="sm" onPress={() => router.back()} />
          <Badge label={product.categoryName} variant="outline" />
        </View>

        {/* Product Monogram */}
        <View style={styles.heroBox}>
          <Text style={styles.heroText}>{product.name.charAt(0)}</Text>
        </View>

        {/* Title & SKU */}
        <View style={styles.titleBlock}>
          <Text style={styles.skuText}>SKU: {product.sku}</Text>
          <Text style={styles.productTitle}>{product.name}</Text>
        </View>

        {/* Price Box */}
        <Card>
          <CardContent style={styles.priceBox}>
            <Text style={styles.priceLabel}>{t("product.priceLabel")}</Text>
            <View style={styles.priceRow}>
              <Text style={styles.priceValue}>{formatCurrency(product.price)}</Text>
              <Badge label={t("product.pixDiscount")} variant="success" />
            </View>
            <Text style={styles.creditInfo}>{t("product.creditCardInfo")}</Text>
          </CardContent>
        </Card>

        {/* CTA Buttons */}
        <View style={styles.ctaGroup}>
          <Button
            title={added ? t("common.added") : t("product.addToBudget")}
            size="lg"
            variant={added ? "secondary" : "primary"}
            onPress={handleAdd}
          />
          {inCartItem ? (
            <Button
              title={t("product.viewBudget", { count: inCartItem.quantity })}
              size="lg"
              variant="outline"
              onPress={() => router.push("/(protected)/cart")}
            />
          ) : null}
        </View>

        {/* Technical Description */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>{t("product.technicalDescription")}</Text>
          <Card>
            <CardContent>
              <Text style={styles.descriptionText}>{product.description}</Text>
            </CardContent>
          </Card>
        </View>

        {/* Specifications */}
        {specs.length > 0 ? (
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
        ) : null}

        {/* Recommended */}
        {recommendedProducts.length > 0 ? (
          <View style={styles.section}>
            <Text style={styles.sectionLabel}>{t("product.recommended")}</Text>
            <View style={styles.recommendedList}>
              {recommendedProducts.map((rec) => (
                <Pressable
                  key={rec.id}
                  onPress={() =>
                    router.push({
                      pathname: "/(protected)/product/[id]",
                      params: { id: rec.id },
                    })
                  }
                >
                  <Card>
                    <CardContent style={styles.recRow}>
                      <View style={styles.recAvatar}>
                        <Text style={styles.recAvatarText}>{rec.name.charAt(0)}</Text>
                      </View>
                      <View style={styles.recInfo}>
                        <Text style={styles.recName} numberOfLines={1}>
                          {rec.name}
                        </Text>
                        <Text style={styles.recPrice}>{formatCurrency(rec.price)}</Text>
                      </View>
                    </CardContent>
                  </Card>
                </Pressable>
              ))}
            </View>
          </View>
        ) : null}

        <Text style={styles.guaranteeText}>{t("product.guarantee")}</Text>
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
    paddingBottom: spacing["2xl"],
  },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  heroBox: {
    height: 180,
    borderRadius: radius["2xl"],
    backgroundColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
  },
  heroText: {
    fontSize: 56,
    fontWeight: "800",
    color: colors.primary,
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
  priceBox: {
    gap: spacing.xs,
  },
  priceLabel: {
    ...typography.xs,
    color: colors.mutedForeground,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  priceValue: {
    ...typography["2xl"],
    fontWeight: "800",
    color: colors.primary,
  },
  creditInfo: {
    ...typography.xs,
    color: colors.mutedForeground,
  },
  ctaGroup: {
    gap: spacing.sm,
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
  descriptionText: {
    ...typography.sm,
    color: colors.foreground,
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
  recAvatar: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
  },
  recAvatarText: {
    ...typography.base,
    fontWeight: "700",
    color: colors.primary,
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
  guaranteeText: {
    ...typography.xs,
    color: colors.mutedForeground,
    textAlign: "center",
    marginTop: spacing.sm,
  },
});
