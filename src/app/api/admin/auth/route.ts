import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  createSessionToken,
  getExpectedAdminPassword,
  hasJsonContentType,
  isAdminAuthenticated,
  isSameOriginRequest,
  verifyPassword,
} from "@/lib/admin/session";

export const runtime = "nodejs";

const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000; // 15 minutos
const MAX_TRACKED_IPS = 1000;
const failedAttempts = new Map<string, { count: number; resetAt: number }>();

function getClientIp(request: Request): string {
  const vercelForwarded = request.headers.get("x-vercel-forwarded-for");
  if (vercelForwarded) return vercelForwarded.split(",")[0].trim();
  const realIp = request.headers.get("x-real-ip");
  if (realIp) return realIp.trim();
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return "unknown";
}

function pruneExpiredAttempts(now: number): void {
  for (const [key, value] of failedAttempts) {
    if (now > value.resetAt) {
      failedAttempts.delete(key);
    }
  }
  while (failedAttempts.size >= MAX_TRACKED_IPS) {
    const oldestKey = failedAttempts.keys().next().value;
    if (!oldestKey) break;
    failedAttempts.delete(oldestKey);
  }
}

function isRateLimited(ip: string): boolean {
  const record = failedAttempts.get(ip);
  if (!record) return false;
  if (Date.now() > record.resetAt) {
    failedAttempts.delete(ip);
    return false;
  }
  return record.count >= MAX_ATTEMPTS;
}

function recordFailure(ip: string): void {
  const now = Date.now();
  if (failedAttempts.size >= MAX_TRACKED_IPS) {
    pruneExpiredAttempts(now);
  }
  const record = failedAttempts.get(ip);
  if (!record || now > record.resetAt) {
    failedAttempts.set(ip, { count: 1, resetAt: now + WINDOW_MS });
  } else {
    record.count += 1;
  }
}

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  return NextResponse.json(
    { authenticated },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Origen no permitido." }, { status: 403 });
  }
  if (!hasJsonContentType(request)) {
    return NextResponse.json(
      { error: "Tipo de contenido no permitido." },
      { status: 415 }
    );
  }

  const ip = getClientIp(request);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      {
        error:
          "Demasiados intentos fallidos. Espera 15 minutos antes de volver a intentar.",
      },
      { status: 429 }
    );
  }

  const expected = getExpectedAdminPassword();
  if (!expected) {
    return NextResponse.json(
      {
        error:
          "El acceso de administración no está disponible en este momento.",
      },
      { status: 503 }
    );
  }

  let body: { password?: string };
  try {
    body = (await request.json()) as { password?: string };
  } catch {
    return NextResponse.json({ error: "Solicitud inválida." }, { status: 400 });
  }

  const password = typeof body.password === "string" ? body.password : "";
  if (!verifyPassword(password, expected)) {
    recordFailure(ip);
    return NextResponse.json(
      { error: "Contraseña incorrecta. Intenta nuevamente." },
      { status: 401 }
    );
  }

  failedAttempts.delete(ip);

  const token = createSessionToken();
  const response = NextResponse.json({ authenticated: true });
  response.cookies.set({
    name: ADMIN_COOKIE_NAME,
    value: token,
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8,
  });
  return response;
}

export async function DELETE(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Origen no permitido." }, { status: 403 });
  }
  const response = NextResponse.json({ authenticated: false });
  response.cookies.set({
    name: ADMIN_COOKIE_NAME,
    value: "",
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return response;
}
