import { NextRequest, NextResponse } from "next/server";
import { protectRouteMiddleware } from "./middlewares/protectRouteMiddleware";

export function middleware(request: NextRequest) {
  const authResponse = protectRouteMiddleware(request);
  if (authResponse) {
    return authResponse;
  }

  // If another middleware is added, it will be placed here.

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/dashboard/:path*", "/admin/:path*"],
};
