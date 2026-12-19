import { useMemo, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { MobileHeader } from "@/components/catalog/MobileHeader";
import { Badge, Button, Card, CardContent } from "@/components/ui";
import { useAppState } from "@/store/AppStateContext";
import { colors, radius, spacing, typography } from "@/theme/tokens";
import { formatCurrency } from "@/utils/format";

type QuoteFilter = "all" | "sent" | "draft";

export default function QuotesListScreen() {
  const router = useRouter();
  const { quotes } = useAppState();
  const [filter, setFilter] = useState<QuoteFilter>("all");

  const sentCount = quotes.filter((q) => q.status === "sent").length;
  const draftCount = quotes.filter((q) => q.status === "draft").length;

  const filteredQuotes = useMemo(() => {
    if (filter === "all") return quotes;
    return quotes.filter((q) => q.status === filter);
  }, [quotes, filter]);

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <MobileHeader />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.headerRow}>
          <View style={styles.headerText}>
            <Text style={styles.title}>Meus Orçamentos</Text>
            <Text style={styles.subtitle}>Cotações e rascunhos por obra.</Text>
          </View>
          <Button
            title="Novo"
            size="sm"
            onPress={() => router.push("/(protected)/quotes/add-items")}
          />
        </View>

        {/* Filter Pills */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.pillsRow}
        >
          <Pressable
            onPress={() => setFilter("all")}
            style={[styles.pill, filter === "all" ? styles.pillActive : null]}
          >
            <Text style={[styles.pillText, filter === "all" ? styles.pillTextActive : null]}>
              Todos ({quotes.length})
            </Text>
          </Pressable>
          <Pressable
            onPress={() => setFilter("sent")}
            style={[styles.pill, filter === "sent" ? styles.pillActive : null]}
          >
            <Text style={[styles.pillText, filter === "sent" ? styles.pillTextActive : null]}>
              Enviados ({sentCount})
            </Text>
          </Pressable>
          <Pressable
            onPress={() => setFilter("draft")}
            style={[styles.pill, filter === "draft" ? styles.pillActive : null]}
          >
            <Text style={[styles.pillText, filter === "draft" ? styles.pillTextActive : null]}>
              Rascunhos ({draftCount})
            </Text>
          </Pressable>
        </ScrollView>

        {/* Quotes List */}
        {filteredQuotes.length === 0 ? (
          <Card>
            <CardContent style={styles.emptyBox}>
              <Ionicons name="document-text-outline" size={28} color={colors.mutedForeground} />
              <Text style={styles.emptyText}>Nenhum orçamento nesta categoria.</Text>
              <Button
                title="Criar novo orçamento"
                size="sm"
                onPress={() => router.push("/(protected)/quotes/add-items")}
              />
            </CardContent>
          </Card>
        ) : (
          <View style={styles.list}>
            {filteredQuotes.map((quote) => (
              <Pressable
                key={quote.id}
                onPress={() =>
                  router.push({
                    pathname: "/(protected)/quotes/[id]",
                    params: { id: quote.id },
                  })
                }
              >
                <Card>
                  <CardContent style={styles.quoteCard}>
                    <View style={styles.quoteTop}>
                      <Text style={styles.quoteCode}>{quote.code}</Text>
                      <Badge
                        label={quote.status === "sent" ? "Enviado Wpp" : "Rascunho"}
                        variant={quote.status === "sent" ? "success" : "secondary"}
                      />
                    </View>
                    <Text style={styles.quoteTitle}>{quote.title}</Text>
                    <View style={styles.quoteBottom}>
                      <Text style={styles.quoteMeta}>
                        {quote.itemsCount} itens • {quote.createdAt}
                      </Text>
                      <Text style={styles.quoteTotal}>{formatCurrency(quote.total)}</Text>
                    </View>
                  </CardContent>
                </Card>
              </Pressable>
            ))}
          </View>
        )}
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
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.md,
  },
  headerText: {
    flex: 1,
    gap: 2,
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
  pillsRow: {
    gap: spacing.sm,
  },
  pill: {
    minHeight: 38,
    paddingHorizontal: spacing.md,
    borderRadius: radius.full,
    backgroundColor: colors.secondary,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  pillActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  pillText: {
    ...typography.xs,
    fontWeight: "600",
    color: colors.foreground,
  },
  pillTextActive: {
    color: colors.primaryForeground,
  },
  emptyBox: {
    alignItems: "center",
    gap: spacing.sm,
    paddingVertical: spacing.lg,
  },
  emptyText: {
    ...typography.sm,
    color: colors.mutedForeground,
  },
  list: {
    gap: spacing.md,
  },
  quoteCard: {
    gap: spacing.xs,
  },
  quoteTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  quoteCode: {
    ...typography.xs,
    fontWeight: "700",
    color: colors.mutedForeground,
  },
  quoteTitle: {
    ...typography.base,
    fontWeight: "700",
    color: colors.foreground,
  },
  quoteBottom: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: spacing.xs,
    paddingTop: spacing.xs,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  quoteMeta: {
    ...typography.xs,
    color: colors.mutedForeground,
  },
  quoteTotal: {
    ...typography.base,
    fontWeight: "800",
    color: colors.primary,
  },
});
