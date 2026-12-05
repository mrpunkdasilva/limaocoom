/**
 * Configuração do shell híbrido (ADR005).
 *
 * EXPO_PUBLIC_WEB_URL aponta para o deployment do `mvp/` (web/BFF).
 * - Device físico: http://<IP-da-máquina>:3001  (não localhost!)
 * - Emulador Android: http://10.0.2.2:3001
 * - iOS simulator: http://localhost:3001
 */
export const WEB_URL =
  process.env.EXPO_PUBLIC_WEB_URL ?? "http://localhost:3001";

