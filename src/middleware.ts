import { NextResponse, type NextRequest } from "next/server";

/**
 * Fuerza redirección permanente a HTTPS (308) en producción
 * sin afectar el entorno local (localhost / 127.0.0.1).
 */
export function middleware(request: NextRequest) {
  if (process.env.NODE_ENV !== "production") {
    return NextResponse.next();
  }

  const host = request.headers.get("host") ?? "";
  const isLocalhost =
    host.startsWith("localhost") || host.startsWith("127.0.0.1");
  const forwardedProto = request.headers.get("x-forwarded-proto");

  if (!isLocalhost && forwardedProto === "http") {
    const httpsUrl = request.nextUrl.clone();
    httpsUrl.protocol = "https:";
    return NextResponse.redirect(httpsUrl, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
