import { StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Badge, Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui";
import { t } from "@/i18n";
import { colors, spacing } from "@/theme/tokens";

export default function HomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <Card>
        <CardHeader>
          <Badge label={t("home.kitsBadge")} variant="success" />
          <CardTitle>{t("home.greeting")}</CardTitle>
          <CardDescription>{t("home.subtitle")}</CardDescription>
        </CardHeader>
        <CardContent>
          <Button
            title={t("common.back")}
            variant="outline"
            onPress={() => router.replace("/(auth)/login")}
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
});
