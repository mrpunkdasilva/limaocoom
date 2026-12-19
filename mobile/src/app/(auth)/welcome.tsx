import { useEffect, useState } from "react";
import { Animated, Easing, Image, Pressable, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors, radius, spacing } from "@/theme/tokens";

export default function WelcomeScreen() {
  const router = useRouter();
  const [haloScale] = useState(() => new Animated.Value(0.96));

  useEffect(() => {
    const haloAnim = Animated.loop(
      Animated.sequence([
        Animated.timing(haloScale, {
          toValue: 1.06,
          duration: 1300,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(haloScale, {
          toValue: 0.96,
          duration: 1300,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    );

    haloAnim.start();

    const redirectTimer = setTimeout(() => {
      router.replace("/(auth)/login");
    }, 5000);

    return () => {
      haloAnim.stop();
      clearTimeout(redirectTimer);
    };
  }, [haloScale, router]);

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom", "left", "right"]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Limão.Coom"
        onPress={() => router.replace("/(auth)/login")}
        style={({ pressed }) => [styles.centerCard, pressed && styles.pressed]}
      >
        <Animated.View
          style={[
            styles.halo,
            {
              transform: [{ scale: haloScale }],
            },
          ]}
        />
        <Image
          source={require("../../../assets/limaocoom.png")}
          style={styles.logo}
          resizeMode="contain"
          accessibilityLabel="Limão.Coom"
        />
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.xl,
  },
  centerCard: {
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.lg,
    borderRadius: radius["2xl"],
    position: "relative",
  },
  pressed: {
    transform: [{ scale: 0.96 }],
  },
  halo: {
    position: "absolute",
    width: 210,
    height: 210,
    borderRadius: radius.full,
    backgroundColor: colors.accent,
    opacity: 0.85,
  },
  logo: {
    width: 240,
    height: 76,
  },
});
