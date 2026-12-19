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

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginScreen() {
  const router = useRouter();
  const { profile, updateProfile } = useAppState();
  const [email, setEmail] = useState(profile.email);
  const [password, setPassword] = useState("123456");
  const [showPassword, setShowPassword] = useState(false);
  const [hasAuthError, setHasAuthError] = useState(false);
  const [emailError, setEmailError] = useState<string | undefined>();
  const [passwordError, setPasswordError] = useState(false);

  const handleLogin = () => {
    const trimmedEmail = email.trim();
    const isEmailValid = EMAIL_REGEX.test(trimmedEmail);
    const isPasswordValid = password.trim().length >= 4;

    if (!isEmailValid || !isPasswordValid) {
      setHasAuthError(true);
      setEmailError(isEmailValid ? undefined : "Informe um e-mail válido");
      setPasswordError(!isPasswordValid);
      return;
    }

    setHasAuthError(false);
    setEmailError(undefined);
    setPasswordError(false);

    updateProfile({
      ...profile,
      email: trimmedEmail,
    });
    router.replace("/(protected)/home");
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

          <View style={styles.main}>
            <View style={styles.headingGroup}>
              <Text style={styles.title}>Entrar</Text>
              <Text style={styles.subtitle}>Acesse sua conta de parceiro</Text>
            </View>

            {hasAuthError ? (
              <AuthAlert
                variant="error"
                message="E-mail ou senha inválidos. Verifique e tente novamente."
              />
            ) : null}

            <View style={styles.form}>
              {/* E-mail */}
              <View style={styles.fieldGroup}>
                <Text style={styles.label}>E-mail</Text>
                <View style={[styles.inputWrapper, emailError ? styles.inputError : null]}>
                  <Ionicons
                    name="mail-outline"
                    size={18}
                    color={emailError ? colors.destructive : colors.mutedForeground}
                    style={styles.leftIcon}
                  />
                  <TextInput
                    style={styles.input}
                    placeholder="seu@email.com"
                    placeholderTextColor={colors.mutedForeground}
                    value={email}
                    onChangeText={(text) => {
                      setEmail(text);
                      if (emailError) setEmailError(undefined);
                    }}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                  />
                </View>
                {emailError ? <Text style={styles.errorText}>{emailError}</Text> : null}
              </View>

              {/* Senha */}
              <View style={styles.fieldGroup}>
                <View style={styles.passwordLabelRow}>
                  <Text style={styles.label}>Senha</Text>
                  <Pressable
                    accessibilityRole="button"
                    onPress={() => router.push("/(auth)/forgot-password")}
                    style={styles.forgotLinkBtn}
                  >
                    <Text style={styles.forgotLinkText}>Esqueceu a senha?</Text>
                  </Pressable>
                </View>
                <View style={[styles.inputWrapper, passwordError ? styles.inputError : null]}>
                  <Ionicons
                    name="lock-closed-outline"
                    size={18}
                    color={passwordError ? colors.destructive : colors.mutedForeground}
                    style={styles.leftIcon}
                  />
                  <TextInput
                    key={showPassword ? "password-visible" : "password-hidden"}
                    style={styles.input}
                    placeholder="••••••••"
                    placeholderTextColor={colors.mutedForeground}
                    value={password}
                    onChangeText={(text) => {
                      setPassword(text);
                      if (passwordError) setPasswordError(false);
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
              </View>

              <Button
                title={hasAuthError ? "Tentar Novamente" : "Entrar"}
                size="lg"
                onPress={handleLogin}
                style={styles.submitButton}
              />
            </View>

            {/* Divider */}
            <View style={styles.dividerRow}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>ou</Text>
              <View style={styles.dividerLine} />
            </View>

            {/* Alternative Sign-In Flows */}
            <View style={styles.altFlows}>
              <Pressable
                accessibilityRole="button"
                onPress={() => router.push("/(auth)/login-whatsapp")}
                style={({ pressed }) => [styles.outlineBtn, pressed && styles.pressed]}
              >
                <Ionicons name="logo-whatsapp" size={18} color={colors.whatsapp} />
                <Text style={styles.outlineBtnText}>Entrar com WhatsApp</Text>
              </Pressable>

              <Pressable
                accessibilityRole="button"
                onPress={() => router.replace("/(protected)/home")}
                style={({ pressed }) => [styles.outlineBtn, pressed && styles.pressed]}
              >
                <Ionicons name="logo-google" size={18} color="#4285F4" />
                <Text style={styles.outlineBtnText}>Continuar com Google</Text>
              </Pressable>
            </View>
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>Não tem uma conta? </Text>
            <Pressable onPress={() => router.push("/(auth)/register")}>
              <Text style={styles.footerLink}>Criar conta</Text>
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
  main: {
    gap: spacing.lg,
    marginVertical: "auto",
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
  passwordLabelRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  forgotLinkBtn: {
    paddingVertical: spacing.xs,
  },
  forgotLinkText: {
    ...typography.xs,
    fontWeight: "600",
    color: colors.primary,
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
  altFlows: {
    gap: spacing.sm,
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
