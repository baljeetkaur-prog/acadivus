import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const isLoggedIn = req.cookies.get("acadivus_admin")?.value;

  const { pathname } = req.nextUrl;

  const isLoginPage = pathname === "/admin/login";

  const isAdminRoute = pathname.startsWith("/admin");

  // ❌ block all admin routes except login
  if (isAdminRoute && !isLoginPage && !isLoggedIn) {
    return NextResponse.redirect(new URL("/admin/login", req.url));
  }

  // ❌ prevent login page access if already logged in
  if (isLoginPage && isLoggedIn) {
    return NextResponse.redirect(new URL("/admin/dashboard", req.url));
  }

  return NextResponse.next();
}