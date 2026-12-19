import { useState } from "react";
import {
  Image,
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
import { Button } from "@/components/ui";
import { useAppState } from "@/store/AppStateContext";
import { colors, radius, spacing, typography } from "@/theme/tokens";

type RegisterStep = "personal" | "company" | "success";
type DocType = "cnpj" | "cpf";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function RegisterScreen() {
  const router = useRouter();
  const { updateProfile } = useAppState();

  const [step, setStep] = useState<RegisterStep>("personal");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
  }>({});

  const [docType, setDocType] = useState<DocType>("cnpj");
  const [documentNumber, setDocumentNumber] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");

  const handleContinueStep1 = () => {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();
    const nextErrors: typeof errors = {};

    if (!trimmedName) {
      nextErrors.name = "Informe seu nome completo";
    }

    if (!EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.email = "Informe um e-mail válido";
    } else if (trimmedEmail.includes("erro")) {
      nextErrors.email = "Este e-mail já está cadastrado";
    }

    if (password.length < 6) {
      nextErrors.password = "Mínimo 6 caracteres";
    }

    if (confirmPassword !== password || !confirmPassword) {
      nextErrors.confirmPassword = "As senhas não coincidem";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setHasError(true);
      return;
    }

    setErrors({});
    setHasError(false);
    setStep("company");
  };

  const handleFinishRegistration = (skipCompany = false) => {
    updateProfile({
      name: name.trim(),
      email: email.trim(),
      company: skipCompany
        ? "Parceiro Limão.Coom"
        : company.trim() || (docType === "cpf" ? "Instalador Autônomo" : "Empresa Parceira"),
      phone: skipCompany ? "(11) 99999-0000" : phone.trim() || "(11) 99999-0000",
      cnpj: skipCompany
        ? "00.000.000/0001-00"
        : documentNumber.trim() || (docType === "cpf" ? "000.000.000-00" : "00.000.000/0001-00"),
      role: "installer",
    });
    setStep("success");
  };

  if (step === "success") {
    return (
      <SafeAreaView style={styles.safeArea} edges={["top", "bottom", "left", "right"]}>
        <View style={styles.successContainer}>
          <View style={styles.logoHeader}>
            <Image
              source={require("../../../assets/limaocoom.png")}
              style={styles.brandLogo}
              resizeMode="contain"
              accessibilityLabel="Limão.Coom"
            />
          </View>

          <View style={styles.successHero}>
            <View style={styles.successCircle}>
              <Ionicons name="checkmark-circle-outline" size={34} color={colors.primary} />
            </View>
            <Text style={styles.successTitle}>Conta criada com sucesso</Text>
            <Text style={styles.successSubtitle}>
              Seu acesso de parceiro Limão.Coom já está pronto para consultar preços e montar
              orçamentos.
            </Text>
          </View>

          <Button
            title="Entrar no portal"
            size="lg"
            onPress={() => router.replace("/(protected)/home")}
          />
        </View>
      </SafeAreaView>
    );
  }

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
          {/* Step Progress Bar */}
          <View style={styles.progressHeader}>
            <View style={styles.progressTrackWrap}>
              <View style={[styles.progressSegment, styles.progressSegmentActive]} />
              <View
                style={[
                  styles.progressSegment,
                  step === "company" ? styles.progressSegmentActive : null,
                ]}
              />
            </View>
          </View>

          {/* Brand & Title */}
          <View style={styles.brandSection}>
            <Image
              source={require("../../../assets/limaocoom.png")}
              style={styles.brandLogo}
              resizeMode="contain"
              accessibilityLabel="Limão.Coom"
            />
            <Text style={styles.title}>
              {step === "personal" ? "Criar Conta" : "Dados profissionais"}
            </Text>
            <Text style={styles.subtitle}>
              {step === "personal"
                ? "Torne-se um parceiro Limão.Coom"
                : "Opcional para notas e condições de parceiro"}
            </Text>
          </View>

          {step === "personal" ? (
            <View style={styles.main}>
              {hasError ? (
                <AuthAlert
                  variant="error"
                  message="Corrija os campos destacados antes de continuar."
                />
              ) : null}

              <View style={styles.form}>
                {/* Nome Completo */}
                <View style={styles.fieldGroup}>
                  <Text style={styles.label}>Nome completo</Text>
                  <View style={[styles.inputWrapper, errors.name ? styles.inputError : null]}>
                    <Ionicons
                      name="person-outline"
                      size={18}
                      color={errors.name ? colors.destructive : colors.mutedForeground}
                      style={styles.leftIcon}
                    />
                    <TextInput
                      style={styles.input}
                      placeholder="Gustavo Silva"
                      placeholderTextColor={colors.mutedForeground}
                      value={name}
                      onChangeText={(text) => {
                        setName(text);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                    />
                  </View>
                  {errors.name ? <Text style={styles.errorText}>{errors.name}</Text> : null}
                </View>

                {/* E-mail */}
                <View style={styles.fieldGroup}>
                  <Text style={styles.label}>E-mail</Text>
                  <View style={[styles.inputWrapper, errors.email ? styles.inputError : null]}>
                    <Ionicons
                      name="mail-outline"
                      size={18}
                      color={errors.email ? colors.destructive : colors.mutedForeground}
                      style={styles.leftIcon}
                    />
                    <TextInput
                      style={styles.input}
                      placeholder="seu@email.com"
                      placeholderTextColor={colors.mutedForeground}
                      value={email}
                      onChangeText={(text) => {
                        setEmail(text);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      keyboardType="email-address"
                      autoCapitalize="none"
                      autoCorrect={false}
                    />
                  </View>
                  {errors.email ? <Text style={styles.errorText}>{errors.email}</Text> : null}
                </View>

                {/* Senha */}
                <View style={styles.fieldGroup}>
                  <Text style={styles.label}>Senha</Text>
                  <View style={[styles.inputWrapper, errors.password ? styles.inputError : null]}>
                    <Ionicons
                      name="lock-closed-outline"
                      size={18}
                      color={errors.password ? colors.destructive : colors.mutedForeground}
                      style={styles.leftIcon}
                    />
                    <TextInput
                      key={showPassword ? "reg-pass-visible" : "reg-pass-hidden"}
                      style={styles.input}
                      placeholder="Mínimo 6 caracteres"
                      placeholderTextColor={colors.mutedForeground}
                      value={password}
                      onChangeText={(text) => {
                        setPassword(text);
                        if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
                      }}
                      secureTextEntry={!showPassword}
                      autoCapitalize="none"
                      autoCorrect={false}
                    />
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel={showPassword ? "Ocultar senha" : "Mostrar senha"}
                      hitSlop={8}
                      onPress={() => setShowPassword((prev) => !prev)}
                      style={styles.eyeButton}
                    >
                      <Ionicons
                        name={showPassword ? "eye-off-outline" : "eye-outline"}
                        size={18}
                        color={colors.mutedForeground}
                      />
                    </Pressable>
                  </View>
                  {errors.password ? <Text style={styles.errorText}>{errors.password}</Text> : null}
                </View>

                {/* Confirmar Senha */}
                <View style={styles.fieldGroup}>
                  <Text style={styles.label}>Confirmar senha</Text>
                  <View
                    style={[
                      styles.inputWrapper,
                      errors.confirmPassword ? styles.inputError : null,
                    ]}
                  >
                    <Ionicons
                      name="lock-closed-outline"
                      size={18}
                      color={errors.confirmPassword ? colors.destructive : colors.mutedForeground}
                      style={styles.leftIcon}
                    />
                    <TextInput
                      key={showConfirm ? "reg-confirm-visible" : "reg-confirm-hidden"}
                      style={styles.input}
                      placeholder="Repita a senha"
                      placeholderTextColor={colors.mutedForeground}
                      value={confirmPassword}
                      onChangeText={(text) => {
                        setConfirmPassword(text);
                        if (errors.confirmPassword) {
                          setErrors((prev) => ({ ...prev, confirmPassword: undefined }));
                        }
                      }}
                      secureTextEntry={!showConfirm}
                      autoCapitalize="none"
                      autoCorrect={false}
                    />
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel={
                        showConfirm
                          ? "Ocultar confirmação de senha"
                          : "Mostrar confirmação de senha"
                      }
                      hitSlop={8}
                      onPress={() => setShowConfirm((prev) => !prev)}
                      style={styles.eyeButton}
                    >
                      <Ionicons
                        name={showConfirm ? "eye-off-outline" : "eye-outline"}
                        size={18}
                        color={colors.mutedForeground}
                      />
                    </Pressable>
                  </View>
                  {errors.confirmPassword ? (
                    <Text style={styles.errorText}>{errors.confirmPassword}</Text>
                  ) : null}
                </View>

                <Button
                  title={hasError ? "Tentar Novamente" : "Continuar"}
                  size="lg"
                  onPress={handleContinueStep1}
                  style={styles.submitButton}
                />
              </View>

              <View style={styles.dividerRow}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>ou</Text>
                <View style={styles.dividerLine} />
              </View>

              <Pressable
                accessibilityRole="button"
                onPress={() => router.replace("/(protected)/home")}
                style={({ pressed }) => [styles.outlineBtn, pressed && styles.pressed]}
              >
                <Ionicons name="logo-google" size={18} color="#4285F4" />
                <Text style={styles.outlineBtnText}>Continuar com Google</Text>
              </Pressable>
            </View>
          ) : (
            <View style={styles.main}>
              {/* Document Type Toggle (CNPJ vs CPF) */}
              <View style={styles.docTypeRow}>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => setDocType("cnpj")}
                  style={[
                    styles.docTypeBtn,
                    docType === "cnpj" ? styles.docTypeBtnActive : null,
                  ]}
                >
                  <Text
                    style={[
                      styles.docTypeText,
                      docType === "cnpj" ? styles.docTypeTextActive : null,
                    ]}
                  >
                    Tenho CNPJ
                  </Text>
                </Pressable>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => setDocType("cpf")}
                  style={[
                    styles.docTypeBtn,
                    docType === "cpf" ? styles.docTypeBtnActive : null,
                  ]}
                >
                  <Text
                    style={[
                      styles.docTypeText,
                      docType === "cpf" ? styles.docTypeTextActive : null,
                    ]}
                  >
                    Sou autônomo (CPF)
                  </Text>
                </Pressable>
              </View>

              <View style={styles.form}>
                {/* CNPJ / CPF */}
                <View style={styles.fieldGroup}>
                  <Text style={styles.label}>{docType === "cnpj" ? "CNPJ" : "CPF"}</Text>
                  <View style={styles.inputWrapper}>
                    <Ionicons
                      name="document-text-outline"
                      size={18}
                      color={colors.mutedForeground}
                      style={styles.leftIcon}
                    />
                    <TextInput
                      style={styles.input}
                      placeholder={docType === "cnpj" ? "00.000.000/0001-00" : "000.000.000-00"}
                      placeholderTextColor={colors.mutedForeground}
                      value={documentNumber}
                      onChangeText={setDocumentNumber}
                      keyboardType="number-pad"
                    />
                  </View>
                </View>

                {/* Empresa */}
                <View style={styles.fieldGroup}>
                  <Text style={styles.label}>
                    {docType === "cnpj" ? "Empresa" : "Nome profissional (opcional)"}
                  </Text>
                  <View style={styles.inputWrapper}>
                    <Ionicons
                      name="business-outline"
                      size={18}
                      color={colors.mutedForeground}
                      style={styles.leftIcon}
                    />
                    <TextInput
                      style={styles.input}
                      placeholder={
                        docType === "cnpj" ? "Silva Redes LTDA" : "Ex.: Gustavo Instalações"
                      }
                      placeholderTextColor={colors.mutedForeground}
                      value={company}
                      onChangeText={setCompany}
                    />
                  </View>
                </View>

                {/* WhatsApp */}
                <View style={styles.fieldGroup}>
                  <Text style={styles.label}>WhatsApp</Text>
                  <View style={styles.inputWrapper}>
                    <Ionicons
                      name="call-outline"
                      size={18}
                      color={colors.mutedForeground}
                      style={styles.leftIcon}
                    />
                    <TextInput
                      style={styles.input}
                      placeholder="(11) 99999-0000"
                      placeholderTextColor={colors.mutedForeground}
                      value={phone}
                      onChangeText={setPhone}
                      keyboardType="phone-pad"
                    />
                  </View>
                </View>

                <Button
                  title="Criar Conta"
                  size="lg"
                  onPress={() => handleFinishRegistration(false)}
                  style={styles.submitButton}
                />

                <Button
                  title="Pular esta etapa"
                  variant="outline"
                  onPress={() => handleFinishRegistration(true)}
                />

                <Button
                  title="Voltar para dados de acesso"
                  variant="ghost"
                  onPress={() => setStep("personal")}
                />
              </View>
            </View>
          )}

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>Já tem uma conta? </Text>
            <Pressable onPress={() => router.replace("/(auth)/login")}>
              <Text style={styles.footerLink}>Entrar</Text>
            </Pressable>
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
    gap: spacing.lg,
  },
  progressHeader: {
    alignItems: "center",
    paddingVertical: spacing.xs,
  },
  progressTrackWrap: {
    flexDirection: "row",
    gap: spacing.xs,
    width: 120,
  },
  progressSegment: {
    flex: 1,
    height: 6,
    borderRadius: radius.full,
    backgroundColor: colors.border,
  },
  progressSegmentActive: {
    backgroundColor: colors.primary,
  },
  brandSection: {
    alignItems: "center",
    gap: spacing.xs,
  },
  logoHeader: {
    alignItems: "center",
    paddingTop: spacing.md,
  },
  brandLogo: {
    width: 150,
    height: 44,
    marginBottom: spacing.xs,
  },
  title: {
    ...typography["2xl"],
    fontWeight: "700",
    color: colors.foreground,
    textAlign: "center",
  },
  subtitle: {
    ...typography.sm,
    color: colors.mutedForeground,
    textAlign: "center",
  },
  main: {
    gap: spacing.md,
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
    backgroundColor: colors.background,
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
  eyeButton: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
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
  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
  },
  dividerText: {
    ...typography.xs,
    color: colors.mutedForeground,
  },
  outlineBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    height: 48,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.background,
    paddingHorizontal: spacing.lg,
  },
  pressed: {
    opacity: 0.75,
  },
  outlineBtnText: {
    ...typography.sm,
    fontWeight: "600",
    color: colors.foreground,
  },
  docTypeRow: {
    flexDirection: "row",
    gap: spacing.sm,
  },
  docTypeBtn: {
    flex: 1,
    minHeight: 44,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.background,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.sm,
  },
  docTypeBtnActive: {
    borderColor: colors.primary,
    backgroundColor: colors.accent,
  },
  docTypeText: {
    ...typography.xs,
    fontWeight: "600",
    color: colors.foreground,
    textAlign: "center",
  },
  docTypeTextActive: {
    color: colors.primary,
  },
  successContainer: {
    flex: 1,
    justifyContent: "space-between",
    padding: spacing.lg,
  },
  successHero: {
    alignItems: "center",
    gap: spacing.md,
    paddingHorizontal: spacing.md,
  },
  successCircle: {
    width: 64,
    height: 64,
    borderRadius: radius.full,
    backgroundColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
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
