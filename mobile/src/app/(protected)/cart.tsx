import { useState } from "react";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { MobileHeader } from "@/components/catalog/MobileHeader";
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

export default function CartScreen() {
  const router = useRouter();
  const {
    cartItems,
    cartTotal,
    updateCartQuantity,
    removeFromCart,
    clearCart,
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
  const afterCoupon = Math.max(0, cartTotal - couponDiscountAmount);
  const pixDiscountAmount = afterCoupon * 0.05;
  const totalPix = Math.max(0, afterCoupon - pixDiscountAmount);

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

  if (cartItems.length === 0) {
    return (
      <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
        <MobileHeader />
        <View style={styles.emptyWrap}>
          <Card style={styles.emptyCard}>
            <CardHeader style={styles.emptyHeader}>
              <View style={styles.emptyIconCircle}>
                <Ionicons name="cart-outline" size={36} color={colors.mutedForeground} />
              </View>
              <CardTitle>Seu orçamento está vazio</CardTitle>
              <CardDescription>
                Adicione cabos, switches ou kits do catálogo para montar sua cotação.
              </CardDescription>
            </CardHeader>
            <CardContent style={styles.emptyActions}>
              <Button
                title="Explorar Catálogo"
                onPress={() => router.push("/(protected)/search")}
              />
              <Button
                title="Ver Meus Orçamentos"
                variant="outline"
                onPress={() => router.push("/(protected)/quotes")}
              />
            </CardContent>
          </Card>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <MobileHeader />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.headerRow}>
          <View style={styles.headerText}>
            <Text style={styles.title}>Meu Orçamento</Text>
            <Text style={styles.subtitle}>{cartItems.length} itens selecionados</Text>
          </View>
          <View style={styles.headerActions}>
            <Pressable
              onPress={() => router.push("/(protected)/quotes")}
              style={styles.quotesLinkBtn}
            >
              <Text style={styles.quotesLinkText}>Meus Orçamentos</Text>
            </Pressable>
            <Button title="Limpar" variant="ghost" size="sm" onPress={clearCart} />
          </View>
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
                    <Text style={styles.itemSku}>SKU: {item.sku}</Text>
                    <Text style={styles.itemName} numberOfLines={2}>
                      {item.name}
                    </Text>
                    <Text style={styles.itemUnitPrice}>
                      {formatCurrency(item.price)} / un
                    </Text>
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
            <CardTitle>Resumo do Orçamento</CardTitle>
          </CardHeader>
          <CardContent style={styles.summaryContent}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Subtotal dos equipamentos</Text>
              <Text style={styles.summaryValue}>{formatCurrency(cartTotal)}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryDiscountLabel}>Desconto do cupom</Text>
              <Text style={styles.summaryDiscountValue}>
                -{formatCurrency(couponDiscountAmount)}
              </Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryDiscountLabel}>Desconto PIX (5%)</Text>
              <Text style={styles.summaryDiscountValue}>
                -{formatCurrency(pixDiscountAmount)}
              </Text>
            </View>
            <View style={styles.totalDivider} />
            <View style={styles.summaryRow}>
              <Text style={styles.finalTotalLabel}>Total no PIX</Text>
              <Text style={styles.finalTotalValue}>{formatCurrency(totalPix)}</Text>
            </View>

            <Button
              title="Enviar Orçamento no WhatsApp"
              variant="whatsapp"
              size="lg"
              onPress={() =>
                router.push({
                  pathname: "/(protected)/cart/whatsapp",
                  params: {
                    totalPix: String(totalPix.toFixed(2)),
                    couponCode: appliedCoupon?.code ?? "",
                  },
                })
              }
            />
            <Button
              title="Continuar adicionando equipamentos"
              variant="outline"
              onPress={() => router.push("/(protected)/search")}
            />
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
  emptyWrap: {
    flex: 1,
    justifyContent: "center",
    padding: spacing.lg,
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
  emptyActions: {
    gap: spacing.sm,
  },
  scrollContent: {
    padding: spacing.lg,
    gap: spacing.lg,
    paddingBottom: spacing.xl,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.sm,
  },
  headerText: {
    gap: 2,
    flex: 1,
  },
  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
  },
  quotesLinkBtn: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 6,
    borderRadius: radius.full,
    backgroundColor: colors.accent,
  },
  quotesLinkText: {
    ...typography.xs,
    fontWeight: "600",
    color: colors.primary,
  },
  title: {
    ...typography.xl,
    fontWeight: "700",
    color: colors.foreground,
  },
  subtitle: {
    ...typography.xs,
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
  itemSku: {
    fontSize: 11,
    fontWeight: "600",
    color: colors.mutedForeground,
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
});
