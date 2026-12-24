import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

const ROLE_ROUTE_GUARDS: Array<{ prefix: string; roles: string[] }> = [
  { prefix: "/dashboard/admin", roles: ["ADMIN"] },
  { prefix: "/dashboard/owner", roles: ["OWNER", "ADMIN"] },
  { prefix: "/dashboard/customer", roles: ["CUSTOMER", "ADMIN"] },
];

function getSafeCallbackUrl(raw: string | null): string {
  if (
    raw &&
    raw.startsWith("/") &&
    !raw.startsWith("//") &&
    !raw.startsWith("/login") &&
    !raw.startsWith("/register")
  ) {
    return raw;
  }
  return "/dashboard";
}

export async function proxy(req: NextRequest) {
  const { pathname, search, searchParams } = req.nextUrl;
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });

  const isAuthPage = pathname === "/login" || pathname === "/register";
  const isProtected = pathname.startsWith("/dashboard");

  if (isAuthPage && token) {
    const target = getSafeCallbackUrl(searchParams.get("callbackUrl"));
    return NextResponse.redirect(new URL(target, req.url));
  }

  if (isProtected && !token) {
    const loginUrl = new URL("/login", req.url);
    loginUrl.searchParams.set("callbackUrl", `${pathname}${search}`);
    return NextResponse.redirect(loginUrl);
  }

  if (token) {
    const guard = ROLE_ROUTE_GUARDS.find((item) => pathname.startsWith(item.prefix));
    if (guard && !guard.roles.includes(String(token.role))) {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/login", "/register"],
};
