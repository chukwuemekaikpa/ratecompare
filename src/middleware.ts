import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || "ratecompare-default-secret-change-in-production"
);

// Routes that require user authentication
const protectedRoutes = ["/saved", "/compare"];

// Routes that require admin authentication
const adminRoutes = ["/admin"];

// Routes that should redirect to home if already authenticated
const authRoutes = ["/login", "/signup"];

async function verifyTokenFromCookie(
  request: NextRequest,
  cookieName: string
): Promise<Record<string, unknown> | null> {
  const token = request.cookies.get(cookieName)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    return payload as Record<string, unknown>;
  } catch {
    return null;
  }
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Check admin routes
  if (pathname.startsWith("/admin")) {
    // Allow access to admin login page
    if (pathname === "/admin/login") {
      const session = await verifyTokenFromCookie(request, "rc_admin_session");
      if (session && (session.role === "admin" || session.role === "super_admin")) {
        return NextResponse.redirect(new URL("/admin", request.url));
      }
      // Also check user session for super_admin role
      const userSession = await verifyTokenFromCookie(request, "rc_session");
      if (userSession && userSession.role === "super_admin") {
        return NextResponse.redirect(new URL("/admin", request.url));
      }
      return NextResponse.next();
    }

    // Protect all other admin routes
    const session = await verifyTokenFromCookie(request, "rc_admin_session");
    if (session && (session.role === "admin" || session.role === "super_admin")) {
      return NextResponse.next();
    }
    // Also check user session for super_admin role
    const userSession = await verifyTokenFromCookie(request, "rc_session");
    if (userSession && userSession.role === "super_admin") {
      return NextResponse.next();
    }
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  // Check if user is trying to access auth pages while logged in
  if (authRoutes.some((route) => pathname === route)) {
    const session = await verifyTokenFromCookie(request, "rc_session");
    if (session) {
      const redirect = request.nextUrl.searchParams.get("redirect") || "/";
      return NextResponse.redirect(new URL(redirect, request.url));
    }
    return NextResponse.next();
  }

  // Check protected dashboard routes
  if (protectedRoutes.some((route) => pathname.startsWith(route))) {
    const session = await verifyTokenFromCookie(request, "rc_session");
    if (!session) {
      const loginUrl = new URL("/signup", request.url);
      loginUrl.searchParams.set("redirect", pathname);
      return NextResponse.redirect(loginUrl);
    }
    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/login",
    "/signup",
    "/saved/:path*",
    "/compare/:path*",
  ],
};
