import { useMemo, useState } from "react";
import {
  FlatList,
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { QuoteToast } from "@/components/catalog/QuoteToast";
import { useAppState } from "@/store/AppStateContext";
import { colors, radius, spacing, typography } from "@/theme/tokens";
import { formatCurrency } from "@/utils/format";

type PickerSlot = "A" | "B" | null;

export default function CompareProductsScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ id?: string }>();
  const { products, cartCount, addToCart } = useAppState();

  const initialA = products.find((p) => p.id === params.id) ?? products[0];
  const initialB =
    products.find((p) => p.id !== initialA.id && p.categoryName === initialA.categoryName) ??
    products.find((p) => p.id !== initialA.id) ??
    initialA;

  const [productAId, setProductAId] = useState(initialA.id);
  const [productBId, setProductBId] = useState(initialB.id);
  const [prevParamId, setPrevParamId] = useState(params.id);
  const [pickerSlot, setPickerSlot] = useState<PickerSlot>(null);
  const [pickerQuery, setPickerQuery] = useState("");
  const [onlyDifferences, setOnlyDifferences] = useState(false);
  const [toastText, setToastText] = useState<string | null>(null);

  if (params.id && params.id !== prevParamId) {
    setPrevParamId(params.id);
    const nextA = products.find((p) => p.id === params.id);
    if (nextA) {
      setProductAId(nextA.id);
      if (nextA.id === productBId) {
        const alt = products.find((p) => p.id !== nextA.id);
        if (alt) setProductBId(alt.id);
      }
    }
  }

  const productA = products.find((p) => p.id === productAId) ?? products[0];
  const productB = products.find((p) => p.id === productBId) ?? products[1] ?? products[0];

  const pixA = productA.price * 0.95;
  const pixB = productB.price * 0.95;
  const priceDiff = pixA - pixB;

  const pickerProducts = useMemo(() => {
    const normalized = pickerQuery.trim().toLowerCase();
    const excludeId = pickerSlot === "A" ? productB.id : productA.id;
    return products.filter((p) => {
      if (p.id === excludeId) return false;
      if (!normalized) return true;
      return (
        p.name.toLowerCase().includes(normalized) ||
        p.sku.toLowerCase().includes(normalized) ||
        p.categoryName.toLowerCase().includes(normalized)
      );
    });
  }, [products, pickerQuery, pickerSlot, productA.id, productB.id]);

  const comparisonRows = useMemo(() => {
    const allSpecKeys = Array.from(
      new Set([...Object.keys(productA.specs), ...Object.keys(productB.specs)])
    );

    const rows = [
      {
        label: "Preço no PIX",
        valA: formatCurrency(pixA),
        valB:
          priceDiff > 0
            ? `${formatCurrency(pixB)} (-${formatCurrency(priceDiff)})`
            : formatCurrency(pixB),
        isDifferent: Math.abs(priceDiff) > 0.01,
        highlightA: pixA < pixB,
        highlightB: pixB < pixA,
      },
      {
        label: "Parcelado (6x sem juros)",
        valA: `6x de ${formatCurrency(productA.price / 6)}`,
        valB: `6x de ${formatCurrency(productB.price / 6)}`,
        isDifferent: Math.abs(productA.price - productB.price) > 0.01,
        highlightA: productA.price < productB.price,
        highlightB: productB.price < productA.price,
      },
      {
        label: "Categoria",
        valA: productA.categoryName,
        valB: productB.categoryName,
        isDifferent: productA.categoryName !== productB.categoryName,
        highlightA: false,
        highlightB: false,
      },
      ...allSpecKeys.map((key) => {
        const valA = productA.specs[key] ?? "—";
        const valB = productB.specs[key] ?? "—";
        return {
          label: key,
          valA,
          valB,
          isDifferent: valA !== valB,
          highlightA: valA !== valB && valA !== "—",
          highlightB: false,
        };
      }),
      {
        label: "Disponibilidade",
        valA: productA.inStock ? "Pronta entrega" : "Sob consulta",
        valB: productB.inStock ? "Pronta entrega" : "Sob consulta",
        isDifferent: productA.inStock !== productB.inStock,
        highlightA: false,
        highlightB: false,
      },
    ];

    return onlyDifferences ? rows.filter((r) => r.isDifferent) : rows;
  }, [productA, productB, pixA, pixB, priceDiff, onlyDifferences]);

  const handleQuote = (item: typeof productA) => {
    addToCart(item, 1);
    setToastText(`${item.name} adicionado ao orçamento!`);
    setTimeout(() => setToastText(null), 2600);
  };

  const handleSelectProduct = (selectedId: string) => {
    if (pickerSlot === "A") {
      setProductAId(selectedId);
    } else if (pickerSlot === "B") {
      setProductBId(selectedId);
    }
    setPickerSlot(null);
    setPickerQuery("");
  };

  const handleInvert = () => {
    setProductAId(productB.id);
    setProductBId(productA.id);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom", "left", "right"]}>
      {/* Contextual Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Voltar"
            style={styles.iconCircleBtn}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={20} color={colors.foreground} />
          </Pressable>
          <View style={styles.headerTitleBox}>
            <Text style={styles.headerTitle} numberOfLines={1}>
              Comparar Produtos
            </Text>
            <Text style={styles.headerSubtitle}>2 produtos selecionados</Text>
          </View>
        </View>

        <View style={styles.headerActions}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Inverter produtos"
            style={styles.iconCircleBtn}
            onPress={handleInvert}
          >
            <Ionicons name="swap-vertical" size={20} color={colors.foreground} />
          </Pressable>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Ver orçamento atual"
            style={styles.iconCircleBtn}
            onPress={() => router.push("/(protected)/cart")}
          >
            <Ionicons name="document-text-outline" size={20} color={colors.foreground} />
            {cartCount > 0 ? (
              <View style={styles.cartBadge}>
                <Text style={styles.cartBadgeText}>{cartCount}</Text>
              </View>
            ) : null}
          </Pressable>
        </View>
      </View>

      <View style={styles.bodyWrap}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Stacked Full-Width Product Cards */}
          <View style={styles.cardsStack}>
            {/* Product A */}
            <View style={[styles.productCard, styles.productCardPrimary]}>
              <View style={styles.cardTopRow}>
                <Pressable
                  style={styles.cardTapArea}
                  onPress={() =>
                    router.push({
                      pathname: "/(protected)/product/[id]",
                      params: { id: productA.id },
                    })
                  }
                >
                  <Image source={productA.image} style={styles.cardThumb} resizeMode="cover" />
                  <View style={styles.cardMeta}>
                    <View style={styles.pillRow}>
                      <View style={styles.greenPill}>
                        <Text style={styles.greenPillText}>Produto 1 · Atual</Text>
                      </View>
                      <Text style={styles.skuMono}>{productA.sku}</Text>
                    </View>
                    <Text style={styles.cardName}>{productA.name}</Text>
                  </View>
                </Pressable>
                <Pressable
                  accessibilityRole="button"
                  style={styles.swapBtn}
                  onPress={() => {
                    setPickerQuery("");
                    setPickerSlot("A");
                  }}
                >
                  <Ionicons name="swap-horizontal" size={16} color={colors.foreground} />
                  <Text style={styles.swapBtnText}>Trocar</Text>
                </Pressable>
              </View>

              <View style={styles.cardBottomRow}>
                <View>
                  <Text style={styles.cardPrice}>{formatCurrency(pixA)}</Text>
                  <Text style={styles.cardPixHint}>no PIX (5% OFF)</Text>
                </View>
                <Pressable
                  accessibilityRole="button"
                  style={({ pressed }) => [styles.quoteBtn, pressed && styles.pressed]}
                  onPress={() => handleQuote(productA)}
                >
                  <Ionicons name="add" size={16} color={colors.primaryForeground} />
                  <Text style={styles.quoteBtnText}>Orçar</Text>
                </Pressable>
              </View>
            </View>

            {/* Product B */}
            <View style={styles.productCard}>
              <View style={styles.cardTopRow}>
                <Pressable
                  style={styles.cardTapArea}
                  onPress={() =>
                    router.push({
                      pathname: "/(protected)/product/[id]",
                      params: { id: productB.id },
                    })
                  }
                >
                  <Image source={productB.image} style={styles.cardThumb} resizeMode="cover" />
                  <View style={styles.cardMeta}>
                    <View style={styles.pillRow}>
                      <View style={styles.greenPill}>
                        <Text style={styles.greenPillText}>
                          {pixB < pixA ? "Produto 2 · Menor preço" : "Produto 2 · Similar"}
                        </Text>
                      </View>
                      <Text style={styles.skuMono}>{productB.sku}</Text>
                    </View>
                    <Text style={styles.cardName}>{productB.name}</Text>
                  </View>
                </Pressable>
                <Pressable
                  accessibilityRole="button"
                  style={styles.swapBtn}
                  onPress={() => {
                    setPickerQuery("");
                    setPickerSlot("B");
                  }}
                >
                  <Ionicons name="swap-horizontal" size={16} color={colors.foreground} />
                  <Text style={styles.swapBtnText}>Trocar</Text>
                </Pressable>
              </View>

              <View style={styles.cardBottomRow}>
                <View>
                  <Text style={styles.cardPrice}>{formatCurrency(pixB)}</Text>
                  <Text style={styles.cardPixHint}>no PIX (5% OFF)</Text>
                </View>
                <Pressable
                  accessibilityRole="button"
                  style={({ pressed }) => [styles.quoteBtn, pressed && styles.pressed]}
                  onPress={() => handleQuote(productB)}
                >
                  <Ionicons name="add" size={16} color={colors.primaryForeground} />
                  <Text style={styles.quoteBtnText}>Orçar</Text>
                </Pressable>
              </View>
            </View>
          </View>

          {/* Section Header + Filter */}
          <View style={styles.diffHeader}>
            <Text style={styles.diffTitle}>Diferenças técnicas</Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => setOnlyDifferences((prev) => !prev)}
              style={[styles.filterPill, onlyDifferences ? styles.filterPillActive : null]}
            >
              <Ionicons
                name="filter-outline"
                size={14}
                color={onlyDifferences ? colors.primaryForeground : colors.foreground}
              />
              <Text
                style={[
                  styles.filterPillText,
                  onlyDifferences ? styles.filterPillTextActive : null,
                ]}
              >
                Só diferenças
              </Text>
            </Pressable>
          </View>

          {/* Spacious Spec Comparison Cards */}
          <View style={styles.rowsList}>
            {comparisonRows.map((row) => (
              <View key={row.label} style={styles.specCard}>
                <View style={styles.specCardHeader}>
                  <Text style={styles.specLabel}>{row.label}</Text>
                  <View
                    style={[
                      styles.statusPill,
                      row.isDifferent ? styles.statusPillDiff : styles.statusPillEqual,
                    ]}
                  >
                    <Text
                      style={[
                        styles.statusPillText,
                        row.isDifferent ? styles.statusPillTextDiff : styles.statusPillTextEqual,
                      ]}
                    >
                      {row.isDifferent ? "Diferente" : "Igual nos dois"}
                    </Text>
                  </View>
                </View>

                <View style={styles.specValuesList}>
                  <View
                    style={[
                      styles.specValueRow,
                      row.highlightA ? styles.specValueRowHighlight : null,
                    ]}
                  >
                    <Text style={styles.specProdName} numberOfLines={1}>
                      {productA.name}
                    </Text>
                    <Text
                      style={[
                        styles.specValueText,
                        row.highlightA ? styles.specValueTextHighlight : null,
                      ]}
                    >
                      {row.valA}
                    </Text>
                  </View>

                  <View
                    style={[
                      styles.specValueRow,
                      row.highlightB ? styles.specValueRowHighlight : null,
                    ]}
                  >
                    <Text style={styles.specProdName} numberOfLines={1}>
                      {productB.name}
                    </Text>
                    <Text
                      style={[
                        styles.specValueText,
                        row.highlightB ? styles.specValueTextHighlight : null,
                      ]}
                    >
                      {row.valB}
                    </Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
        </ScrollView>

        <QuoteToast
          visible={Boolean(toastText)}
          message={toastText ?? ""}
          actionLabel="Ver orçamento"
          onAction={() => router.push("/(protected)/cart")}
        />
      </View>

      {/* Product Picker Modal */}
      <Modal
        visible={pickerSlot !== null}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setPickerSlot(null)}
      >
        <SafeAreaView style={styles.modalSafeArea} edges={["top", "bottom", "left", "right"]}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>
              {pickerSlot === "A" ? "Escolher Produto 1" : "Escolher Produto 2"}
            </Text>
            <Pressable
              accessibilityRole="button"
              style={styles.iconCircleBtn}
              onPress={() => setPickerSlot(null)}
            >
              <Ionicons name="close" size={20} color={colors.foreground} />
            </Pressable>
          </View>

          <View style={styles.modalSearchBox}>
            <Ionicons name="search-outline" size={18} color={colors.mutedForeground} />
            <TextInput
              style={styles.modalSearchInput}
              placeholder="Buscar por nome, SKU ou categoria..."
              placeholderTextColor={colors.mutedForeground}
              value={pickerQuery}
              onChangeText={setPickerQuery}
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>

          <FlatList
            data={pickerProducts}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.modalList}
            renderItem={({ item }) => (
              <Pressable
                style={styles.pickerItem}
                onPress={() => handleSelectProduct(item.id)}
              >
                <Image source={item.image} style={styles.cardThumb} resizeMode="cover" />
                <View style={styles.pickerInfo}>
                  <Text style={styles.skuMono}>
                    {item.sku} • {item.categoryName}
                  </Text>
                  <Text style={styles.cardName} numberOfLines={2}>
                    {item.name}
                  </Text>
                  <Text style={styles.pickerPrice}>
                    {formatCurrency(item.price * 0.95)} no PIX
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={colors.mutedForeground} />
              </Pressable>
            )}
          />
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    height: 64,
    paddingHorizontal: spacing.xl,
    backgroundColor: colors.background,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.md,
  },
  headerLeft: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  headerTitleBox: {
    flex: 1,
  },
  headerTitle: {
    ...typography.base,
    fontWeight: "700",
    color: colors.foreground,
  },
  headerSubtitle: {
    ...typography.xs,
    color: colors.mutedForeground,
  },
  iconCircleBtn: {
    width: 44,
    height: 44,
    borderRadius: radius.full,
    backgroundColor: colors.secondary,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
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
  bodyWrap: {
    flex: 1,
    position: "relative",
  },
  scrollContent: {
    padding: spacing.xl,
    gap: spacing.xl,
    paddingBottom: spacing["2xl"] + 24,
  },
  cardsStack: {
    gap: spacing.md,
  },
  productCard: {
    padding: spacing.lg,
    borderRadius: radius.xl,
    backgroundColor: colors.secondary,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.md,
  },
  productCardPrimary: {
    borderWidth: 2,
    borderColor: colors.primary,
  },
  cardTopRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing.sm,
  },
  cardTapArea: {
    flex: 1,
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing.md,
  },
  cardThumb: {
    width: 48,
    height: 48,
    borderRadius: radius.lg,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardMeta: {
    flex: 1,
    gap: spacing.xs,
  },
  pillRow: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: spacing.sm,
  },
  greenPill: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.full,
    backgroundColor: colors.accent,
  },
  greenPillText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#14532d",
  },
  skuMono: {
    ...typography.xs,
    color: colors.mutedForeground,
    fontWeight: "600",
  },
  cardName: {
    ...typography.sm,
    fontWeight: "600",
    color: colors.foreground,
  },
  swapBtn: {
    minHeight: 40,
    paddingHorizontal: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
  },
  swapBtnText: {
    ...typography.xs,
    fontWeight: "600",
    color: colors.foreground,
  },
  cardBottomRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  cardPrice: {
    ...typography.lg,
    fontWeight: "700",
    color: "#14532d",
  },
  cardPixHint: {
    ...typography.xs,
    color: colors.mutedForeground,
  },
  quoteBtn: {
    minHeight: 44,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.lg,
    backgroundColor: colors.primary,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.xs,
  },
  quoteBtnText: {
    ...typography.sm,
    fontWeight: "700",
    color: colors.primaryForeground,
  },
  pressed: {
    opacity: 0.8,
  },
  diffHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  diffTitle: {
    ...typography.lg,
    fontWeight: "700",
    color: colors.foreground,
  },
  filterPill: {
    minHeight: 40,
    paddingHorizontal: spacing.md,
    borderRadius: radius.full,
    backgroundColor: colors.secondary,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
  },
  filterPillActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  filterPillText: {
    ...typography.xs,
    fontWeight: "600",
    color: colors.foreground,
  },
  filterPillTextActive: {
    color: colors.primaryForeground,
  },
  rowsList: {
    gap: spacing.md,
  },
  specCard: {
    padding: spacing.lg,
    borderRadius: radius.xl,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.md,
  },
  specCardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.sm,
  },
  specLabel: {
    ...typography.sm,
    fontWeight: "700",
    color: colors.foreground,
    flex: 1,
  },
  statusPill: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.full,
  },
  statusPillDiff: {
    backgroundColor: colors.accent,
  },
  statusPillEqual: {
    backgroundColor: colors.secondary,
  },
  statusPillText: {
    fontSize: 11,
    fontWeight: "600",
  },
  statusPillTextDiff: {
    color: "#14532d",
  },
  statusPillTextEqual: {
    color: colors.mutedForeground,
  },
  specValuesList: {
    gap: spacing.sm,
  },
  specValueRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: colors.secondary,
  },
  specValueRowHighlight: {
    backgroundColor: colors.accent,
  },
  specProdName: {
    ...typography.xs,
    color: colors.mutedForeground,
    flex: 1,
  },
  specValueText: {
    ...typography.xs,
    fontWeight: "600",
    color: colors.foreground,
    textAlign: "right",
  },
  specValueTextHighlight: {
    color: "#14532d",
    fontWeight: "700",
  },
  modalSafeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  modalHeader: {
    height: 64,
    paddingHorizontal: spacing.xl,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  modalTitle: {
    ...typography.lg,
    fontWeight: "700",
    color: colors.foreground,
  },
  modalSearchBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    margin: spacing.lg,
    height: 44,
    paddingHorizontal: spacing.md,
    borderRadius: radius.xl,
    backgroundColor: colors.secondary,
    borderWidth: 1,
    borderColor: colors.border,
  },
  modalSearchInput: {
    flex: 1,
    height: "100%",
    ...typography.sm,
    color: colors.foreground,
  },
  modalList: {
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
    paddingBottom: spacing.xl,
  },
  pickerItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radius.xl,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  pickerInfo: {
    flex: 1,
    gap: 2,
  },
  pickerPrice: {
    ...typography.xs,
    fontWeight: "700",
    color: colors.primary,
  },
});
