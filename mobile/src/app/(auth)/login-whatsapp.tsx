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
import { useAppState } from "@/store/AppStateContext";
import { colors, radius, spacing, typography } from "@/theme/tokens";

type WhatsAppStep = "phone" | "otp" | "success";

export default function LoginWhatsAppScreen() {
  const router = useRouter();
  const { profile, updateProfile } = useAppState();

  const [step, setStep] = useState<WhatsAppStep>("phone");
  const [phone, setPhone] = useState(profile.phone || "(11) 98420-3110");
  const [phoneError, setPhoneError] = useState<string | undefined>();
  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState(false);
  const [attemptsLeft, setAttemptsLeft] = useState(2);

  const handleSendCode = () => {
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10) {
      setPhoneError("Informe um número de WhatsApp válido com DDD.");
      return;
    }
    setPhoneError(undefined);
    setOtp("");
    setOtpError(false);
    setAttemptsLeft(2);
    setStep("otp");
  };

  const handleConfirmOtp = () => {
    const cleanOtp = otp.trim();
    // Mock rule: 6 digits and not "000000" / "482910" succeeds; otherwise triggers error state
    if (cleanOtp.length !== 6 || cleanOtp === "000000" || cleanOtp === "482910") {
      setOtpError(true);
      setAttemptsLeft((prev) => Math.max(0, prev - 1));
      return;
    }

    setOtpError(false);
    updateProfile({
      ...profile,
      phone: phone.trim(),
    });
    setStep("success");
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

          {step === "success" ? (
            <View style={styles.successMain}>
              <View style={styles.successHero}>
                <View style={styles.successCircle}>
                  <Ionicons name="shield-checkmark" size={32} color={colors.whatsappForeground} />
                </View>
                <Text style={styles.successTitle}>WhatsApp verificado!</Text>
                <Text style={styles.successSubtitle}>
                  Acesso liberado para <Text style={styles.bold}>{profile.name}</Text> (
                  {profile.company}).
                </Text>
              </View>

              <AuthAlert
                variant="success"
                message="Tabela B2B de instalador e 5% OFF no PIX já estão ativos para sua conta."
              />

              <View style={styles.successActions}>
                <Button
                  title="Entrar no Catálogo"
                  size="lg"
                  onPress={() => router.replace("/(protected)/home")}
                />
                <Button
                  title="Ver meu perfil"
                  variant="outline"
                  onPress={() => router.replace("/(protected)/profile")}
                />
              </View>
            </View>
          ) : (
            <View style={styles.main}>
              <View style={styles.headingGroup}>
                <Text style={styles.title}>Entrar com WhatsApp</Text>
                <Text style={styles.subtitle}>
                  {step === "phone"
                    ? "Receba um código de acesso direto no seu WhatsApp"
                    : `Código enviado para ${phone}`}
                </Text>
              </View>

              {step === "phone" ? (
                <View style={styles.form}>
                  <View style={styles.fieldGroup}>
                    <Text style={styles.label}>WhatsApp</Text>
                    <View style={[styles.inputWrapper, phoneError ? styles.inputError : null]}>
                      <Ionicons
                        name="call-outline"
                        size={18}
                        color={phoneError ? colors.destructive : colors.mutedForeground}
                        style={styles.leftIcon}
                      />
                      <TextInput
                        style={styles.input}
                        placeholder="(11) 99999-0000"
                        placeholderTextColor={colors.mutedForeground}
                        value={phone}
                        onChangeText={(text) => {
                          setPhone(text);
                          if (phoneError) setPhoneError(undefined);
                        }}
                        keyboardType="phone-pad"
                      />
                    </View>
                    {phoneError ? <Text style={styles.errorText}>{phoneError}</Text> : null}
                  </View>

                  <Button
                    title="Enviar código"
                    variant="whatsapp"
                    size="lg"
                    onPress={handleSendCode}
                    style={styles.submitButton}
                  />
                </View>
              ) : (
                <View style={styles.form}>
                  {otpError ? (
                    <AuthAlert
                      variant="error"
                      title="Código inválido ou expirado"
                      message="O código informado não confere ou expirou. Confira os 6 dígitos recebidos no WhatsApp ou solicite um novo envio."
                    />
                  ) : (
                    <AuthAlert
                      variant="success"
                      iconName="logo-whatsapp"
                      message="Código enviado para o seu WhatsApp. (Use qualquer 6 dígitos, ex: 123456)"
                    />
                  )}

                  <View style={styles.fieldGroup}>
                    <Text style={styles.label}>Código de 6 dígitos</Text>
                    <View style={[styles.inputWrapper, otpError ? styles.inputError : null]}>
                      <Ionicons
                        name="key-outline"
                        size={18}
                        color={otpError ? colors.destructive : colors.mutedForeground}
                        style={styles.leftIcon}
                      />
                      <TextInput
                        style={[styles.input, styles.otpInput]}
                        placeholder="000000"
                        placeholderTextColor={colors.mutedForeground}
                        value={otp}
                        onChangeText={(text) => {
                          setOtp(text.replace(/\D/g, "").slice(0, 6));
                          if (otpError) setOtpError(false);
                        }}
                        keyboardType="number-pad"
                        maxLength={6}
                      />
                    </View>
                    {otpError ? (
                      <Text style={styles.errorText}>
                        Você ainda tem {attemptsLeft} tentativa(s) antes do bloqueio temporário.
                      </Text>
                    ) : null}
                  </View>

                  <Button
                    title="Confirmar e entrar"
                    size="lg"
                    onPress={handleConfirmOtp}
                    style={styles.submitButton}
                  />

                  <Button
                    title={otpError ? "Reenviar novo código" : "Alterar número"}
                    variant="outline"
                    onPress={() => {
                      setStep("phone");
                      setOtpError(false);
                    }}
                  />
                </View>
              )}
            </View>
          )}

          {/* Footer */}
          <View style={styles.footer}>
            {step === "success" ? (
              <Text style={styles.footerText}>Sessão autenticada via {phone}</Text>
            ) : (
              <>
                <Text style={styles.footerText}>Prefere usar senha? </Text>
                <Pressable onPress={() => router.replace("/(auth)/login")}>
                  <Text style={styles.footerLink}>Entrar com e-mail</Text>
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
  otpInput: {
    letterSpacing: 6,
    fontWeight: "700",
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
    backgroundColor: colors.whatsapp,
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
  successActions: {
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
