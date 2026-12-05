/**
 * Contrato do bridge nativo ↔ web (ADR005).
 *
 * Regras:
 * - Só trafega JSON simples (ação + payload).
 * - Nenhuma lógica de negócio cruza a ponte.
 */

export type BridgeActionType = "OPEN_WHATSAPP" | "GET_DEVICE" | "AUTH_TOKEN";

export interface OpenWhatsappPayload {
  /** Número com DDI/DDD, ex: 551132293799 */
  phone: string;
  message?: string;
}

export interface GetDevicePayload {
  /** id de correlação p/ resposta (opcional) */
  requestId?: string;
}

export interface AuthTokenPayload {
  token: string;
}

export type BridgePayload =
  | OpenWhatsappPayload
  | GetDevicePayload
  | AuthTokenPayload
  | undefined;

export interface BridgeMessage<T extends BridgePayload = BridgePayload> {
  type: BridgeActionType;
  payload?: T;
  /** id opcional para casar resposta web ↔ nativo */
  id?: string;
}

export interface DeviceInfo {
  platform: "ios" | "android" | "web";
  version: string;
  appVersion: string;
  brand?: string;
}

/** Resposta do nativo → web (via injectJavaScript). */
export interface BridgeResponse {
  id?: string;
  ok: boolean;
  type: BridgeActionType | "ERROR";
  data?: DeviceInfo | { token: string } | null;
  error?: string;
}
