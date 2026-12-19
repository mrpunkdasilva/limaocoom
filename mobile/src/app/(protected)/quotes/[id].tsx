import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Badge, Button, Card, CardContent } from "@/components/ui";
import { useAppState } from "@/store/AppStateContext";
import { colors, radius, spacing, typography } from "@/theme/tokens";
import { formatCurrency } from "@/utils/format";
import { openWhatsApp } from "@/utils/whatsapp";

export default function QuoteDetailScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ id?: string }>();
  const { quotes, products, profile, addToCart, clearCart } = useAppState();

  const quote = quotes.find((q) => q.id === params.id) ?? quotes[0];

  if (!quote) {
    return (
      <SafeAreaView style={styles.emptySafeArea} edges={["top", "bottom", "left", "right"]}>
        <Card>
          <CardContent style={styles.emptyBox}>
            <Text style={styles.title}>Orçamento não encontrado</Text>
            <Button title="Voltar" onPress={() => router.back()} />
          </CardContent>
        </Card>
      </SafeAreaView>
    );
  }

  const rawSubtotal = quote.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const pixDiscount = rawSubtotal * 0.05;
  const netPix = rawSubtotal - pixDiscount;

  const handleResendWhatsApp = () => {
    let text = `Olá! Gostaria de reenviar o orçamento *${quote.code}* (${quote.title}):\n\n`;
    quote.items.forEach((item) => {
      text += `- ${item.quantity}x ${item.name} (${formatCurrency(item.price)})\n`;
    });
    text += `\n*Total líquido no PIX: ${formatCurrency(netPix)}*`;
    void openWhatsApp(text);
  };

  const handleDuplicateToCart = () => {
    clearCart();
    quote.items.forEach((item) => {
      const matched =
        products.find((p) => p.id === item.id) ??
        products.find((p) => p.name === item.name) ??
        products[0];
      if (matched) {
        addToCart(matched, item.quantity);
      }
    });
    router.push("/(protected)/cart");
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom", "left", "right"]}>
      {/* Sticky Header */}
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          style={styles.iconCircleBtn}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={20} color={colors.foreground} />
        </Pressable>
        <Text style={styles.headerCode}>{quote.code}</Text>
        <Badge
          label={quote.status === "sent" ? "Enviado Wpp" : "Rascunho"}
          variant={quote.status === "sent" ? "success" : "secondary"}
        />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.titleBlock}>
          <Text style={styles.title}>{quote.title}</Text>
          <Text style={styles.subtitle}>
            {quote.createdAt} · {profile.company}
          </Text>
        </View>

        {/* Items */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>
            Equipamentos Cotados ({quote.items.length} itens)
          </Text>
          <View style={styles.itemsList}>
            {quote.items.map((item, idx) => (
              <Card key={`${quote.id}-${idx}`}>
                <CardContent style={styles.itemRow}>
                  <View style={styles.itemLeft}>
                    {item.sku ? <Text style={styles.itemSku}>{item.sku}</Text> : null}
                    <Text style={styles.itemName}>{item.name}</Text>
                    <Text style={styles.itemUnit}>
                      {item.quantity}x {formatCurrency(item.price)}
                    </Text>
                  </View>
                  <Text style={styles.itemTotal}>
                    {formatCurrency(item.price * item.quantity)}
                  </Text>
                </CardContent>
              </Card>
            ))}
          </View>
        </View>

        {/* Summary */}
        <Card>
          <CardContent style={styles.summaryContent}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Subtotal bruto</Text>
              <Text style={styles.summaryValue}>{formatCurrency(rawSubtotal)}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.discountLabel}>Desconto PIX (5%)</Text>
              <Text style={styles.discountValue}>-{formatCurrency(pixDiscount)}</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.summaryRow}>
              <Text style={styles.finalLabel}>Total líquido no PIX</Text>
              <Text style={styles.finalValue}>{formatCurrency(netPix)}</Text>
            </View>
          </CardContent>
        </Card>

        <View style={styles.actions}>
          <Button
            title="Reenviar no WhatsApp"
            variant="whatsapp"
            size="lg"
            onPress={handleResendWhatsApp}
          />
          <Button
            title="Duplicar para novo orçamento"
            variant="outline"
            onPress={handleDuplicateToCart}
          />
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
  emptyBox: {
    gap: spacing.md,
    alignItems: "center",
  },
  header: {
    height: 64,
    paddingHorizontal: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.md,
  },
  iconCircleBtn: {
    width: 42,
    height: 42,
    borderRadius: radius.full,
    backgroundColor: colors.secondary,
    alignItems: "center",
    justifyContent: "center",
  },
  headerCode: {
    ...typography.base,
    fontWeight: "700",
    color: colors.foreground,
    flex: 1,
  },
  scrollContent: {
    padding: spacing.lg,
    gap: spacing.lg,
    paddingBottom: spacing.xl,
  },
  titleBlock: {
    gap: 4,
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
  section: {
    gap: spacing.sm,
  },
  sectionLabel: {
    ...typography.xs,
    fontWeight: "700",
    textTransform: "uppercase",
    color: colors.mutedForeground,
  },
  itemsList: {
    gap: spacing.sm,
  },
  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.md,
  },
  itemLeft: {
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
  itemUnit: {
    ...typography.xs,
    color: colors.mutedForeground,
  },
  itemTotal: {
    ...typography.base,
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
  actions: {
    gap: spacing.sm,
  },
});
