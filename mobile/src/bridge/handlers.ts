import { Linking, Platform } from "react-native";
import type { BridgeMessage, BridgeResponse } from "./types";

type Responder = (response: BridgeResponse) => void;

function whatsappUrl(phone: string, message?: string): string {
  const digits = phone.replace(/\D/g, "");
  const text = message ? `&text=${encodeURIComponent(message)}` : "";
  // deep link nativo com fallback para wa.me tratado pelo chamador
  if (Platform.OS === "ios") {
    return `whatsapp://send?phone=${digits}${text}`;
  }
  return `whatsapp://send?phone=${digits}${text}`;
}

async function openWhatsapp(
  msg: BridgeMessage,
  respond: Responder,
): Promise<void> {
  const payload = msg.payload as { phone: string; message?: string } | undefined;
  if (!payload?.phone) {
    respond({
      id: msg.id,
      ok: false,
      type: "OPEN_WHATSAPP",
      error: "phone é obrigatório",
    });
    return;
  }

  const primary = whatsappUrl(payload.phone, payload.message);
  const fallback = `https://wa.me/${payload.phone.replace(/\D/g, "")}${
    payload.message
      ? `?text=${encodeURIComponent(payload.message)}`
      : ""
  }`;

  try {
    const supported = await Linking.canOpenURL(primary);
    await Linking.openURL(supported ? primary : fallback);
    respond({ id: msg.id, ok: true, type: "OPEN_WHATSAPP" });
  } catch {
    try {
      await Linking.openURL(fallback);
      respond({ id: msg.id, ok: true, type: "OPEN_WHATSAPP" });
    } catch (error) {
      respond({
        id: msg.id,
        ok: false,
        type: "OPEN_WHATSAPP",
        error: error instanceof Error ? error.message : "Falha ao abrir WhatsApp",
      });
    }
  }
}

function getDevice(msg: BridgeMessage, respond: Responder): void {
  respond({
    id: msg.id,
    ok: true,
    type: "GET_DEVICE",
    data: {
      platform: Platform.OS === "ios" || Platform.OS === "android" ? Platform.OS : "web",
      version: String(Platform.Version),
      appVersion: "1.0.0",
      brand: Platform.OS === "android" ? Platform.constants?.Brand : undefined,
    },
  });
}

function authToken(msg: BridgeMessage, respond: Responder): void {
  const payload = msg.payload as { token: string } | undefined;
  if (!payload?.token) {
    respond({
      id: msg.id,
      ok: false,
      type: "AUTH_TOKEN",
      error: "token é obrigatório",
    });
    return;
  }
  // Handoff simples: o shell recebe o token; armazenamento seguro
  // (Keychain/Keystore) entra na evolução do bridge.
  respond({ id: msg.id, ok: true, type: "AUTH_TOKEN", data: { token: payload.token } });
}

/** Despacha uma mensagem vinda da WebView e devolve a resposta. */
export function handleMessage(msg: BridgeMessage, respond: Responder): void {
  switch (msg.type) {
    case "OPEN_WHATSAPP":
      void openWhatsapp(msg, respond);
      break;
    case "GET_DEVICE":
      getDevice(msg, respond);
      break;
    case "AUTH_TOKEN":
      authToken(msg, respond);
      break;
    default:
      respond({
        id: msg.id,
        ok: false,
        type: "ERROR",
        error: `Ação desconhecida: ${(msg as BridgeMessage).type}`,
      });
  }
}
