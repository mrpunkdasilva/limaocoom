import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";

/**
 * Root entry point for the native Limao.Coom mobile application.
 * Navigation via Expo Router will replace this placeholder in US-02.
 */
export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Limão.Coom</Text>
      <Text style={styles.subtitle}>Native Mobile App (Expo)</Text>
      <StatusBar style="dark" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#ffffff",
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#111827",
  },
  subtitle: {
    marginTop: 8,
    fontSize: 14,
    color: "#6b7280",
  },
});
