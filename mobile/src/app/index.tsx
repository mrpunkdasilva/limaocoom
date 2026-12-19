import { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { Redirect } from "expo-router";
import { getAuthToken } from "@/services/storage/tokenStorage";
import { colors } from "@/theme/tokens";

export default function IndexScreen() {
  const [destination, setDestination] = useState<
    "/(protected)/home" | "/(auth)/welcome" | null
  >(null);

  useEffect(() => {
    getAuthToken()
      .then((token) =>
        setDestination(token ? "/(protected)/home" : "/(auth)/welcome")
      )
      .catch(() => setDestination("/(auth)/welcome"));
  }, []);

  if (!destination) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return <Redirect href={destination} />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.background,
  },
});
