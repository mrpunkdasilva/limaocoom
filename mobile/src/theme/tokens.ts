/**
 * Limao.Coom native design tokens aligned with mvp/src/app/globals.css.
 */
export const colors = {
  background: "#ffffff",
  foreground: "#1a1a1a",

  primary: "#00bf63",
  primaryForeground: "#ffffff",

  secondary: "#f2f2f2",
  secondaryForeground: "#262626",

  muted: "#f2f2f2",
  mutedForeground: "#595959",

  accent: "#ebf9f1",
  accentForeground: "#00bf63",

  destructive: "#ef4444",
  destructiveForeground: "#fafafa",

  border: "#e5e5e5",
  input: "#e5e5e5",
  ring: "#00bf63",

  card: "#ffffff",
  cardForeground: "#1a1a1a",

  whatsapp: "#25D366",
  whatsappForeground: "#ffffff",
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  "2xl": 32,
} as const;

export const radius = {
  sm: 4,
  md: 6,
  lg: 8,
  xl: 12,
  "2xl": 16,
  full: 9999,
} as const;

export const typography = {
  xs: { fontSize: 12, lineHeight: 16 },
  sm: { fontSize: 14, lineHeight: 20 },
  base: { fontSize: 16, lineHeight: 24 },
  lg: { fontSize: 18, lineHeight: 28 },
  xl: { fontSize: 20, lineHeight: 28 },
  "2xl": { fontSize: 24, lineHeight: 32 },
} as const;
