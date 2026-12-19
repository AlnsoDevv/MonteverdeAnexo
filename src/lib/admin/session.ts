import crypto from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "mv_admin_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 8; // 8 horas

function getSessionSecret(): string | null {
  const dedicated = process.env.ADMIN_SESSION_SECRET?.trim();
  if (dedicated) {
    return dedicated;
  }
  const password = process.env.ADMIN_PASSWORD?.trim();
  if (password) {
    // Deriva una clave de firma separada si solo se configuró ADMIN_PASSWORD
    return crypto
      .createHash("sha256")
      .update(`mv-admin-session-v1:${password}`, "utf-8")
      .digest("hex");
  }
  if (process.env.NODE_ENV !== "production") {
    return "monteverde-dev-session-secret-change-in-prod";
  }
  // Fail-closed en producción si no hay secretos configurados
  return null;
}

export function getExpectedAdminPassword(): string | null {
  if (process.env.ADMIN_PASSWORD && process.env.ADMIN_PASSWORD.trim().length > 0) {
    return process.env.ADMIN_PASSWORD.trim();
  }
  // En desarrollo local permite probar el panel con una clave demo
  if (process.env.NODE_ENV !== "production") {
    return "monteverde2026";
  }
  return null;
}

export function verifyPassword(input: string, expected: string): boolean {
  // Compara digests SHA-256 de longitud fija para no filtrar la longitud por timing
  const inputHash = crypto.createHash("sha256").update(input, "utf-8").digest();
  const expectedHash = crypto
    .createHash("sha256")
    .update(expected, "utf-8")
    .digest();
  return crypto.timingSafeEqual(inputHash, expectedHash);
}

export function createSessionToken(): string {
  const secret = getSessionSecret();
  if (!secret) {
    throw new Error("ADMIN_SESSION_SECRET o ADMIN_PASSWORD no configurados.");
  }
  const expiresAt = Date.now() + SESSION_TTL_MS;
  const payload = `admin:${expiresAt}`;
  const sig = crypto
    .createHmac("sha256", secret)
    .update(payload)
    .digest("hex");
  return `${payload}.${sig}`;
}

export function verifySessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const secret = getSessionSecret();
  if (!secret) return false;

  const lastDot = token.lastIndexOf(".");
  if (lastDot === -1) return false;

  const payload = token.slice(0, lastDot);
  const sig = token.slice(lastDot + 1);
  if (!payload.startsWith("admin:")) return false;

  const expiresAt = Number(payload.slice("admin:".length));
  if (!Number.isFinite(expiresAt) || Date.now() > expiresAt) {
    return false;
  }

  const expectedSig = crypto
    .createHmac("sha256", secret)
    .update(payload)
    .digest("hex");

  const sigBuf = Buffer.from(sig, "utf-8");
  const expectedBuf = Buffer.from(expectedSig, "utf-8");
  if (sigBuf.length !== expectedBuf.length) return false;
  return crypto.timingSafeEqual(sigBuf, expectedBuf);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

/**
 * Protección CSRF: valida que la petición mutante provenga del mismo origen.
 */
export function isSameOriginRequest(request: Request): boolean {
  const secFetchSite = request.headers.get("sec-fetch-site");
  if (secFetchSite && secFetchSite !== "same-origin") {
    return false;
  }

  const hostHeader = (
    request.headers.get("x-forwarded-host") ??
    request.headers.get("host") ??
    ""
  )
    .split(",")[0]
    .trim()
    .toLowerCase();

  if (!hostHeader) {
    return false;
  }

  const origin = request.headers.get("origin");
  if (origin) {
    try {
      return new URL(origin).host.toLowerCase() === hostHeader;
    } catch {
      return false;
    }
  }

  const referer = request.headers.get("referer");
  if (referer) {
    try {
      return new URL(referer).host.toLowerCase() === hostHeader;
    } catch {
      return false;
    }
  }

  // Si un navegador no envió Origin ni Referer en una petición mutante, rechazar
  return false;
}

export function hasJsonContentType(request: Request): boolean {
  const contentType = request.headers.get("content-type") ?? "";
  return contentType.toLowerCase().includes("application/json");
}
