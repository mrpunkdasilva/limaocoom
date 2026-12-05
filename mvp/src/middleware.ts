import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Pass-through simples.
 *
 * O projeto NÃO usa segmento [locale] no App Router (estrutura sem
 * i18n routing). O locale é resolvido em src/i18n/request.ts via cookie
 * NEXT_LOCALE / defaultLocale. O createMiddleware do next-intl reescrevia
 * para /pt-BR/... e causava 404 em todas as rotas.
 */
export function middleware(_request: NextRequest) {
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
