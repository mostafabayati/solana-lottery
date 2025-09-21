import { NextRequest, NextResponse } from "next/server";

const protectedPaths = ["/dashboard", "/admin"];
const adminWallet = process.env.ADMIN_WALLET;

export function protectRouteMiddleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const walletAddress = request.cookies.get("walletAddress")?.value;

  if (!adminWallet) {
    console.error("ADMIN_WALLET is not defined in environment variables");
    const url = request.nextUrl.clone();
    url.pathname = "/";
    return NextResponse.redirect(url);
  }

  if (
    protectedPaths.some(
      (path) => pathname === path || pathname.startsWith(`${path}/`)
    )
  ) {
    if (!walletAddress) {
      const url = request.nextUrl.clone();
      url.pathname = "/";
      return NextResponse.redirect(url);
    }

    if (pathname.startsWith("/admin") && walletAddress !== adminWallet) {
      const url = request.nextUrl.clone();
      url.pathname = "/dashboard";
      return NextResponse.redirect(url);
    }
  }

  if (pathname === "/" && walletAddress) {
    const url = request.nextUrl.clone();
    url.pathname = walletAddress === adminWallet ? "/admin" : "/dashboard";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}