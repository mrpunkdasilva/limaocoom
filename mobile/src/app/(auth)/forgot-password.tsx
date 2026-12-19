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
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { AuthAlert } from "@/components/auth/AuthAlert";
import { AuthHeader } from "@/components/auth/AuthHeader";
import { Button } from "@/components/ui";
import { colors, radius, spacing, typography } from "@/theme/tokens";
import { openWhatsApp } from "@/utils/whatsapp";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [hasError, setHasError] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSendLink = () => {
    const trimmed = email.trim().toLowerCase();
    // Mock rule: invalid email or email containing "erro" triggers the error state
    if (!EMAIL_REGEX.test(trimmed) || trimmed.includes("erro")) {
      setHasError(true);
      setSent(false);
      return;
    }

    setHasError(false);
    setSent(true);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom", "left", "right"]}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <AuthHeader />

          {sent ? (
            <View style={styles.successMain}>
              <View style={styles.successHero}>
                <View style={styles.successCircle}>
                  <Ionicons name="mail-open-outline" size={32} color={colors.primary} />
                </View>
                <Text style={styles.successTitle}>Link enviado!</Text>
                <Text style={styles.successSubtitle}>
                  Enviamos as instruções de redefinição de senha para{" "}
                  <Text style={styles.bold}>{email.trim()}</Text>.
                </Text>
              </View>

              <AuthAlert
                variant="success"
                iconName="time-outline"
                message="O link de segurança expira em 30 minutos. Caso não encontre, verifique sua pasta de spam."
              />

              <View style={styles.actions}>
                <Button
                  title="Voltar para o login"
                  size="lg"
                  onPress={() => router.replace("/(auth)/login")}
                />
                <Button
                  title="Reenviar e-mail"
                  variant="outline"
                  onPress={() => setSent(false)}
                />
              </View>
            </View>
          ) : (
            <View style={styles.main}>
              <View style={styles.headingGroup}>
                <Text style={styles.title}>Recuperar senha</Text>
                <Text style={styles.subtitle}>
                  Informe seu e-mail para receber o link de redefinição
                </Text>
              </View>

              {hasError ? (
                <AuthAlert
                  variant="error"
                  title="E-mail não encontrado"
                  message="Não localizamos uma conta de parceiro vinculada a este endereço. Confira a digitação ou faça seu cadastro."
                />
              ) : null}

              <View style={styles.form}>
                <View style={styles.fieldGroup}>
                  <Text style={styles.label}>E-mail</Text>
                  <View style={[styles.inputWrapper, hasError ? styles.inputError : null]}>
                    <Ionicons
                      name="mail-outline"
                      size={18}
                      color={hasError ? colors.destructive : colors.mutedForeground}
                      style={styles.leftIcon}
                    />
                    <TextInput
                      style={styles.input}
                      placeholder="seu@email.com"
                      placeholderTextColor={colors.mutedForeground}
                      value={email}
                      onChangeText={(text) => {
                        setEmail(text);
                        if (hasError) setHasError(false);
                      }}
                      keyboardType="email-address"
                      autoCapitalize="none"
                      autoCorrect={false}
                    />
                  </View>
                  {hasError ? (
                    <Text style={styles.errorText}>
                      Verifique se o e-mail está correto ou tente outro endereço.
                    </Text>
                  ) : null}
                </View>

                <Button
                  title={hasError ? "Tentar novamente" : "Enviar link"}
                  size="lg"
                  onPress={handleSendLink}
                  style={styles.submitButton}
                />

                {hasError ? (
                  <Button
                    title="Criar conta de parceiro"
                    variant="outline"
                    onPress={() => router.push("/(auth)/register")}
                  />
                ) : null}
              </View>
            </View>
          )}

          {/* Footer */}
          <View style={styles.footer}>
            {sent ? (
              <>
                <Text style={styles.footerText}>Precisa de ajuda? </Text>
                <Pressable
                  onPress={() =>
                    void openWhatsApp(
                      "Olá! Preciso de ajuda para recuperar o acesso à minha conta no Limão.Coom."
                    )
                  }
                >
                  <Text style={styles.footerLink}>Suporte Limão</Text>
                </Pressable>
              </>
            ) : (
              <>
                <Text style={styles.footerText}>Lembrou sua senha? </Text>
                <Pressable onPress={() => router.replace("/(auth)/login")}>
                  <Text style={styles.footerLink}>Entrar</Text>
                </Pressable>
              </>
            )}
          </View>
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
  scrollContent: {
    flexGrow: 1,
    justifyContent: "space-between",
    padding: spacing.lg,
    gap: spacing.xl,
  },
  main: {
    flex: 1,
    paddingTop: spacing.xl,
    gap: spacing.xl,
  },
  headingGroup: {
    gap: spacing.xs,
  },
  title: {
    ...typography["2xl"],
    fontWeight: "700",
    color: colors.foreground,
  },
  subtitle: {
    ...typography.sm,
    color: colors.mutedForeground,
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
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    height: 48,
    borderRadius: radius.lg,
    backgroundColor: colors.secondary,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
  },
  inputError: {
    borderWidth: 2,
    borderColor: colors.destructive,
    backgroundColor: "#fef2f2",
  },
  leftIcon: {
    marginRight: spacing.sm,
  },
  input: {
    flex: 1,
    height: "100%",
    ...typography.base,
    color: colors.foreground,
  },
  errorText: {
    ...typography.xs,
    color: colors.destructive,
    fontWeight: "500",
  },
  submitButton: {
    marginTop: spacing.xs,
    height: 48,
  },
  successMain: {
    gap: spacing.xl,
    marginVertical: "auto",
  },
  successHero: {
    alignItems: "center",
    gap: spacing.sm,
  },
  successCircle: {
    width: 64,
    height: 64,
    borderRadius: radius.full,
    backgroundColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.xs,
  },
  successTitle: {
    ...typography["2xl"],
    fontWeight: "700",
    color: colors.foreground,
    textAlign: "center",
  },
  successSubtitle: {
    ...typography.sm,
    color: colors.mutedForeground,
    textAlign: "center",
  },
  bold: {
    fontWeight: "700",
    color: colors.foreground,
  },
  actions: {
    gap: spacing.sm,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingTop: spacing.sm,
  },
  footerText: {
    ...typography.sm,
    color: colors.mutedForeground,
  },
  footerLink: {
    ...typography.sm,
    fontWeight: "700",
    color: colors.primary,
  },
});
