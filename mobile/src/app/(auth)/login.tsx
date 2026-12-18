import { Image, StyleSheet, Text } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Badge, Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui";
import { t } from "@/i18n";
import { colors, spacing, typography } from "@/theme/tokens";

export default function LoginScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <Image
        source={require("../../../assets/limaocoom.png")}
        style={styles.logo}
        resizeMode="contain"
        accessibilityLabel="Limão.Coom"
      />
      <Card>
        <CardHeader>
          <Badge label="Limão.Coom" variant="success" />
          <CardTitle>{t("auth.loginTitle")}</CardTitle>
          <CardDescription>{t("auth.loginSubtitle")}</CardDescription>
        </CardHeader>
        <CardContent>
          <Text style={styles.hint}>
            Native login form will be wired in US-04.
          </Text>
          <Button
            title={t("home.greeting")}
            onPress={() => router.replace("/(protected)/home")}
          />
          <Button
            title={t("auth.registerLink")}
            variant="outline"
            onPress={() => router.push("/(auth)/register")}
          />
        </CardContent>
      </Card>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: spacing.lg,
    backgroundColor: colors.background,
  },
  logo: {
    width: 200,
    height: 70,
    alignSelf: "center",
    marginBottom: spacing.xl,
  },
  hint: {
    ...typography.sm,
    color: colors.mutedForeground,
    marginBottom: spacing.sm,
  },
});
