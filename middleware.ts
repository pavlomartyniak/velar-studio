import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Inlined here to avoid Edge runtime module resolution issues
const locales = ["en", "uk"] as const;
type SupportedLocale = (typeof locales)[number];
const defaultLocale: SupportedLocale = "en";

function getLocaleFromRequest(request: NextRequest): string {
  const acceptLanguage = request.headers.get("accept-language") ?? "";
  // Simple matching: check if any supported locale appears first
  for (const part of acceptLanguage.split(",")) {
    const lang = part.split(";")[0].trim().toLowerCase().slice(0, 2);
    if (locales.includes(lang as (typeof locales)[number])) {
      return lang;
    }
  }
  return defaultLocale;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Check if the pathname already starts with a supported locale
  const pathnameHasLocale = locales.some(
    (locale) =>
      pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`,
  );

  if (pathnameHasLocale) return NextResponse.next();

  // Redirect to the detected locale
  const locale = getLocaleFromRequest(request);
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: [
    /*
     * Match all request paths EXCEPT for:
     * - _next/static (static files)
     * - _next/image (image optimisation)
     * - favicon.ico
     * - Any file with an extension (e.g. .png, .svg, .ico)
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)",
  ],
};
