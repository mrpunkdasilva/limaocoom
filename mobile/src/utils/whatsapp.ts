import { Alert, Linking } from "react-native";

export const LIMAO_WHATSAPP_PHONE = "551132293799";

/**
 * Opens WhatsApp with a pre-filled message, falling back to an alert when unavailable.
 */
export async function openWhatsApp(message: string, phone: string = LIMAO_WHATSAPP_PHONE): Promise<void> {
  const encoded = encodeURIComponent(message);
  const url = `https://wa.me/${phone}?text=${encoded}`;

  try {
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
      return;
    }
  } catch {
    // Fall through to alert feedback
  }

  Alert.alert("WhatsApp", message);
}
