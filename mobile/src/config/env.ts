/**
 * Configuração do shell híbrido (ADR005).
 *
 * EXPO_PUBLIC_WEB_URL aponta para o deployment do `mvp/` (web/BFF).
 * Em dev local: http://localhost:3000 (ou o IP da máquina na rede).
 */
export const WEB_URL =
  process.env.EXPO_PUBLIC_WEB_URL ?? "http://localhost:3000";
