import { NextResponse, type NextRequest } from "next/server";

// Appwrite SSR sessions are read by server components and actions from the
// HttpOnly a_session_<project> cookie. Middleware intentionally does not call
// the retired Supabase auth service.
export function middleware(_request: NextRequest) {
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"
  ]
};
