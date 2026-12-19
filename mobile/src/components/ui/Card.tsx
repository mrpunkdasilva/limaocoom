import {
  StyleSheet,
  Text,
  View,
  type TextProps,
  type ViewProps,
} from "react-native";
import { colors, radius, spacing, typography } from "@/theme/tokens";

export function Card({ style, ...rest }: ViewProps) {
  return <View style={[styles.card, style]} {...rest} />;
}

export function CardHeader({ style, ...rest }: ViewProps) {
  return <View style={[styles.header, style]} {...rest} />;
}

export function CardTitle({ style, ...rest }: TextProps) {
  return <Text style={[styles.title, style]} {...rest} />;
}

export function CardDescription({ style, ...rest }: TextProps) {
  return <Text style={[styles.description, style]} {...rest} />;
}

export function CardContent({ style, ...rest }: ViewProps) {
  return <View style={[styles.content, style]} {...rest} />;
}

export function CardFooter({ style, ...rest }: ViewProps) {
  return <View style={[styles.footer, style]} {...rest} />;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    gap: spacing.md,
  },
  header: {
    gap: spacing.xs,
  },
  title: {
    ...typography.lg,
    fontWeight: "700",
    color: colors.cardForeground,
  },
  description: {
    ...typography.sm,
    color: colors.mutedForeground,
  },
  content: {
    gap: spacing.sm,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
});
