import { useMemo, useState } from "react";
import { FlatList, Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { MobileHeader } from "@/components/catalog/MobileHeader";
import { QuoteToast } from "@/components/catalog/QuoteToast";
import { Button } from "@/components/ui";
import { t } from "@/i18n";
import { useAppState } from "@/store/AppStateContext";
import { colors, radius, spacing, typography } from "@/theme/tokens";
import { formatCurrency } from "@/utils/format";

const CATEGORY_FILTERS = [
  { key: "all", labelKey: "search.categories.all", value: null },
  { key: "fibra", labelKey: "search.categories.fibra", value: "Fibra Óptica" },
  { key: "cabos", labelKey: "search.categories.cabos", value: "Cabos" },
  { key: "av", labelKey: "search.categories.av", value: "A/V" },
  { key: "redes", labelKey: "search.categories.redes", value: "Redes/AP" },
] as const;

export default function SearchScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ q?: string; category?: string }>();
  const { products, addToCart } = useAppState();

  const [query, setQuery] = useState(params.q ?? "");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(
    params.category ?? null
  );
  const [prevParams, setPrevParams] = useState({ q: params.q, category: params.category });
  const [toastText, setToastText] = useState<string | null>(null);

  if (params.q !== prevParams.q || params.category !== prevParams.category) {
    setPrevParams({ q: params.q, category: params.category });
    if (typeof params.q === "string") setQuery(params.q);
    if (typeof params.category === "string") setSelectedCategory(params.category);
  }

  const filteredProducts = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return products.filter((item) => {
      const matchesCategory =
        !selectedCategory || item.categoryName === selectedCategory;
      if (!matchesCategory) return false;
      if (!normalized) return true;
      return (
        item.name.toLowerCase().includes(normalized) ||
        item.sku.toLowerCase().includes(normalized) ||
        item.categoryName.toLowerCase().includes(normalized)
      );
    });
  }, [products, query, selectedCategory]);

  const handleAdd = (item: (typeof products)[number]) => {
    addToCart(item, 1);
    setToastText(`${item.name} adicionado`);
    setTimeout(() => {
      setToastText(null);
    }, 2600);
  };

  const handleClearFilters = () => {
    setQuery("");
    setSelectedCategory(null);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <MobileHeader />

      <View style={styles.bodyWrap}>
        <View style={styles.headerContainer}>
          <View style={styles.searchWrapper}>
            <Ionicons name="search-outline" size={18} color={colors.mutedForeground} />
            <TextInput
              style={styles.searchInput}
              placeholder="Buscar produto, categoria, SKU..."
              placeholderTextColor={colors.mutedForeground}
              value={query}
              onChangeText={setQuery}
              autoCapitalize="none"
              autoCorrect={false}
            />
            {query ? (
              <Pressable onPress={() => setQuery("")} hitSlop={8}>
                <Ionicons name="close-circle" size={18} color={colors.mutedForeground} />
              </Pressable>
            ) : null}
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.pillsRow}
          >
            {CATEGORY_FILTERS.map((cat) => {
              const isActive = selectedCategory === cat.value;
              return (
                <Pressable
                  key={cat.key}
                  onPress={() => setSelectedCategory(cat.value)}
                  style={[styles.catPill, isActive ? styles.catPillActive : null]}
                >
                  <Text style={[styles.catPillText, isActive ? styles.catPillTextActive : null]}>
                    {t(cat.labelKey)}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>

          <View style={styles.countRow}>
            <Text style={styles.resultsCount}>
              {t("search.found", { count: filteredProducts.length })}
            </Text>
            <Pressable
              style={styles.compareLinkBtn}
              onPress={() => router.push("/(protected)/compare")}
            >
              <Ionicons name="git-compare-outline" size={14} color={colors.primary} />
              <Text style={styles.compareLinkText}>Comparar</Text>
            </Pressable>
          </View>
        </View>

        <FlatList
          data={filteredProducts}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <View style={styles.emptyBox}>
              <Text style={styles.emptyText}>
                Nenhum produto encontrado com o termo informado.
              </Text>
              <Button title="Limpar filtros" variant="outline" onPress={handleClearFilters} />
            </View>
          }
          renderItem={({ item }) => (
            <View style={styles.productCard}>
              <Pressable
                style={styles.productMainTap}
                onPress={() =>
                  router.push({
                    pathname: "/(protected)/product/[id]",
                    params: { id: item.id },
                  })
                }
              >
                <Image
                  source={item.image}
                  style={styles.productThumb}
                  resizeMode="cover"
                  accessibilityLabel={item.name}
                />
                <View style={styles.productInfo}>
                  <Text style={styles.skuMono}>{item.sku}</Text>
                  <Text style={styles.productName} numberOfLines={2}>
                    {item.name}
                  </Text>
                  <Text style={styles.priceValue}>{formatCurrency(item.price)}</Text>
                </View>
              </Pressable>

              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`Adicionar ${item.name} ao orçamento`}
                style={({ pressed }) => [styles.addCircleBtn, pressed && styles.pressed]}
                onPress={() => handleAdd(item)}
              >
                <Ionicons name="add" size={20} color={colors.primaryForeground} />
              </Pressable>
            </View>
          )}
        />

        <QuoteToast
          visible={Boolean(toastText)}
          message={toastText ?? ""}
          onAction={() => router.push("/(protected)/cart")}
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
  bodyWrap: {
    flex: 1,
    position: "relative",
  },
  headerContainer: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
    paddingBottom: spacing.sm,
    gap: spacing.md,
  },
  searchWrapper: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    height: 44,
    paddingHorizontal: spacing.md,
    borderRadius: radius.xl,
    backgroundColor: colors.secondary,
    borderWidth: 1,
    borderColor: colors.border,
  },
  searchInput: {
    flex: 1,
    height: "100%",
    ...typography.sm,
    color: colors.foreground,
  },
  pillsRow: {
    gap: spacing.sm,
  },
  catPill: {
    minHeight: 40,
    paddingHorizontal: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: colors.secondary,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  catPillActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  catPillText: {
    ...typography.xs,
    fontWeight: "600",
    color: colors.foreground,
  },
  catPillTextActive: {
    color: colors.primaryForeground,
  },
  countRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  compareLinkBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 6,
    borderRadius: radius.full,
    backgroundColor: colors.accent,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  compareLinkText: {
    ...typography.xs,
    fontWeight: "600",
    color: colors.primary,
  },
  resultsCount: {
    ...typography.xs,
    fontWeight: "600",
    color: colors.mutedForeground,
  },
  listContent: {
    padding: spacing.xl,
    gap: spacing.md,
    paddingBottom: spacing["2xl"] + 24,
  },
  emptyBox: {
    padding: spacing.xl,
    borderRadius: radius.xl,
    backgroundColor: colors.secondary,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    gap: spacing.md,
  },
  emptyText: {
    ...typography.sm,
    color: colors.mutedForeground,
    textAlign: "center",
  },
  productCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.md,
    padding: spacing.lg,
    borderRadius: radius.xl,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  productMainTap: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  productThumb: {
    width: 64,
    height: 64,
    borderRadius: radius.xl,
    backgroundColor: colors.secondary,
    borderWidth: 1,
    borderColor: colors.border,
  },
  productInfo: {
    flex: 1,
    gap: 2,
  },
  skuMono: {
    ...typography.xs,
    color: colors.mutedForeground,
    fontWeight: "600",
  },
  productName: {
    ...typography.sm,
    fontWeight: "700",
    color: colors.foreground,
  },
  priceValue: {
    ...typography.base,
    fontWeight: "700",
    color: colors.primary,
    marginTop: 2,
  },
  addCircleBtn: {
    width: 44,
    height: 44,
    borderRadius: radius.full,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  pressed: {
    opacity: 0.8,
  },
});
