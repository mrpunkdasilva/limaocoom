import { useMemo, useState } from "react";
import { FlatList, Image, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button } from "@/components/ui";
import { useAppState } from "@/store/AppStateContext";
import { colors, radius, spacing, typography } from "@/theme/tokens";
import { formatCurrency } from "@/utils/format";

export default function AddItemsQuoteScreen() {
  const router = useRouter();
  const { products, addQuote } = useAppState();

  const [quoteTitle, setQuoteTitle] = useState("Novo Orçamento de Obra");
  const [filterQuery, setFilterQuery] = useState("");
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  const filteredProducts = useMemo(() => {
    const normalized = filterQuery.trim().toLowerCase();
    if (!normalized) return products;
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(normalized) ||
        p.sku.toLowerCase().includes(normalized)
    );
  }, [products, filterQuery]);

  const selectedEntries = useMemo(
    () =>
      Object.entries(quantities)
        .filter(([, qty]) => qty > 0)
        .map(([id, qty]) => {
          const prod = products.find((p) => p.id === id);
          return prod ? { prod, qty } : null;
        })
        .filter((entry): entry is NonNullable<typeof entry> => entry !== null),
    [quantities, products]
  );

  const selectedUnitsCount = selectedEntries.reduce((sum, e) => sum + e.qty, 0);
  const selectedTotal = selectedEntries.reduce((sum, e) => sum + e.prod.price * e.qty, 0);

  const updateQty = (id: string, delta: number) => {
    setQuantities((prev) => {
      const next = Math.max(0, (prev[id] ?? 0) + delta);
      return { ...prev, [id]: next };
    });
  };

  const handleConfirm = () => {
    if (selectedEntries.length === 0) return;

    addQuote({
      title: quoteTitle.trim() || "Novo Orçamento de Obra",
      total: selectedTotal * 0.95,
      status: "draft",
      itemsCount: selectedUnitsCount,
      items: selectedEntries.map(({ prod, qty }) => ({
        id: prod.id,
        sku: prod.sku,
        name: prod.name,
        quantity: qty,
        price: prod.price,
      })),
    });

    router.replace("/(protected)/quotes");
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
        <Text style={styles.headerTitle}>Adicionar Itens</Text>
        <Pressable onPress={() => setQuantities({})}>
          <Text style={styles.resetText}>Zerar</Text>
        </Pressable>
      </View>

      {/* Inputs */}
      <View style={styles.controlsBox}>
        <TextInput
          style={styles.input}
          placeholder="Nome do orçamento"
          placeholderTextColor={colors.mutedForeground}
          value={quoteTitle}
          onChangeText={setQuoteTitle}
        />
        <View style={styles.searchWrapper}>
          <Ionicons name="search-outline" size={18} color={colors.mutedForeground} />
          <TextInput
            style={styles.searchInput}
            placeholder="Filtrar itens por nome ou SKU"
            placeholderTextColor={colors.mutedForeground}
            value={filterQuery}
            onChangeText={setFilterQuery}
            autoCapitalize="none"
            autoCorrect={false}
          />
        </View>
      </View>

      {/* Product Stepper List */}
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => {
          const qty = quantities[item.id] ?? 0;
          return (
            <View style={styles.itemCard}>
              <Image source={item.image} style={styles.thumb} resizeMode="cover" />
              <View style={styles.itemInfo}>
                <Text style={styles.sku}>{item.sku}</Text>
                <Text style={styles.name} numberOfLines={2}>
                  {item.name}
                </Text>
                <Text style={styles.price}>{formatCurrency(item.price)}</Text>
              </View>
              <View style={styles.stepper}>
                <Pressable
                  accessibilityRole="button"
                  style={styles.stepBtn}
                  onPress={() => updateQty(item.id, -1)}
                >
                  <Ionicons name="remove" size={16} color={colors.foreground} />
                </Pressable>
                <Text style={styles.qtyText}>{qty}</Text>
                <Pressable
                  accessibilityRole="button"
                  style={styles.stepBtn}
                  onPress={() => updateQty(item.id, 1)}
                >
                  <Ionicons name="add" size={16} color={colors.foreground} />
                </Pressable>
              </View>
            </View>
          );
        }}
      />

      {/* Sticky Bottom Summary */}
      <View style={styles.bottomBar}>
        <View style={styles.bottomSummary}>
          <Text style={styles.bottomCount}>{selectedUnitsCount} itens selecionados</Text>
          <Text style={styles.bottomTotal}>{formatCurrency(selectedTotal)}</Text>
        </View>
        <Button
          title="Confirmar"
          size="lg"
          disabled={selectedEntries.length === 0}
          onPress={handleConfirm}
        />
      </View>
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
    paddingHorizontal: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  iconCircleBtn: {
    width: 42,
    height: 42,
    borderRadius: radius.full,
    backgroundColor: colors.secondary,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    ...typography.base,
    fontWeight: "700",
    color: colors.foreground,
  },
  resetText: {
    ...typography.sm,
    fontWeight: "600",
    color: colors.destructive,
  },
  controlsBox: {
    padding: spacing.lg,
    gap: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  input: {
    height: 44,
    borderRadius: radius.lg,
    backgroundColor: colors.secondary,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    ...typography.sm,
    color: colors.foreground,
  },
  searchWrapper: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    height: 44,
    borderRadius: radius.lg,
    backgroundColor: colors.secondary,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
  },
  searchInput: {
    flex: 1,
    height: "100%",
    ...typography.sm,
    color: colors.foreground,
  },
  listContent: {
    padding: spacing.lg,
    gap: spacing.sm,
  },
  itemCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  thumb: {
    width: 52,
    height: 52,
    borderRadius: radius.lg,
    backgroundColor: colors.accent,
  },
  itemInfo: {
    flex: 1,
    gap: 2,
  },
  sku: {
    fontSize: 11,
    fontWeight: "600",
    color: colors.mutedForeground,
  },
  name: {
    ...typography.sm,
    fontWeight: "600",
    color: colors.foreground,
  },
  price: {
    ...typography.sm,
    fontWeight: "700",
    color: colors.primary,
  },
  stepper: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
  },
  stepBtn: {
    width: 32,
    height: 32,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.secondary,
  },
  qtyText: {
    ...typography.sm,
    fontWeight: "700",
    color: colors.foreground,
    minWidth: 22,
    textAlign: "center",
  },
  bottomBar: {
    padding: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.background,
    gap: spacing.sm,
  },
  bottomSummary: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  bottomCount: {
    ...typography.xs,
    fontWeight: "600",
    color: colors.mutedForeground,
  },
  bottomTotal: {
    ...typography.lg,
    fontWeight: "800",
    color: colors.primary,
  },
});
