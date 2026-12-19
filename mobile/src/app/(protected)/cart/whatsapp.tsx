import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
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
import { AuthAlert } from "@/components/auth/AuthAlert";
import { MobileHeader } from "@/components/catalog/MobileHeader";
import { Badge, Button, Card, CardContent } from "@/components/ui";
import { useAppState } from "@/store/AppStateContext";
import { colors, radius, spacing, typography } from "@/theme/tokens";
import { formatCurrency } from "@/utils/format";
import { openWhatsApp } from "@/utils/whatsapp";

type DeliveryMethod = "pickup" | "delivery";
type FlowStep = "form" | "send-error" | "sent";

export default function SendWhatsAppScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ totalPix?: string; couponCode?: string }>();
  const { cartItems, cartTotal, addQuote, clearCart, profile } = useAppState();

  const totalPix = params.totalPix ? Number(params.totalPix) : cartTotal * 0.95;
  const totalUnits = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const [method, setMethod] = useState<DeliveryMethod>("pickup");
  const [step, setStep] = useState<FlowStep>("form");
  const [cep, setCep] = useState("");
  const [address, setAddress] = useState("");
  const [receiver, setReceiver] = useState("");
  const [notes, setNotes] = useState("");

  const [cepError, setCepError] = useState<string | undefined>();
  const [addressError, setAddressError] = useState<string | undefined>();
  const [receiverError, setReceiverError] = useState<string | undefined>();
  const [bannerError, setBannerError] = useState<string | undefined>();
  const [sentCode, setSentCode] = useState("#ORC-2026-042");
  const [lastMessage, setLastMessage] = useState("");

  const buildWhatsAppMessage = () => {
    let text =
      "Olá, sou instalador e gostaria de fechar o seguinte orçamento do APP Limão.Coom:\n\n";
    if (profile.name) {
      text += `*Instalador: ${profile.name}${profile.company ? ` - ${profile.company}` : ""}*\n\n`;
    }
    cartItems.forEach((item) => {
      text += `- ${item.quantity}x ${item.name} (${formatCurrency(item.price)})\n`;
    });
    if (params.couponCode) {
      text += `\n*Cupom Aplicado: ${params.couponCode}*`;
    }
    text += `\n*Recebimento:* ${
      method === "pickup"
        ? "Retirar na Loja Limão"
        : `Entrega na Obra (${address.trim()}, CEP ${cep.trim()} - Recebe: ${receiver.trim()})`
    }`;
    if (notes.trim()) {
      text += `\n*Observação:* ${notes.trim()}`;
    }
    text += `\n*Total no PIX (5% OFF): ${formatCurrency(totalPix)}*`;
    return text;
  };

  const handleSubmit = () => {
    setBannerError(undefined);
    setCepError(undefined);
    setAddressError(undefined);
    setReceiverError(undefined);

    if (method === "delivery") {
      const cepDigits = cep.replace(/\D/g, "");
      if (cepDigits.length !== 8) {
        setCepError("Informe um CEP válido com 8 dígitos (ex.: 01211-000).");
        setBannerError("Confira o CEP da obra antes de enviar o orçamento.");
        return;
      }
      if (!address.trim()) {
        setAddressError("Campo obrigatório: informe rua e número da obra.");
        setBannerError("Informe o endereço completo e o número da obra para entrega.");
        return;
      }
      if (!receiver.trim()) {
        setReceiverError("Campo obrigatório: informe o nome de quem recebe na obra.");
        setBannerError("Informe quem receberá o material na obra para evitar atraso na entrega.");
        return;
      }
      // Simulated express-route error when CEP is 00000000
      if (cepDigits === "00000000") {
        setStep("send-error");
        return;
      }
    }

    const msg = buildWhatsAppMessage();
    setLastMessage(msg);

    const code = addQuote({
      title:
        method === "delivery"
          ? `Entrega Obra (${address.trim().slice(0, 26)})`
          : `Retirada Loja - ${new Date().toLocaleDateString("pt-BR")}`,
      total: totalPix,
      status: "sent",
      itemsCount: cartItems.length,
      items: cartItems.map((i) => ({
        id: i.id,
        sku: i.sku,
        name: i.name,
        quantity: i.quantity,
        price: i.price,
      })),
    });

    setSentCode(code);
    clearCart();
    setStep("sent");
    void openWhatsApp(msg);
  };

  if (step === "send-error") {
    return (
      <SafeAreaView style={styles.safeArea} edges={["top", "bottom", "left", "right"]}>
        <View style={styles.header}>
          <Pressable
            accessibilityRole="button"
            style={styles.iconCircleBtn}
            onPress={() => setStep("form")}
          >
            <Ionicons name="arrow-back" size={20} color={colors.foreground} />
          </Pressable>
          <Text style={styles.headerTitle}>Erro ao enviar pedido</Text>
          <View style={styles.headerSpacer} />
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.errorHero}>
            <View style={styles.errorCircle}>
              <Ionicons name="alert-circle-outline" size={34} color={colors.destructive} />
            </View>
            <Text style={styles.heroTitle}>Não foi possível enviar para entrega</Text>
            <Text style={styles.heroSubtitle}>
              Sem conexão com o WhatsApp da loja ou CEP fora da rota expressa. Seus itens e
              endereço continuam salvos.
            </Text>
          </View>

          <Card>
            <CardContent style={styles.infoBox}>
              <Text style={styles.infoLabel}>Endereço salvo</Text>
              <Text style={styles.infoValue}>
                {address.trim()} · CEP {cep.trim()}
              </Text>
              <Text style={styles.infoPrice}>Total no PIX: {formatCurrency(totalPix)}</Text>
            </CardContent>
          </Card>

          <View style={styles.actions}>
            <Button
              title="Tentar enviar novamente"
              size="lg"
              onPress={() => setStep("form")}
            />
            <Button
              title="Trocar para Retirar na Loja"
              variant="outline"
              onPress={() => {
                setMethod("pickup");
                setStep("form");
              }}
            />
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  if (step === "sent") {
    return (
      <SafeAreaView style={styles.safeArea} edges={["top", "bottom", "left", "right"]}>
        <MobileHeader />

        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.sentHero}>
            <View style={styles.sentCircle}>
              <Ionicons name="checkmark-circle" size={38} color={colors.whatsappForeground} />
            </View>
            <Badge label={sentCode} variant="success" />
            <Text style={styles.heroTitle}>
              {method === "delivery"
                ? "Pedido com entrega enviado!"
                : "Orçamento enviado para a Limão!"}
            </Text>
            <Text style={styles.heroSubtitle}>
              {method === "delivery"
                ? "O vendedor confirmará o frete, o prazo de entrega na obra e a chave PIX pelo WhatsApp."
                : "Um consultor confirmará o estoque e enviará a chave PIX no seu WhatsApp."}
            </Text>
          </View>

          <Card>
            <CardContent style={styles.summaryRows}>
              {method === "delivery" ? (
                <>
                  <View style={styles.summaryRow}>
                    <Text style={styles.summaryLabel}>Endereço</Text>
                    <Text style={styles.summaryValue}>{address.trim()}</Text>
                  </View>
                  <View style={styles.summaryRow}>
                    <Text style={styles.summaryLabel}>Recebe na obra</Text>
                    <Text style={styles.summaryValue}>{receiver.trim()}</Text>
                  </View>
                </>
              ) : (
                <>
                  <View style={styles.summaryRow}>
                    <Text style={styles.summaryLabel}>Equipamentos</Text>
                    <Text style={styles.summaryValue}>
                      {cartItems.length || 1} itens ({totalUnits || 1} un)
                    </Text>
                  </View>
                  <View style={styles.summaryRow}>
                    <Text style={styles.summaryLabel}>Recebimento</Text>
                    <Text style={styles.summaryValue}>Retirar na Loja Limão</Text>
                  </View>
                </>
              )}
              <View style={styles.divider} />
              <View style={styles.summaryRow}>
                <Text style={styles.finalLabel}>Total no PIX</Text>
                <Text style={styles.finalValue}>{formatCurrency(totalPix)}</Text>
              </View>
            </CardContent>
          </Card>

          <View style={styles.actions}>
            <Button
              title="Reabrir conversa no WhatsApp"
              variant="whatsapp"
              size="lg"
              onPress={() => void openWhatsApp(lastMessage)}
            />
            <Button
              title="Ver em Meus Orçamentos"
              variant="outline"
              onPress={() => router.replace("/(protected)/quotes")}
            />
            <Button
              title="Voltar ao Catálogo"
              variant="ghost"
              onPress={() => router.replace("/(protected)/home")}
            />
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom", "left", "right"]}>
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          style={styles.iconCircleBtn}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={20} color={colors.foreground} />
        </Pressable>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Enviar no WhatsApp</Text>
          <Text style={styles.headerSubtitle}>
            {cartItems.length} itens · {formatCurrency(totalPix)} no PIX
          </Text>
        </View>
        <View style={styles.headerSpacer} />
      </View>

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.section}>
            <Text style={styles.sectionLabel}>Como deseja receber?</Text>
            <View style={styles.methodGrid}>
              <Pressable
                accessibilityRole="button"
                onPress={() => {
                  setMethod("pickup");
                  setBannerError(undefined);
                }}
                style={[styles.methodBtn, method === "pickup" ? styles.methodBtnActive : null]}
              >
                <Ionicons
                  name="storefront-outline"
                  size={20}
                  color={method === "pickup" ? colors.primary : colors.mutedForeground}
                />
                <Text
                  style={[
                    styles.methodText,
                    method === "pickup" ? styles.methodTextActive : null,
                  ]}
                >
                  Retirar na Loja
                </Text>
              </Pressable>

              <Pressable
                accessibilityRole="button"
                onPress={() => {
                  setMethod("delivery");
                  setBannerError(undefined);
                }}
                style={[styles.methodBtn, method === "delivery" ? styles.methodBtnActive : null]}
              >
                <Ionicons
                  name="car-outline"
                  size={20}
                  color={method === "delivery" ? colors.primary : colors.mutedForeground}
                />
                <Text
                  style={[
                    styles.methodText,
                    method === "delivery" ? styles.methodTextActive : null,
                  ]}
                >
                  Entrega na Obra
                </Text>
              </Pressable>
            </View>
          </View>

          {bannerError ? <AuthAlert variant="error" message={bannerError} /> : null}

          {method === "delivery" ? (
            <View style={styles.form}>
              <View style={styles.fieldGroup}>
                <Text style={styles.label}>CEP da obra</Text>
                <TextInput
                  style={[styles.input, cepError ? styles.inputError : null]}
                  placeholder="01211-000"
                  placeholderTextColor={colors.mutedForeground}
                  value={cep}
                  onChangeText={(text) => {
                    setCep(text);
                    if (cepError) setCepError(undefined);
                  }}
                  keyboardType="number-pad"
                  maxLength={9}
                />
                {cepError ? <Text style={styles.errorText}>{cepError}</Text> : null}
              </View>

              <View style={styles.fieldGroup}>
                <Text style={styles.label}>Endereço e número</Text>
                <TextInput
                  style={[styles.input, addressError ? styles.inputError : null]}
                  placeholder="Rua Santa Ifigênia, 420"
                  placeholderTextColor={colors.mutedForeground}
                  value={address}
                  onChangeText={(text) => {
                    setAddress(text);
                    if (addressError) setAddressError(undefined);
                  }}
                />
                {addressError ? <Text style={styles.errorText}>{addressError}</Text> : null}
              </View>

              <View style={styles.fieldGroup}>
                <Text style={styles.label}>Quem recebe na obra</Text>
                <TextInput
                  style={[styles.input, receiverError ? styles.inputError : null]}
                  placeholder="Nome do responsável"
                  placeholderTextColor={colors.mutedForeground}
                  value={receiver}
                  onChangeText={(text) => {
                    setReceiver(text);
                    if (receiverError) setReceiverError(undefined);
                  }}
                />
                {receiverError ? <Text style={styles.errorText}>{receiverError}</Text> : null}
              </View>
            </View>
          ) : null}

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Observação para o vendedor (opcional)</Text>
            <TextInput
              style={[styles.input, styles.notesInput]}
              placeholder="Ex.: precisa entregar antes das 14h ou separar bobina"
              placeholderTextColor={colors.mutedForeground}
              value={notes}
              onChangeText={setNotes}
              multiline
            />
          </View>

          <Card>
            <CardContent style={styles.summaryRows}>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>
                  {cartItems.length} itens no orçamento
                </Text>
                <Text style={styles.summaryDiscount}>
                  {method === "delivery"
                    ? "Frete a combinar no WhatsApp"
                    : "Desconto PIX (5%) aplicado"}
                </Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.summaryRow}>
                <Text style={styles.finalLabel}>Total no PIX</Text>
                <Text style={styles.finalValue}>{formatCurrency(totalPix)}</Text>
              </View>
            </CardContent>
          </Card>

          <Button
            title="Abrir no WhatsApp da Limão"
            variant="whatsapp"
            size="lg"
            onPress={handleSubmit}
          />
          <Text style={styles.footerNote}>
            {method === "delivery"
              ? "O vendedor confirmará o prazo e o valor do frete."
              : "Estoque e pagamento serão confirmados pelo vendedor."}
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  flex: {
    flex: 1,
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
  headerCenter: {
    flex: 1,
    alignItems: "center",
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
  headerSpacer: {
    width: 42,
  },
  scrollContent: {
    padding: spacing.lg,
    gap: spacing.lg,
    paddingBottom: spacing.xl,
  },
  section: {
    gap: spacing.sm,
  },
  sectionLabel: {
    ...typography.sm,
    fontWeight: "700",
    color: colors.foreground,
  },
  methodGrid: {
    flexDirection: "row",
    gap: spacing.sm,
  },
  methodBtn: {
    flex: 1,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.secondary,
    alignItems: "center",
    gap: spacing.xs,
  },
  methodBtnActive: {
    backgroundColor: colors.accent,
    borderColor: colors.primary,
    borderWidth: 2,
  },
  methodText: {
    ...typography.xs,
    fontWeight: "600",
    color: colors.foreground,
  },
  methodTextActive: {
    color: colors.primary,
    fontWeight: "700",
  },
  form: {
    gap: spacing.md,
  },
  fieldGroup: {
    gap: spacing.xs,
  },
  label: {
    ...typography.sm,
    fontWeight: "600",
    color: colors.foreground,
  },
  input: {
    height: 48,
    borderRadius: radius.lg,
    backgroundColor: colors.secondary,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    ...typography.base,
    color: colors.foreground,
  },
  notesInput: {
    height: 84,
    paddingTop: spacing.sm,
    textAlignVertical: "top",
  },
  inputError: {
    borderWidth: 2,
    borderColor: colors.destructive,
    backgroundColor: "#fef2f2",
  },
  errorText: {
    ...typography.xs,
    color: colors.destructive,
    fontWeight: "500",
  },
  summaryRows: {
    gap: spacing.sm,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: spacing.sm,
  },
  summaryLabel: {
    ...typography.xs,
    color: colors.mutedForeground,
  },
  summaryValue: {
    ...typography.xs,
    fontWeight: "600",
    color: colors.foreground,
    textAlign: "right",
    flex: 1,
  },
  summaryDiscount: {
    ...typography.xs,
    fontWeight: "600",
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
  footerNote: {
    ...typography.xs,
    color: colors.mutedForeground,
    textAlign: "center",
  },
  sentHero: {
    alignItems: "center",
    gap: spacing.sm,
    paddingVertical: spacing.md,
  },
  sentCircle: {
    width: 68,
    height: 68,
    borderRadius: radius.full,
    backgroundColor: colors.whatsapp,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.xs,
  },
  errorHero: {
    alignItems: "center",
    gap: spacing.sm,
    paddingVertical: spacing.md,
  },
  errorCircle: {
    width: 68,
    height: 68,
    borderRadius: radius.full,
    backgroundColor: "#fef2f2",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.xs,
  },
  heroTitle: {
    ...typography.xl,
    fontWeight: "700",
    color: colors.foreground,
    textAlign: "center",
  },
  heroSubtitle: {
    ...typography.sm,
    color: colors.mutedForeground,
    textAlign: "center",
  },
  infoBox: {
    gap: spacing.xs,
  },
  infoLabel: {
    ...typography.xs,
    color: colors.mutedForeground,
    fontWeight: "600",
  },
  infoValue: {
    ...typography.sm,
    fontWeight: "600",
    color: colors.foreground,
  },
  infoPrice: {
    ...typography.base,
    fontWeight: "700",
    color: colors.primary,
    marginTop: spacing.xs,
  },
  actions: {
    gap: spacing.sm,
  },
});
