import { NextResponse, type NextRequest } from "next/server";

/*
 * Quick, optimistic gate for /admin: no session cookie means no page. The real check (signature, expiry,
 * revocation, admin claim) happens on the server in lib/auth.ts for every page and every action.
 */
const COOKIE = process.env.NODE_ENV === "production" ? "__Host-clarity-session" : "clarity-session";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const open = pathname === "/admin/login";
  if (!open && !request.cookies.has(COOKIE)) return NextResponse.redirect(new URL("/admin/login", request.url));
  const response = NextResponse.next();
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  response.headers.set("Cache-Control", "no-store");
  return response;
}

export const config = { matcher: ["/admin/:path*"] };
