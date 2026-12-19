import fs from "node:fs";
import path from "node:path";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import {
  hasJsonContentType,
  isAdminAuthenticated,
  isSameOriginRequest,
} from "@/lib/admin/session";
import { getSchoolPhotos } from "@/lib/content/gallery";
import {
  contentRepository,
  type StoredGalleryPhoto,
} from "@/lib/content/repository";
import type {
  CalendarCategory,
  CalendarEvent,
  DocumentCategory,
  InstitutionalDocument,
  NewsCategory,
  NewsItem,
  SchoolLevel,
  SupplyListItem,
} from "@/lib/content/types";

export const runtime = "nodejs";

const STORE_RELATIVE_PATH = "src/lib/content/cms-store.json";
const MAX_BODY_BYTES = 512 * 1024; // 512 KB
const MAX_ITEMS_PER_COLLECTION = 300;
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function hasGitHubStorage(): boolean {
  return Boolean(
    process.env.GITHUB_TOKEN &&
      process.env.GITHUB_OWNER &&
      process.env.GITHUB_REPO
  );
}

function getStorageMode(): "github" | "local" | "demo-readonly" {
  if (hasGitHubStorage()) return "github";
  if (process.env.NODE_ENV !== "production") return "local";
  return "demo-readonly";
}

function isSafeUrl(url: string, allowRelative = false): boolean {
  if (
    allowRelative &&
    url.startsWith("/") &&
    !url.startsWith("//") &&
    !url.includes("\\")
  ) {
    return true;
  }
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

const VALID_NEWS_CATEGORIES = new Set<NewsCategory>([
  "Circular",
  "Noticia",
  "Admisión",
  "Comunidad",
]);

const VALID_CALENDAR_CATEGORIES = new Set<CalendarCategory>([
  "Académico",
  "Admisión",
  "Vacaciones",
  "Comunidad",
]);

const VALID_DOCUMENT_CATEGORIES = new Set<DocumentCategory>([
  "Protocolos",
  "Reglamento Interno",
  "Planes Institucionales",
  "Proyecto Educativo (PEI)",
]);

const VALID_SCHOOL_LEVELS = new Set<SchoolLevel>([
  "Educación Parvularia",
  "Enseñanza Básica",
  "Enseñanza Media",
]);

function asString(value: unknown, maxLen = 2000): string {
  return typeof value === "string" ? value.slice(0, maxLen) : "";
}

function asStringArray(
  value: unknown,
  maxItems = 50,
  maxLen = 2000
): string[] {
  return Array.isArray(value)
    ? value
        .filter((v): v is string => typeof v === "string")
        .slice(0, maxItems)
        .map((s) => s.slice(0, maxLen))
    : [];
}

function sanitizeNewsItem(item: NewsItem): NewsItem {
  const category = VALID_NEWS_CATEGORIES.has(item.category)
    ? item.category
    : "Circular";
  const sanitized: NewsItem = {
    id: asString(item.id),
    slug: asString(item.slug),
    title: asString(item.title),
    category,
    publishedAt: asString(item.publishedAt),
    summary: asString(item.summary),
    content: asStringArray(item.content),
  };
  if (Array.isArray(item.highlights)) {
    sanitized.highlights = asStringArray(item.highlights);
  }
  if (typeof item.externalDocumentUrl === "string" && item.externalDocumentUrl.trim().length > 0) {
    sanitized.externalDocumentUrl = item.externalDocumentUrl.trim();
  }
  if (typeof item.externalDocumentLabel === "string" && item.externalDocumentLabel.trim().length > 0) {
    sanitized.externalDocumentLabel = item.externalDocumentLabel.trim();
  }
  if (typeof item.featured === "boolean") {
    sanitized.featured = item.featured;
  }
  return sanitized;
}

function sanitizeCalendarEvent(event: CalendarEvent): CalendarEvent {
  const category = VALID_CALENDAR_CATEGORIES.has(event.category)
    ? event.category
    : "Académico";
  return {
    id: asString(event.id),
    month: asString(event.month),
    dayLabel: asString(event.dayLabel),
    title: asString(event.title),
    description: asString(event.description),
    category,
  };
}

function sanitizeDocument(doc: InstitutionalDocument): InstitutionalDocument {
  const category = VALID_DOCUMENT_CATEGORIES.has(doc.category)
    ? doc.category
    : "Protocolos";
  return {
    id: asString(doc.id),
    code: asString(doc.code),
    title: asString(doc.title),
    category,
    description: asString(doc.description),
    url: asString(doc.url).trim(),
    updatedYear: asString(doc.updatedYear),
    tags: asStringArray(doc.tags),
  };
}

function sanitizeSupplyList(sup: SupplyListItem): SupplyListItem {
  const level = VALID_SCHOOL_LEVELS.has(sup.level)
    ? sup.level
    : "Enseñanza Básica";
  return {
    id: asString(sup.id),
    grade: asString(sup.grade),
    level,
    year: asString(sup.year),
    includesReadingPlan: Boolean(sup.includesReadingPlan),
    url: asString(sup.url).trim(),
  };
}

function sanitizeGalleryPhoto(photo: StoredGalleryPhoto): StoredGalleryPhoto {
  return {
    id: asString(photo.id),
    src: asString(photo.src).trim(),
    title: asString(photo.title),
    alt: asString(photo.alt),
  };
}

async function saveToGitHub(jsonContent: string): Promise<void> {
  const token = process.env.GITHUB_TOKEN!;
  const owner = encodeURIComponent(process.env.GITHUB_OWNER!);
  const repo = encodeURIComponent(process.env.GITHUB_REPO!);
  const branch = process.env.GITHUB_BRANCH || "main";
  const apiUrl = `https://api.github.com/repos/${owner}/${repo}/contents/${STORE_RELATIVE_PATH}`;

  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.github+json",
    "User-Agent": "colegio-monteverde-admin",
    "Content-Type": "application/json",
  };

  const getRes = await fetch(`${apiUrl}?ref=${encodeURIComponent(branch)}`, {
    headers,
    cache: "no-store",
    signal: AbortSignal.timeout(15_000),
  });

  if (!getRes.ok) {
    throw new Error(`GitHub read failed (${getRes.status})`);
  }

  const currentFile = (await getRes.json()) as { sha?: string };
  const putRes = await fetch(apiUrl, {
    method: "PUT",
    headers,
    body: JSON.stringify({
      message: "Actualización desde Panel Administrador Colegio Monteverde",
      content: Buffer.from(jsonContent, "utf-8").toString("base64"),
      sha: currentFile.sha,
      branch,
    }),
    signal: AbortSignal.timeout(15_000),
  });

  if (!putRes.ok) {
    throw new Error(`GitHub write failed (${putRes.status})`);
  }
}

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "No autorizado." }, { status: 401 });
  }

  const storedPhotos = contentRepository.getStoredGalleryPhotos();
  const galleryPhotos: StoredGalleryPhoto[] =
    storedPhotos && storedPhotos.length > 0
      ? storedPhotos
      : getSchoolPhotos().map((p, idx) => ({
          id: `photo-${idx + 1}`,
          src: p.src,
          title: p.title,
          alt: p.alt,
        }));

  return NextResponse.json(
    {
      news: contentRepository.getNews(),
      calendarEvents: contentRepository.getCalendarEvents(),
      documents: contentRepository.getDocuments(),
      supplyLists: contentRepository.getSupplyLists(),
      galleryPhotos,
      storageMode: getStorageMode(),
    },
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
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "No autorizado." }, { status: 401 });
  }

  let rawText: string;
  try {
    rawText = await request.text();
  } catch {
    return NextResponse.json({ error: "Solicitud inválida." }, { status: 400 });
  }

  if (Buffer.byteLength(rawText, "utf-8") > MAX_BODY_BYTES) {
    return NextResponse.json(
      { error: "El contenido supera el tamaño máximo permitido." },
      { status: 413 }
    );
  }

  let body: {
    news?: NewsItem[];
    calendarEvents?: CalendarEvent[];
    documents?: InstitutionalDocument[];
    supplyLists?: SupplyListItem[];
    galleryPhotos?: StoredGalleryPhoto[];
  };

  try {
    body = JSON.parse(rawText) as typeof body;
  } catch {
    return NextResponse.json({ error: "JSON inválido." }, { status: 400 });
  }

  const isObject = (v: unknown): v is Record<string, unknown> =>
    typeof v === "object" && v !== null && !Array.isArray(v);

  if (
    !isObject(body) ||
    !Array.isArray(body.news) ||
    !Array.isArray(body.calendarEvents) ||
    !Array.isArray(body.documents) ||
    !Array.isArray(body.supplyLists) ||
    !Array.isArray(body.galleryPhotos) ||
    body.news.length > MAX_ITEMS_PER_COLLECTION ||
    body.calendarEvents.length > MAX_ITEMS_PER_COLLECTION ||
    body.documents.length > MAX_ITEMS_PER_COLLECTION ||
    body.supplyLists.length > MAX_ITEMS_PER_COLLECTION ||
    body.galleryPhotos.length > MAX_ITEMS_PER_COLLECTION ||
    !body.news.every(isObject) ||
    !body.calendarEvents.every(isObject) ||
    !body.documents.every(isObject) ||
    !body.supplyLists.every(isObject) ||
    !body.galleryPhotos.every(isObject)
  ) {
    return NextResponse.json(
      { error: "Faltan colecciones válidas para guardar." },
      { status: 400 }
    );
  }

  for (const item of body.news) {
    if (!item.title?.trim() || !item.slug?.trim() || !item.summary?.trim()) {
      return NextResponse.json(
        { error: "Todas las circulares deben tener título y resumen." },
        { status: 400 }
      );
    }
    if (!SLUG_PATTERN.test(item.slug.trim())) {
      return NextResponse.json(
        { error: `El identificador (slug) de "${item.title}" contiene caracteres no válidos.` },
        { status: 400 }
      );
    }
    if (
      item.externalDocumentUrl &&
      item.externalDocumentUrl.trim().length > 0 &&
      !isSafeUrl(item.externalDocumentUrl.trim(), true)
    ) {
      return NextResponse.json(
        {
          error: `El enlace en "${item.title}" debe ser un PDF subido (/docs/...) o comenzar con https://`,
        },
        { status: 400 }
      );
    }
  }

  for (const doc of body.documents) {
    if (!doc.title?.trim() || !isSafeUrl(doc.url?.trim() ?? "", true)) {
      return NextResponse.json(
        {
          error: `El reglamento "${doc.title || "sin título"}" necesita un PDF subido o un enlace válido.`,
        },
        { status: 400 }
      );
    }
  }

  for (const sup of body.supplyLists) {
    if (!sup.grade?.trim() || !isSafeUrl(sup.url?.trim() ?? "", true)) {
      return NextResponse.json(
        {
          error: `La lista de útiles de "${sup.grade || "sin curso"}" necesita un PDF subido o un enlace válido.`,
        },
        { status: 400 }
      );
    }
  }

  for (const photo of body.galleryPhotos) {
    if (!photo.title?.trim() || !isSafeUrl(photo.src?.trim() ?? "", true)) {
      return NextResponse.json(
        {
          error: `La fotografía "${photo.title || "sin título"}" necesita una imagen válida.`,
        },
        { status: 400 }
      );
    }
  }

  const sanitizedPayload = {
    news: body.news.map(sanitizeNewsItem),
    calendarEvents: body.calendarEvents.map(sanitizeCalendarEvent),
    documents: body.documents.map(sanitizeDocument),
    supplyLists: body.supplyLists.map(sanitizeSupplyList),
    galleryPhotos: body.galleryPhotos.map(sanitizeGalleryPhoto),
  };

  const serialized = JSON.stringify(sanitizedPayload, null, 2);

  const mode = getStorageMode();

  try {
    if (mode === "github") {
      await saveToGitHub(serialized);
      return NextResponse.json({
        ok: true,
        mode,
        message:
          "¡Cambios guardados y publicados! La página web se actualizará automáticamente en aproximadamente 30 segundos.",
      });
    }

    if (mode === "local") {
      const storePath = path.join(
        process.cwd(),
        "src",
        "lib",
        "content",
        "cms-store.json"
      );
      fs.writeFileSync(storePath, `${serialized}\n`, "utf-8");
      revalidatePath("/");
      revalidatePath("/noticias");
      revalidatePath("/documentos");
      revalidatePath("/colegio");
      return NextResponse.json({
        ok: true,
        mode,
        message:
          "¡Cambios guardados y publicados! En producción la actualización toma aproximadamente 30 segundos en reflejarse en la web.",
      });
    }

    return NextResponse.json(
      {
        error:
          "El almacenamiento de contenidos no está habilitado en este entorno.",
      },
      { status: 503 }
    );
  } catch (err) {
    console.error("[admin/content] Error al guardar cambios:", err);
    return NextResponse.json(
      { error: "No se pudieron guardar los cambios. Intenta nuevamente." },
      { status: 500 }
    );
  }
}
