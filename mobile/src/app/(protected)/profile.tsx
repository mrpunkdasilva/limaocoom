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
  CardHeader,
  CardTitle,
  Input,
} from "@/components/ui";
import { t } from "@/i18n";
import { useAppState } from "@/store/AppStateContext";
import { colors, radius, spacing, typography } from "@/theme/tokens";
import { formatCurrency } from "@/utils/format";

export default function ProfileScreen() {
  const router = useRouter();
  const { profile, updateProfile, quotes, deleteQuote } = useAppState();
  const [isEditing, setIsEditing] = useState(false);

  const [name, setName] = useState(profile.name);
  const [company, setCompany] = useState(profile.company);
  const [phone, setPhone] = useState(profile.phone);
  const [email, setEmail] = useState(profile.email);
  const [cnpj, setCnpj] = useState(profile.cnpj);

  const handleStartEdit = () => {
    setName(profile.name);
    setCompany(profile.company);
    setPhone(profile.phone);
    setEmail(profile.email);
    setCnpj(profile.cnpj);
    setIsEditing(true);
  };

  const handleSave = () => {
    updateProfile({
      ...profile,
      name: name.trim() || profile.name,
      company: company.trim() || profile.company,
      phone: phone.trim() || profile.phone,
      email: email.trim() || profile.email,
      cnpj: cnpj.trim() || profile.cnpj,
    });
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
        <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
          <Card>
            <CardHeader>
              <CardTitle>{t("profile.edit")}</CardTitle>
              <CardDescription>{t("home.subtitle")}</CardDescription>
            </CardHeader>
            <CardContent style={styles.form}>
              <Input label={t("common.name")} value={name} onChangeText={setName} />
              <Input label={t("common.company")} value={company} onChangeText={setCompany} />
              <Input label={t("common.phone")} value={phone} onChangeText={setPhone} />
              <Input label={t("common.cnpj")} value={cnpj} onChangeText={setCnpj} />
              <Input
                label={t("common.email")}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
              <View style={styles.editActions}>
                <Button title={t("common.save")} onPress={handleSave} />
                <Button
                  title={t("common.cancel")}
                  variant="outline"
                  onPress={() => setIsEditing(false)}
                />
              </View>
            </CardContent>
          </Card>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Profile Header Card */}
        <Card>
          <CardContent style={styles.profileHeader}>
            <View style={styles.avatar}>
              <Ionicons name="person" size={28} color={colors.primary} />
            </View>
            <View style={styles.profileHeaderInfo}>
              <Badge
                label={profile.role === "admin" ? t("profile.admin") : t("profile.installer")}
                variant="success"
              />
              <Text style={styles.profileName}>{profile.name}</Text>
              <Text style={styles.profileCompany}>{profile.company}</Text>
            </View>
          </CardContent>
        </Card>

        {/* Installer Data */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionLabel}>Dados do Instalador</Text>
            <View style={styles.headerButtons}>
              <Pressable style={styles.iconActionBtn} onPress={handleStartEdit}>
                <Ionicons name="create-outline" size={16} color={colors.primary} />
                <Text style={styles.editText}>{t("common.edit")}</Text>
              </Pressable>
              <Pressable
                style={styles.iconActionBtn}
                onPress={() => router.replace("/(auth)/login")}
              >
                <Ionicons name="log-out-outline" size={16} color={colors.destructive} />
                <Text style={styles.logoutText}>Sair</Text>
              </Pressable>
            </View>
          </View>

          <Card>
            <CardContent style={styles.infoList}>
              <View style={styles.infoRow}>
                <View style={styles.infoIconLabel}>
                  <Ionicons name="business-outline" size={16} color={colors.mutedForeground} />
                  <Text style={styles.infoKey}>{t("common.company")}</Text>
                </View>
                <Text style={styles.infoValue}>{profile.company}</Text>
              </View>
              <View style={styles.infoRow}>
                <View style={styles.infoIconLabel}>
                  <Ionicons name="call-outline" size={16} color={colors.mutedForeground} />
                  <Text style={styles.infoKey}>{t("common.phone")}</Text>
                </View>
                <Text style={styles.infoValue}>{profile.phone}</Text>
              </View>
              <View style={styles.infoRow}>
                <View style={styles.infoIconLabel}>
                  <Ionicons name="document-text-outline" size={16} color={colors.mutedForeground} />
                  <Text style={styles.infoKey}>{t("common.cnpj")}</Text>
                </View>
                <Text style={styles.infoValue}>{profile.cnpj}</Text>
              </View>
              <View style={styles.infoRow}>
                <View style={styles.infoIconLabel}>
                  <Ionicons name="mail-outline" size={16} color={colors.mutedForeground} />
                  <Text style={styles.infoKey}>{t("common.email")}</Text>
                </View>
                <Text style={styles.infoValue}>{profile.email}</Text>
              </View>
            </CardContent>
          </Card>
        </View>

        {/* Quotes History */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>
            Histórico de Orçamentos ({quotes.length})
          </Text>

          {quotes.length === 0 ? (
            <Card>
              <CardContent>
                <Text style={styles.emptyText}>Nenhum orçamento salvo no histórico ainda.</Text>
              </CardContent>
            </Card>
          ) : (
            <View style={styles.quotesList}>
              {quotes.map((quote) => (
                <Card key={quote.id}>
                  <CardContent style={styles.quoteCardContent}>
                    <View style={styles.quoteTopRow}>
                      <View style={styles.quoteTitleBox}>
                        <View style={styles.quoteTitleRow}>
                          <Ionicons name="document-attach-outline" size={16} color={colors.primary} />
                          <Text style={styles.quoteTitle}>{quote.title}</Text>
                        </View>
                        <Text style={styles.quoteDate}>Gerado em {quote.createdAt}</Text>
                      </View>
                      <Badge
                        label={quote.status === "sent" ? "Enviado Wpp" : "Rascunho"}
                        variant={quote.status === "sent" ? "success" : "secondary"}
                      />
                    </View>

                    <View style={styles.quoteItemsBox}>
                      {quote.items.map((item, idx) => (
                        <View key={`${quote.id}-${idx}`} style={styles.quoteItemRow}>
                          <Text style={styles.quoteItemName} numberOfLines={1}>
                            {item.quantity}x {item.name}
                          </Text>
                          <Text style={styles.quoteItemPrice}>
                            {formatCurrency(item.price * item.quantity)}
                          </Text>
                        </View>
                      ))}
                    </View>

                    <View style={styles.quoteFooter}>
                      <Text style={styles.quoteTotal}>{formatCurrency(quote.total)}</Text>
                      <Pressable
                        style={styles.iconActionBtn}
                        onPress={() => deleteQuote(quote.id)}
                      >
                        <Ionicons name="trash-outline" size={16} color={colors.destructive} />
                        <Text style={styles.logoutText}>{t("common.delete")}</Text>
                      </Pressable>
                    </View>
                  </CardContent>
                </Card>
              ))}
            </View>
          )}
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
    gap: spacing.xl,
    paddingBottom: spacing.xl,
  },
  form: {
    gap: spacing.md,
  },
  editActions: {
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  profileHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: radius.full,
    backgroundColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
  },
  profileHeaderInfo: {
    flex: 1,
    gap: spacing.xs,
  },
  profileName: {
    ...typography.lg,
    fontWeight: "700",
    color: colors.foreground,
  },
  profileCompany: {
    ...typography.sm,
    color: colors.mutedForeground,
  },
  section: {
    gap: spacing.md,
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
  headerButtons: {
    flexDirection: "row",
    gap: spacing.md,
  },
  iconActionBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingVertical: spacing.xs,
  },
  editText: {
    ...typography.xs,
    fontWeight: "600",
    color: colors.primary,
  },
  logoutText: {
    ...typography.xs,
    fontWeight: "600",
    color: colors.destructive,
  },
  infoList: {
    gap: spacing.sm,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingBottom: spacing.xs,
  },
  infoIconLabel: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
  },
  infoKey: {
    ...typography.xs,
    fontWeight: "600",
    color: colors.mutedForeground,
  },
  infoValue: {
    ...typography.xs,
    fontWeight: "600",
    color: colors.foreground,
    textAlign: "right",
    flex: 1,
  },
  emptyText: {
    ...typography.sm,
    color: colors.mutedForeground,
    textAlign: "center",
    paddingVertical: spacing.md,
  },
  quotesList: {
    gap: spacing.md,
  },
  quoteCardContent: {
    gap: spacing.md,
  },
  quoteTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: spacing.sm,
  },
  quoteTitleBox: {
    flex: 1,
    gap: 2,
  },
  quoteTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
  },
  quoteTitle: {
    ...typography.base,
    fontWeight: "700",
    color: colors.foreground,
    flex: 1,
  },
  quoteDate: {
    ...typography.xs,
    color: colors.mutedForeground,
  },
  quoteItemsBox: {
    backgroundColor: colors.accent,
    borderRadius: radius.lg,
    padding: spacing.sm,
    gap: spacing.xs,
  },
  quoteItemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: spacing.sm,
  },
  quoteItemName: {
    ...typography.xs,
    color: colors.foreground,
    flex: 1,
  },
  quoteItemPrice: {
    ...typography.xs,
    fontWeight: "600",
    color: colors.mutedForeground,
  },
  quoteFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.sm,
  },
  quoteTotal: {
    ...typography.base,
    fontWeight: "800",
    color: colors.primary,
  },
});
