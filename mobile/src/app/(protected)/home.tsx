import { useState } from "react";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { MobileHeader } from "@/components/catalog/MobileHeader";
import { QuoteToast } from "@/components/catalog/QuoteToast";
import { QUICK_SEARCH_TAGS } from "@/data/mockProducts";
import { useAppState } from "@/store/AppStateContext";
import { colors, radius, spacing, typography } from "@/theme/tokens";
import { formatCurrency } from "@/utils/format";

const HOME_CATEGORIES = [
  { id: "fibra", label: "Fibra", filter: "Fibra Óptica", iconName: "sparkles-outline" as const },
  { id: "cabos", label: "Cabos", filter: "Cabos", iconName: "git-branch-outline" as const },
  { id: "redes", label: "Redes", filter: "Redes/AP", iconName: "wifi-outline" as const },
  { id: "av", label: "A/V", filter: "A/V", iconName: "tv-outline" as const },
];

export default function HomeScreen() {
  const router = useRouter();
  const { products, addToCart } = useAppState();
  const [activeTag, setActiveTag] = useState<string>(QUICK_SEARCH_TAGS[0]);
  const [toastText, setToastText] = useState<string | null>(null);

  const featuredProducts = products.filter((p) => p.isHighlight);

  const handleQuickAdd = (product: (typeof products)[number]) => {
    addToCart(product, 1);
    setToastText(`${product.name} adicionado`);
    setTimeout(() => {
      setToastText(null);
    }, 2600);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <MobileHeader />

      <View style={styles.bodyWrap}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* 1. Greeting + Search */}
          <View style={styles.greetingSection}>
            <View style={styles.greetingBlock}>
              <Text style={styles.greetingTitle}>Olá, Instalador!</Text>
              <Text style={styles.greetingSubtitle}>
                Monte seu orçamento com preço de parceiro.
              </Text>
            </View>

            <Pressable
              accessibilityRole="button"
              style={styles.searchInputBox}
              onPress={() => router.push("/(protected)/search")}
            >
              <Ionicons name="search-outline" size={18} color={colors.mutedForeground} />
              <Text style={styles.searchPlaceholder}>
                Buscar por SKU, cabo, fibra, switch...
              </Text>
            </Pressable>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.chipsRow}
            >
              {QUICK_SEARCH_TAGS.map((tag) => {
                const isActive = activeTag === tag;
                return (
                  <Pressable
                    key={tag}
                    onPress={() => {
                      setActiveTag(tag);
                      router.push({
                        pathname: "/(protected)/search",
                        params: { q: tag },
                      });
                    }}
                    style={[styles.chip, isActive ? styles.chipActive : null]}
                  >
                    <Text style={[styles.chipText, isActive ? styles.chipTextActive : null]}>
                      {tag}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>
          </View>

          {/* 2. Categories (4-column grid) */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Categorias</Text>
            <View style={styles.categoriesGrid}>
              {HOME_CATEGORIES.map((cat) => (
                <Pressable
                  key={cat.id}
                  style={styles.categoryTile}
                  onPress={() =>
                    router.push({
                      pathname: "/(protected)/search",
                      params: { category: cat.filter },
                    })
                  }
                >
                  <View style={styles.categoryIconBox}>
                    <Ionicons
                      name={cat.iconName}
                      size={20}
                      color={colors.primary}
                    />
                  </View>
                  <Text style={styles.categoryLabel} numberOfLines={1}>
                    {cat.label}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>

          {/* 3. Kits Prontos Banner */}
          <Pressable
            onPress={() => router.push("/(protected)/kits")}
            style={styles.kitsBanner}
          >
            <View style={styles.kitsBannerText}>
              <Text style={styles.kitsBannerTitle}>Kits Prontos para Obra</Text>
              <Text style={styles.kitsBannerDesc}>
                Cabos, conectores e switches com 8% OFF no lote.
              </Text>
            </View>
            <View style={styles.kitsArrowCircle}>
              <Ionicons name="arrow-forward" size={20} color={colors.primaryForeground} />
            </View>
          </Pressable>

          {/* 3b. Comparar Produtos Entrypoint */}
          <Pressable
            onPress={() => router.push("/(protected)/compare")}
            style={styles.compareBanner}
          >
            <View style={styles.compareIconCircle}>
              <Ionicons name="git-compare-outline" size={20} color={colors.primary} />
            </View>
            <View style={styles.kitsBannerText}>
              <Text style={styles.compareBannerTitle}>Comparar Produtos</Text>
              <Text style={styles.compareBannerDesc}>
                Veja especificações técnicas e preço no PIX lado a lado.
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.mutedForeground} />
          </Pressable>

          {/* 4. Destaques */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Destaques</Text>
              <Pressable
                style={styles.seeBudgetLink}
                onPress={() => router.push("/(protected)/cart")}
              >
                <Text style={styles.seeBudgetText}>Ver orçamento</Text>
                <Ionicons name="chevron-forward" size={16} color={colors.primary} />
              </Pressable>
            </View>

            <View style={styles.productsList}>
              {featuredProducts.map((item) => {
                const pixPrice = item.price * 0.95;
                return (
                  <View key={item.id} style={styles.productCard}>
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
                        <View style={styles.priceLine}>
                          <Text style={styles.priceValue}>{formatCurrency(pixPrice)}</Text>
                          <Text style={styles.pixTag}>no PIX</Text>
                        </View>
                      </View>
                    </Pressable>

                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel={`Adicionar ${item.name} ao orçamento`}
                      style={({ pressed }) => [styles.addCircleBtn, pressed && styles.pressed]}
                      onPress={() => handleQuickAdd(item)}
                    >
                      <Ionicons name="add" size={20} color={colors.primaryForeground} />
                    </Pressable>
                  </View>
                );
              })}
            </View>
          </View>
        </ScrollView>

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
  scrollContent: {
    padding: spacing.xl,
    gap: spacing.xl,
    paddingBottom: spacing["2xl"] + 24,
  },
  greetingSection: {
    gap: spacing.md,
  },
  greetingBlock: {
    gap: spacing.xs,
  },
  greetingTitle: {
    ...typography["2xl"],
    fontWeight: "700",
    color: colors.foreground,
  },
  greetingSubtitle: {
    ...typography.sm,
    color: colors.mutedForeground,
  },
  searchInputBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    height: 44,
    paddingHorizontal: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: colors.secondary,
    borderWidth: 1,
    borderColor: colors.border,
  },
  searchPlaceholder: {
    ...typography.sm,
    color: colors.mutedForeground,
    flex: 1,
  },
  chipsRow: {
    gap: spacing.sm,
  },
  chip: {
    minHeight: 40,
    paddingHorizontal: spacing.md,
    borderRadius: radius.full,
    backgroundColor: colors.secondary,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  chipActive: {
    backgroundColor: colors.accent,
    borderColor: colors.primary,
  },
  chipText: {
    ...typography.xs,
    fontWeight: "600",
    color: colors.mutedForeground,
  },
  chipTextActive: {
    color: colors.primary,
  },
  section: {
    gap: spacing.md,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sectionTitle: {
    ...typography.lg,
    fontWeight: "700",
    color: colors.foreground,
  },
  seeBudgetLink: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
    minHeight: 40,
  },
  seeBudgetText: {
    ...typography.xs,
    fontWeight: "600",
    color: colors.primary,
  },
  categoriesGrid: {
    flexDirection: "row",
    gap: spacing.sm,
  },
  categoryTile: {
    flex: 1,
    alignItems: "center",
    gap: spacing.xs,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.xs,
    borderRadius: radius.xl,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  categoryIconBox: {
    width: 44,
    height: 44,
    borderRadius: radius.lg,
    backgroundColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
  },
  categoryLabel: {
    ...typography.xs,
    fontWeight: "600",
    color: colors.foreground,
  },
  kitsBanner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.md,
    padding: spacing.lg,
    borderRadius: radius.xl,
    backgroundColor: colors.accent,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  kitsBannerText: {
    flex: 1,
    gap: spacing.xs,
  },
  kitsBannerTitle: {
    ...typography.lg,
    fontWeight: "700",
    color: "#14532d",
  },
  kitsBannerDesc: {
    ...typography.sm,
    color: "#166534",
  },
  kitsArrowCircle: {
    width: 44,
    height: 44,
    borderRadius: radius.full,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  compareBanner: {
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
  compareIconCircle: {
    width: 44,
    height: 44,
    borderRadius: radius.lg,
    backgroundColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
  },
  compareBannerTitle: {
    ...typography.base,
    fontWeight: "700",
    color: colors.foreground,
  },
  compareBannerDesc: {
    ...typography.xs,
    color: colors.mutedForeground,
  },
  productsList: {
    gap: spacing.md,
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
    borderRadius: radius.lg,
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
  priceLine: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: spacing.xs,
    marginTop: 2,
  },
  priceValue: {
    ...typography.base,
    fontWeight: "700",
    color: colors.primary,
  },
  pixTag: {
    ...typography.xs,
    color: colors.mutedForeground,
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
