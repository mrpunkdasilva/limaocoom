/**
 * Abre conversa no WhatsApp.
 *
 * Dentro do app híbrido (ADR005) usa o bridge nativo `OPEN_WHATSAPP`;
 * no browser/PWA faz fallback para https://wa.me.
 */

interface LimaoBridge {
  send: (msg: { type: string; payload?: unknown; id?: string }) => boolean;
}

declare global {
  interface Window {
    limaoBridge?: LimaoBridge;
  }
}

export function buildWhatsAppUrl(phone: string, message: string): string {
  const digits = phone.replace(/\D/g, "");
  const text = encodeURIComponent(message);
  return `https://wa.me/${digits}?text=${text}`;
}

export function isNativeBridgeAvailable(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.limaoBridge?.send === "function"
  );
}

export function openWhatsApp(phone: string, message: string): void {
  if (isNativeBridgeAvailable()) {
    const sent = window.limaoBridge!.send({
      type: "OPEN_WHATSAPP",
      payload: { phone, message },
    });
    if (sent) return;
  }

  window.open(buildWhatsAppUrl(phone, message), "_blank");
}
