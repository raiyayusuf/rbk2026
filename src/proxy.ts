/* ============================================
   src/proxy.ts
   PROXY / MIDDLEWARE - RABIKU.COM
   ============================================ */

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

/* ============================================
   PUBLIC ROUTES
   ============================================ */
const publicRoutes = [
  "/",
  "/login",
  "/review",
  "/review/thank-you",
  "/testimonial",
  "/_next",
  "/favicon.ico",
  "/apple-icon.png",
  "/icon0.svg",
  "/icon1.png",
  "/manifest.json",
];

const publicPrefixes = ["/_next", "/logo", "/dummy-image", "/web-app-manifest"];

const reservedRoutes = [
  "login",
  "review",
  "testimonial",
  "dashboard",
  "super-admin",
  "api",
];

/* ============================================
   PROXY HANDLER
   ============================================ */
export default async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  /* Exclude API Auth Route */
  if (pathname.startsWith("/api/auth")) {
    return NextResponse.next();
  }

  /* Get Session Token */
  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
  });

  /* Public Route Check */
  const isPublicRoute =
    publicRoutes.includes(pathname) ||
    publicPrefixes.some((prefix) => pathname.startsWith(prefix));

  /* Wedding Slug Detection */
  const segments = pathname.split("/").filter(Boolean);
  const isWeddingPage =
    segments.length === 1 && !reservedRoutes.includes(segments[0]);

  /* Redirect Guest To Login */
  if (!token && !isPublicRoute && !isWeddingPage) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  /* Super Admin Guard */
  if (pathname.startsWith("/super-admin") && token?.role !== "SUPER_ADMIN") {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  /* Dashboard Guard */
  const allowedRoles = ["USER", "SUPER_ADMIN"];
  if (
    pathname.startsWith("/dashboard") &&
    !allowedRoles.includes(token?.role as string)
  ) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

/* ============================================
   MATCHER CONFIGURATION
   ============================================ */
export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
