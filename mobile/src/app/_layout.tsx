import { useEffect, useState } from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { initLocale } from "@/i18n";
import { AppStateProvider } from "@/store/AppStateContext";
import { colors } from "@/theme/tokens";

export default function RootLayout() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    void initLocale().finally(() => setReady(true));
  }, []);

  if (!ready) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <AppStateProvider>
        <StatusBar style="dark" />
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: colors.background },
          }}
        />
      </AppStateProvider>
    </SafeAreaProvider>
  );
}
