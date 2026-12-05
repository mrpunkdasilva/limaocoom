import { StatusBar } from "expo-status-bar";
import { StyleSheet, View } from "react-native";
import { AppWebView } from "./src/components/AppWebView";

export default function App() {
  return (
    <View style={styles.container}>
      <AppWebView />
      <StatusBar style="dark" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
});
