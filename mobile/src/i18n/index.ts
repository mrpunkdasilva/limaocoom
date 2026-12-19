import AsyncStorage from "@react-native-async-storage/async-storage";
import enMessages from "./messages/en.json";
import ptBrMessages from "./messages/pt-BR.json";

export type Locale = "pt-BR" | "en";

const LOCALE_STORAGE_KEY = "limao_locale";

const messagesByLocale = {
  "pt-BR": ptBrMessages,
  en: enMessages,
} as const;

let currentLocale: Locale = "pt-BR";

/**
 * Loads the persisted locale preference from AsyncStorage.
 */
export async function initLocale(): Promise<Locale> {
  try {
    const stored = await AsyncStorage.getItem(LOCALE_STORAGE_KEY);
    if (stored === "pt-BR" || stored === "en") {
      currentLocale = stored;
    }
  } catch {
    // Keep default locale when storage is unavailable
  }
  return currentLocale;
}

export function getLocale(): Locale {
  return currentLocale;
}

export async function setLocale(locale: Locale): Promise<void> {
  currentLocale = locale;
  await AsyncStorage.setItem(LOCALE_STORAGE_KEY, locale);
}

function resolveNestedKey(obj: Record<string, unknown>, path: string): string | null {
  const parts = path.split(".");
  let current: unknown = obj;

  for (const part of parts) {
    if (typeof current !== "object" || current === null || !(part in current)) {
      return null;
    }
    current = (current as Record<string, unknown>)[part];
  }

  return typeof current === "string" ? current : null;
}

/**
 * Translates a dot-notation message key (e.g. "home.greeting") with optional interpolation.
 */
export function t(
  key: string,
  params?: Record<string, string | number>,
  locale: Locale = currentLocale
): string {
  const table = messagesByLocale[locale] as unknown as Record<string, unknown>;
  const template = resolveNestedKey(table, key) ?? key;

  if (!params) return template;

  return Object.entries(params).reduce(
    (acc, [paramKey, value]) => acc.replaceAll(`{${paramKey}}`, String(value)),
    template
  );
}
