import { useState } from "react";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
} from "@/components/ui";
import { t } from "@/i18n";
import { useAppState } from "@/store/AppStateContext";
import { colors, radius, spacing, typography } from "@/theme/tokens";
import { formatCurrency } from "@/utils/format";
import { openWhatsApp } from "@/utils/whatsapp";

export default function CartScreen() {
  const router = useRouter();
  const {
    cartItems,
    cartTotal,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    addQuote,
    profile,
  } = useAppState();

  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<{
    code: string;
    discountPercent: number;
  } | null>(null);
  const [couponError, setCouponError] = useState<string | undefined>();

  const couponDiscountAmount = appliedCoupon
    ? (cartTotal * appliedCoupon.discountPercent) / 100
    : 0;
  const subtotalWithDiscount = Math.max(0, cartTotal - couponDiscountAmount);

  const handleApplyCoupon = () => {
    setCouponError(undefined);
    const code = couponInput.trim().toUpperCase();
    if (code === "PRIMEIRAOBRA") {
      setAppliedCoupon({ code: "PRIMEIRAOBRA", discountPercent: 5 });
      setCouponInput("");
    } else if (code === "INSTALADORVIP") {
      setAppliedCoupon({ code: "INSTALADORVIP", discountPercent: 10 });
      setCouponInput("");
    } else {
      setCouponError(t("common.invalidCoupon"));
    }
  };

  const handleSendWhatsApp = () => {
    addQuote({
      title: `Cotação Limão - ${new Date().toLocaleDateString("pt-BR")}`,
      total: subtotalWithDiscount,
      status: "sent",
      itemsCount: cartItems.length,
      items: cartItems.map((i) => ({
        name: i.name,
        quantity: i.quantity,
        price: i.price,
      })),
    });

    let message =
      "Olá, sou instalador e gostaria de fechar o seguinte orçamento do APP Limão.Coom:\n\n";
    if (profile.name) {
      message += `*Instalador: ${profile.name}${profile.company ? ` - ${profile.company}` : ""}*\n\n`;
    }
    cartItems.forEach((item) => {
      message += `- ${item.quantity}x ${item.name} (${formatCurrency(item.price)})\n`;
    });
    if (appliedCoupon) {
      message += `\n*Cupom Aplicado: ${appliedCoupon.code} (${appliedCoupon.discountPercent}% OFF)*`;
    }
    message += `\n*Total Final Limão: ${formatCurrency(subtotalWithDiscount)}*`;
    message += "\n\nGostaria de negociar condições de pagamento no Pix e verificar estoque.";

    void openWhatsApp(message);
  };

  if (cartItems.length === 0) {
    return (
      <SafeAreaView style={styles.emptySafeArea} edges={["top", "left", "right"]}>
        <Card style={styles.emptyCard}>
          <CardHeader style={styles.emptyHeader}>
            <View style={styles.emptyIconCircle}>
              <Ionicons name="cart-outline" size={36} color={colors.mutedForeground} />
            </View>
            <CardTitle>{t("cart.emptyTitle")}</CardTitle>
            <CardDescription>{t("cart.emptyDescription")}</CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              title={t("cart.goToCatalog")}
              onPress={() => router.push("/(protected)/search")}
            />
          </CardContent>
        </Card>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>{t("cart.title")}</Text>
          <Text style={styles.subtitle}>{t("cart.subtitle")}</Text>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionLabel}>
            {t("cart.selectedItems", { count: cartItems.length })}
          </Text>
          <Button
            title={t("cart.clearBudget")}
            variant="ghost"
            size="sm"
            onPress={clearCart}
          />
        </View>

        <View style={styles.itemsList}>
          {cartItems.map((item) => (
            <Card key={item.id}>
              <CardContent style={styles.itemContent}>
                <Pressable
                  accessibilityRole="button"
                  style={styles.itemTopRow}
                  onPress={() =>
                    router.push({
                      pathname: "/(protected)/product/[id]",
                      params: { id: item.id },
                    })
                  }
                >
                  <Image
                    source={item.image}
                    style={styles.itemImage}
                    resizeMode="cover"
                    accessibilityLabel={item.name}
                  />
                  <View style={styles.itemInfo}>
                    <Text style={styles.itemName} numberOfLines={2}>
                      {item.name}
                    </Text>
                    <Text style={styles.itemUnitPrice}>
                      {formatCurrency(item.price)}
                      {t("cart.perUnit")}
                    </Text>
                    <Text style={styles.itemDetailsHint}>{t("common.details")}</Text>
                  </View>
                  <Ionicons name="chevron-forward" size={18} color={colors.mutedForeground} />
                </Pressable>

                <View style={styles.itemBottomRow}>
                  <View style={styles.qtyControls}>
                    <Pressable
                      accessibilityRole="button"
                      style={styles.qtyButton}
                      onPress={() => updateCartQuantity(item.id, item.quantity - 1)}
                    >
                      <Ionicons name="remove" size={16} color={colors.foreground} />
                    </Pressable>
                    <Text style={styles.qtyValue}>{item.quantity}</Text>
                    <Pressable
                      accessibilityRole="button"
                      style={styles.qtyButton}
                      onPress={() => updateCartQuantity(item.id, item.quantity + 1)}
                    >
                      <Ionicons name="add" size={16} color={colors.foreground} />
                    </Pressable>
                  </View>
                  <View style={styles.itemRight}>
                    <Text style={styles.itemSubtotal}>
                      {formatCurrency(item.price * item.quantity)}
                    </Text>
                    <Pressable
                      accessibilityRole="button"
                      style={styles.removeBtn}
                      onPress={() => removeFromCart(item.id)}
                    >
                      <Ionicons name="trash-outline" size={16} color={colors.destructive} />
                      <Text style={styles.removeBtnText}>{t("common.remove")}</Text>
                    </Pressable>
                  </View>
                </View>
              </CardContent>
            </Card>
          ))}
        </View>

        {/* Coupon Section */}
        <Card>
          <CardHeader>
            <View style={styles.couponTitleRow}>
              <Ionicons name="pricetag-outline" size={18} color={colors.primary} />
              <CardTitle>{t("cart.couponTitle")}</CardTitle>
            </View>
            <CardDescription>
              {t("cart.couponExamples", { code1: "PRIMEIRAOBRA", code2: "INSTALADORVIP" })}
            </CardDescription>
          </CardHeader>
          <CardContent style={styles.couponContent}>
            <View style={styles.couponRow}>
              <View style={styles.couponInputWrapper}>
                <Input
                  placeholder={t("cart.couponPlaceholder")}
                  value={couponInput}
                  onChangeText={setCouponInput}
                  autoCapitalize="characters"
                  error={couponError}
                />
              </View>
              <Button title={t("common.apply")} onPress={handleApplyCoupon} />
            </View>
            {appliedCoupon ? (
              <View style={styles.appliedCouponRow}>
                <Badge
                  label={`${appliedCoupon.code} (-${appliedCoupon.discountPercent}%)`}
                  variant="success"
                />
                <Button
                  title={t("common.remove")}
                  size="sm"
                  variant="ghost"
                  onPress={() => setAppliedCoupon(null)}
                />
              </View>
            ) : null}
          </CardContent>
        </Card>

        {/* Summary Section */}
        <Card>
          <CardHeader>
            <CardTitle>{t("cart.budgetSummary")}</CardTitle>
          </CardHeader>
          <CardContent style={styles.summaryContent}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>{t("cart.productsSubtotal")}</Text>
              <Text style={styles.summaryValue}>{formatCurrency(cartTotal)}</Text>
            </View>
            {appliedCoupon ? (
              <View style={styles.summaryRow}>
                <Text style={styles.summaryDiscountLabel}>
                  {t("cart.couponDiscount", { code: appliedCoupon.code })}
                </Text>
                <Text style={styles.summaryDiscountValue}>
                  -{formatCurrency(couponDiscountAmount)}
                </Text>
              </View>
            ) : null}
            <View style={styles.totalDivider} />
            <View style={styles.summaryRow}>
              <Text style={styles.finalTotalLabel}>{t("cart.pixTotal")}</Text>
              <Text style={styles.finalTotalValue}>{formatCurrency(subtotalWithDiscount)}</Text>
            </View>
            <Text style={styles.summaryNote}>{t("cart.finalConditions")}</Text>

            <Button
              title={t("cart.sendWhatsApp")}
              variant="whatsapp"
              size="lg"
              onPress={handleSendWhatsApp}
            />
            <Text style={styles.stockInfo}>{t("cart.stockInfo")}</Text>
          </CardContent>
        </Card>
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
  emptyCard: {
    borderColor: colors.border,
  },
  emptyHeader: {
    alignItems: "center",
  },
  emptyIconCircle: {
    width: 72,
    height: 72,
    borderRadius: radius.full,
    backgroundColor: colors.secondary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.sm,
  },
  scrollContent: {
    padding: spacing.lg,
    gap: spacing.lg,
    paddingBottom: spacing.xl,
  },
  header: {
    gap: spacing.xs,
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
  itemsList: {
    gap: spacing.md,
  },
  itemContent: {
    gap: spacing.md,
  },
  itemTopRow: {
    flexDirection: "row",
    gap: spacing.md,
    alignItems: "center",
  },
  itemImage: {
    width: 56,
    height: 56,
    borderRadius: radius.lg,
    backgroundColor: colors.accent,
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
  itemUnitPrice: {
    ...typography.xs,
    color: colors.mutedForeground,
  },
  itemDetailsHint: {
    ...typography.xs,
    fontWeight: "600",
    color: colors.primary,
    marginTop: 2,
  },
  itemBottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.sm,
  },
  qtyControls: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  qtyButton: {
    width: 32,
    height: 32,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.background,
  },
  qtyValue: {
    ...typography.base,
    fontWeight: "700",
    color: colors.foreground,
    minWidth: 24,
    textAlign: "center",
  },
  itemRight: {
    alignItems: "flex-end",
    gap: spacing.xs,
  },
  itemSubtotal: {
    ...typography.base,
    fontWeight: "700",
    color: colors.primary,
  },
  removeBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  removeBtnText: {
    ...typography.xs,
    fontWeight: "600",
    color: colors.destructive,
  },
  couponTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
  },
  couponContent: {
    gap: spacing.sm,
  },
  couponRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing.sm,
  },
  couponInputWrapper: {
    flex: 1,
  },
  appliedCouponRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  summaryContent: {
    gap: spacing.md,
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
  summaryDiscountLabel: {
    ...typography.sm,
    color: colors.primary,
    fontWeight: "600",
  },
  summaryDiscountValue: {
    ...typography.sm,
    color: colors.primary,
    fontWeight: "700",
  },
  totalDivider: {
    height: 1,
    backgroundColor: colors.border,
  },
  finalTotalLabel: {
    ...typography.base,
    fontWeight: "700",
    color: colors.foreground,
  },
  finalTotalValue: {
    ...typography.xl,
    fontWeight: "800",
    color: colors.primary,
  },
  summaryNote: {
    ...typography.xs,
    color: colors.mutedForeground,
  },
  stockInfo: {
    ...typography.xs,
    color: colors.mutedForeground,
    textAlign: "center",
  },
});
