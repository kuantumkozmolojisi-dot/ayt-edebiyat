import { NextRequest, NextResponse } from "next/server";

// Public signup no longer uses email confirmation links.
// Old confirmation links are intentionally not exchanged for sessions.
export async function GET(request: NextRequest) {
  const { origin } = new URL(request.url);
  return NextResponse.redirect(new URL("/giris", origin));
}
