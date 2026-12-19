import { NextResponse, type NextRequest } from "next/server";

const CANONICAL_HOST = "netrota-appwrite.vercel.app";
const LEGACY_HOSTS = new Set(["netrota.vercel.app", "ayt-edebiyat.vercel.app"]);

// The former aliases are attached to a separate Vercel project. Redirect them
// before rendering so everyone lands on the verified Appwrite-backed project.
export function middleware(request: NextRequest) {
  const hostname = request.nextUrl.hostname.toLowerCase();

  if (LEGACY_HOSTS.has(hostname)) {
    const destination = request.nextUrl.clone();
    destination.protocol = "https:";
    destination.hostname = CANONICAL_HOST;
    destination.port = "";
    return NextResponse.redirect(destination, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"
  ]
};
