/**
 * Mobile environment configuration (ADR 006).
 *
 * EXPO_PUBLIC_API_URL points to the `mvp/` BFF API base URL.
 * - Physical device: http://<machine-LAN-IP>:3001 (never localhost)
 * - Android emulator: http://10.0.2.2:3001
 * - iOS simulator: http://localhost:3001
 */
export const API_URL =
  process.env.EXPO_PUBLIC_API_URL ??
  process.env.EXPO_PUBLIC_WEB_URL ??
  "http://localhost:3001";
