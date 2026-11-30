import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/session";

/**
 * First gate for the admin portal. Every admin page, action and API route checks the session
 * again on the server (see requireAdmin), so this is not the only line of defence.
 */
export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const isLogin = pathname === "/admin/login";
  const user = await verifySessionToken(req.cookies.get(SESSION_COOKIE)?.value);

  let res: NextResponse;
  if (!user && !isLogin) {
    res = pathname.startsWith("/api/")
      ? NextResponse.json({ error: "Not signed in" }, { status: 401 })
      : NextResponse.redirect(new URL("/admin/login", req.url));
  } else if (user && isLogin) {
    res = NextResponse.redirect(new URL("/admin", req.url));
  } else {
    res = NextResponse.next();
  }
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  res.headers.set("Cache-Control", "no-store");
  return res;
}

export const config = { matcher: ["/admin", "/admin/:path*", "/api/admin/:path*"] };
