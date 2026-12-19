import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui";
import { PROJECT_KITS, type ProjectKit } from "@/data/mockKits";
import { t } from "@/i18n";
import { useAppState } from "@/store/AppStateContext";
import { colors, radius, spacing, typography } from "@/theme/tokens";
import { formatCurrency } from "@/utils/format";

const KIT_ICON_MAP: Record<string, "git-network-outline" | "wifi-outline" | "tv-outline"> = {
  k1: "git-network-outline",
  k2: "wifi-outline",
  k3: "tv-outline",
};

export default function KitsScreen() {
  const router = useRouter();
  const { products, cartCount, addToCart } = useAppState();
  const [addedKitId, setAddedKitId] = useState<string | null>(null);

  const handleAddKit = (kit: ProjectKit) => {
    kit.items.forEach((kitItem) => {
      const product = products.find((p) => p.id === kitItem.productId);
      if (product) {
        addToCart(product, kitItem.quantity);
      }
    });

    setAddedKitId(kit.id);
    setTimeout(() => {
      setAddedKitId((prev) => (prev === kit.id ? null : prev));
    }, 2200);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.titleRow}>
            <Ionicons name="layers" size={22} color={colors.primary} />
            <Text style={styles.title}>{t("kits.title")}</Text>
          </View>
          <Text style={styles.subtitle}>
            Combos prontos com 5% de desconto no PIX. Veja os itens ou adicione direto ao orçamento.
          </Text>
        </View>

        {addedKitId ? (
          <View style={styles.addedBanner}>
            <View style={styles.addedBannerLeft}>
              <Ionicons name="checkmark-circle" size={18} color={colors.primaryForeground} />
              <Text style={styles.addedBannerText}>Kit adicionado ao orçamento</Text>
            </View>
            <Pressable onPress={() => router.push("/(protected)/cart")}>
              <Text style={styles.addedBannerAction}>Ver itens ({cartCount})</Text>
            </Pressable>
          </View>
        ) : null}

        <View style={styles.kitsList}>
          {PROJECT_KITS.map((kit) => {
            const rawTotal = kit.items.reduce((acc, item) => {
              const prod = products.find((p) => p.id === item.productId);
              return acc + (prod ? prod.price * item.quantity : 0);
            }, 0);
            const pixTotal = rawTotal * (1 - kit.discountPercentage / 100);
            const totalItemsCount = kit.items.reduce((sum, item) => sum + item.quantity, 0);
            const isAdded = addedKitId === kit.id;
            const iconName = KIT_ICON_MAP[kit.id] ?? "layers-outline";

            return (
              <Card key={kit.id}>
                <CardHeader>
                  <View style={styles.cardHeaderTop}>
                    <View style={styles.cardHeaderText}>
                      <Badge label={kit.badge} variant="success" />
                      <CardTitle>{kit.title}</CardTitle>
                    </View>
                    <View style={styles.kitIconBox}>
                      <Ionicons name={iconName} size={22} color={colors.primary} />
                    </View>
                  </View>
                  <CardDescription>{kit.subtitle}</CardDescription>
                </CardHeader>

                <CardContent style={styles.metaRow}>
                  <Text style={styles.metaText}>
                    {totalItemsCount} itens • {kit.discountPercentage}% OFF
                  </Text>
                  <Text style={styles.totalValue}>{formatCurrency(pixTotal)}</Text>
                </CardContent>

                <CardFooter style={styles.footerButtons}>
                  <Button
                    title="Ver itens"
                    variant="outline"
                    style={styles.halfBtn}
                    onPress={() =>
                      router.push({
                        pathname: "/(protected)/kits/[id]",
                        params: { id: kit.id },
                      })
                    }
                  />
                  <Button
                    title={isAdded ? t("common.added") : t("common.add")}
                    variant={isAdded ? "secondary" : "primary"}
                    style={styles.halfBtn}
                    onPress={() => handleAddKit(kit)}
                  />
                </CardFooter>
              </Card>
            );
          })}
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
  scrollContent: {
    padding: spacing.lg,
    gap: spacing.lg,
    paddingBottom: spacing.xl,
  },
  header: {
    gap: spacing.xs,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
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
  addedBanner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: colors.foreground,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
  },
  addedBannerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
  },
  addedBannerText: {
    ...typography.xs,
    fontWeight: "600",
    color: colors.primaryForeground,
  },
  addedBannerAction: {
    ...typography.xs,
    fontWeight: "700",
    color: colors.primary,
  },
  kitsList: {
    gap: spacing.md,
  },
  cardHeaderTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: spacing.md,
  },
  cardHeaderText: {
    flex: 1,
    gap: spacing.xs,
  },
  kitIconBox: {
    width: 44,
    height: 44,
    borderRadius: radius.lg,
    backgroundColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
  },
  metaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.md,
  },
  metaText: {
    ...typography.xs,
    fontWeight: "600",
    color: colors.mutedForeground,
  },
  totalValue: {
    ...typography.xl,
    fontWeight: "800",
    color: colors.primary,
  },
  footerButtons: {
    flexDirection: "row",
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  halfBtn: {
    flex: 1,
  },
});
