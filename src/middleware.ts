import { NextResponse, type NextRequest } from "next/server";

function getAllowedHost(rawHost: string): string | null {
  const host = rawHost.split(",")[0].trim().toLowerCase();
  if (!host) return null;

  const canonicalUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://web.colegiomonteverde.cl";
  let canonicalHost = "web.colegiomonteverde.cl";
  try {
    canonicalHost = new URL(canonicalUrl).host.toLowerCase();
  } catch {
    // Fallback al dominio oficial
  }

  if (
    host === canonicalHost ||
    host === "colegiomonteverde.cl" ||
    host === "www.colegiomonteverde.cl" ||
    /^colegiomonteverde(?:-[a-z0-9-]+)?\.vercel\.app$/.test(host)
  ) {
    return host;
  }

  return null;
}

/**
 * Fuerza redirección permanente a HTTPS (308) en producción
 * solo para dominios autorizados, sin afectar localhost / 127.0.0.1.
 */
export function middleware(request: NextRequest) {
  if (process.env.NODE_ENV !== "production") {
    return NextResponse.next();
  }

  const host = (request.headers.get("host") ?? "").toLowerCase();
  const isLocalhost =
    host === "localhost" ||
    host.startsWith("localhost:") ||
    host === "127.0.0.1" ||
    host.startsWith("127.0.0.1:");
  const forwardedProto = request.headers.get("x-forwarded-proto");

  if (!isLocalhost && forwardedProto === "http") {
    const safeHost = getAllowedHost(host);
    if (!safeHost) {
      return NextResponse.next();
    }
    const httpsUrl = new URL(
      `${request.nextUrl.pathname}${request.nextUrl.search}`,
      `https://${safeHost}`
    );
    return NextResponse.redirect(httpsUrl, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
