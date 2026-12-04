import { NextResponse, type NextRequest } from "next/server";
import { locales, defaultLocale } from "@/i18n";

function preferredLocale(request: NextRequest) {
  const header = request.headers.get("accept-language") ?? "";
  return /\bta\b/i.test(header) ? "ta" : defaultLocale;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasLocale = locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));
  if (hasLocale) return;

  request.nextUrl.pathname = `/${preferredLocale(request)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  // Skip Next internals, API routes, public files and metadata routes
  matcher: ["/((?!api|_next/static|_next/image|images/|favicon.ico|icon-192.png|apple-touch-icon.png|sitemap.xml|robots.txt|llms.txt).*)"],
};
