import { Image, StyleSheet, View } from "react-native";
import { spacing } from "@/theme/tokens";

/**
 * Shared top header with centered brand logo for authentication screens.
 */
export function AuthHeader() {
  return (
    <View style={styles.header}>
      <Image
        source={require("../../../assets/limaocoom.png")}
        style={styles.logo}
        resizeMode="contain"
        accessibilityLabel="Limão.Coom"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: spacing.xs,
  },
  logo: {
    width: 140,
    height: 38,
  },
});
