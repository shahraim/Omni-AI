import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

const publicPaths = [
  "/",
  "/login",
  "/register",
  "/auth/callback",
  "/robots.txt",
  "/sitemap.xml",
];

/** API routes that do not require a logged-in user */
const publicApiPrefixes = ["/api/auth", "/api/config"];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const { supabaseResponse, user } = await updateSession(request);

  if (pathname.startsWith("/api/")) {
    const isPublicApi = publicApiPrefixes.some(
      (p) => pathname === p || pathname.startsWith(p + "/")
    );
    if (!isPublicApi && !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return supabaseResponse;
  }

  const isPublic = publicPaths.some((p) => pathname === p || pathname.startsWith(p + "/"));

  if (isPublic) {
    if (user && pathname === "/") {
      return NextResponse.redirect(new URL("/home", request.url));
    }
    if (user && (pathname.startsWith("/login") || pathname.startsWith("/register"))) {
      return NextResponse.redirect(new URL("/home", request.url));
    }
    return supabaseResponse;
  }

  if (!user) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return supabaseResponse;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|uploads|icon|manifest|opengraph|twitter).*)"],
};
