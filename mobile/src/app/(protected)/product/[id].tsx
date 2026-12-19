import { useState } from "react";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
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
  const { products, cartItems, cartCount, addToCart } = useAppState();
  const [added, setAdded] = useState(false);

  const product = products.find((p) => p.id === params.id);

  if (!product) {
    return (
      <SafeAreaView style={styles.emptySafeArea} edges={["top", "bottom", "left", "right"]}>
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
  const pixPrice = product.price * 0.95;
  const installmentPrice = product.price / 6;

  const handleAdd = () => {
    addToCart(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom", "left", "right"]}>
      {/* Sticky Top Bar */}
      <View style={styles.topBar}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t("common.back")}
          style={styles.backPillBtn}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={20} color={colors.foreground} />
          <Text style={styles.backPillText}>{t("common.back")}</Text>
        </Pressable>
        <Text style={styles.topCategoryTitle} numberOfLines={1}>
          {product.categoryName}
        </Text>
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

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

        {/* Product Image */}
        <View style={styles.heroBox}>
          <Image
            source={product.image}
            style={styles.heroImage}
            resizeMode="contain"
            accessibilityLabel={product.name}
          />
        </View>

        {/* Stock Badge, SKU & Title */}
        <View style={styles.titleBlock}>
          <View style={styles.badgeRow}>
            <Badge label="Pronta entrega B2B" variant="success" />
          </View>
          <Text style={styles.skuText}>SKU: {product.sku}</Text>
          <Text style={styles.productTitle}>{product.name}</Text>
        </View>

        {/* Price Box */}
        <Card>
          <CardContent style={styles.priceBox}>
            <Text style={styles.priceLabel}>{t("product.priceLabel")}</Text>
            <View style={styles.priceRow}>
              <Text style={styles.priceValue}>{formatCurrency(pixPrice)}</Text>
              <Badge label={t("product.pixDiscount")} variant="success" />
            </View>
            <Text style={styles.creditInfo}>
              ou {formatCurrency(product.price)} em até 6x de {formatCurrency(installmentPrice)} sem juros
            </Text>
          </CardContent>
        </Card>

        {/* Technical Description */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>{t("product.technicalDescription")}</Text>
          <Card>
            <CardContent>
              <Text style={styles.descriptionText}>{product.description}</Text>
            </CardContent>
          </Card>
        </View>

        {/* Action Links: Specs & Compare */}
        <View style={styles.navCardsGroup}>
          <Pressable
            onPress={() =>
              router.push({
                pathname: "/(protected)/product/specs",
                params: { id: product.id },
              })
            }
          >
            <Card>
              <CardContent style={styles.navCardRow}>
                <View style={styles.navCardIcon}>
                  <Ionicons name="document-text-outline" size={20} color={colors.primary} />
                </View>
                <View style={styles.navCardText}>
                  <Text style={styles.navCardTitle}>Ficha técnica e compatíveis</Text>
                  <Text style={styles.navCardSubtitle}>
                    Homologação Anatel, medidas e conectores
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={colors.mutedForeground} />
              </CardContent>
            </Card>
          </Pressable>

          <Pressable
            onPress={() =>
              router.push({
                pathname: "/(protected)/compare",
                params: { id: product.id },
              })
            }
          >
            <Card>
              <CardContent style={styles.navCardRow}>
                <View style={styles.navCardIcon}>
                  <Ionicons name="git-compare-outline" size={20} color={colors.primary} />
                </View>
                <View style={styles.navCardText}>
                  <Text style={styles.navCardTitle}>Comparar com similar</Text>
                  <Text style={styles.navCardSubtitle}>
                    Veja preço no PIX e especificações lado a lado
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={colors.mutedForeground} />
              </CardContent>
            </Card>
          </Pressable>
        </View>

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
              title={`Ver (${inCartItem.quantity})`}
              size="lg"
              variant="outline"
              onPress={() => router.push("/(protected)/cart")}
            />
          ) : null}
        </View>

        <View style={styles.guaranteeRow}>
          <Ionicons name="shield-checkmark-outline" size={16} color={colors.primary} />
          <Text style={styles.guaranteeText}>{t("product.guarantee")}</Text>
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
    height: 64,
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.background,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: spacing.md,
  },
  backPillBtn: {
    height: 42,
    paddingHorizontal: spacing.md,
    borderRadius: radius.full,
    backgroundColor: colors.secondary,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
  },
  backPillText: {
    ...typography.sm,
    fontWeight: "600",
    color: colors.foreground,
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
  topCategoryTitle: {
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
  heroBox: {
    height: 200,
    borderRadius: radius["2xl"],
    backgroundColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  heroImage: {
    width: "100%",
    height: "100%",
  },
  titleBlock: {
    gap: spacing.xs,
  },
  badgeRow: {
    flexDirection: "row",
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
  navCardsGroup: {
    gap: spacing.sm,
  },
  navCardRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  navCardIcon: {
    width: 40,
    height: 40,
    borderRadius: radius.lg,
    backgroundColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
  },
  navCardText: {
    flex: 1,
    gap: 2,
  },
  navCardTitle: {
    ...typography.sm,
    fontWeight: "700",
    color: colors.foreground,
  },
  navCardSubtitle: {
    ...typography.xs,
    color: colors.mutedForeground,
  },
  ctaGroup: {
    gap: spacing.sm,
  },
  guaranteeRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.xs,
    marginTop: spacing.xs,
  },
  guaranteeText: {
    ...typography.xs,
    color: colors.mutedForeground,
    flex: 1,
  },
});
