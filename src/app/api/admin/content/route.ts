import fs from "node:fs";
import path from "node:path";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin/session";
import { getSchoolPhotos } from "@/lib/content/gallery";
import {
  contentRepository,
  type StoredGalleryPhoto,
} from "@/lib/content/repository";
import type {
  CalendarEvent,
  InstitutionalDocument,
  NewsItem,
  SupplyListItem,
} from "@/lib/content/types";

export const runtime = "nodejs";

const STORE_RELATIVE_PATH = "src/lib/content/cms-store.json";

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
  if (allowRelative && url.startsWith("/")) return true;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

async function saveToGitHub(jsonContent: string): Promise<void> {
  const token = process.env.GITHUB_TOKEN!;
  const owner = process.env.GITHUB_OWNER!;
  const repo = process.env.GITHUB_REPO!;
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
  });

  if (!getRes.ok) {
    throw new Error(`No se pudo leer el archivo en GitHub (${getRes.status}).`);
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
  });

  if (!putRes.ok) {
    throw new Error(`No se pudo guardar en GitHub (${putRes.status}).`);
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
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "No autorizado." }, { status: 401 });
  }

  let body: {
    news?: NewsItem[];
    calendarEvents?: CalendarEvent[];
    documents?: InstitutionalDocument[];
    supplyLists?: SupplyListItem[];
    galleryPhotos?: StoredGalleryPhoto[];
  };

  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: "JSON inválido." }, { status: 400 });
  }

  if (
    !Array.isArray(body.news) ||
    !Array.isArray(body.calendarEvents) ||
    !Array.isArray(body.documents) ||
    !Array.isArray(body.supplyLists) ||
    !Array.isArray(body.galleryPhotos)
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

  const serialized = JSON.stringify(
    {
      news: body.news,
      calendarEvents: body.calendarEvents,
      documents: body.documents,
      supplyLists: body.supplyLists,
      galleryPhotos: body.galleryPhotos,
    },
    null,
    2
  );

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
          "En Vercel falta configurar GITHUB_TOKEN, GITHUB_OWNER y GITHUB_REPO para guardar cambios sin base de datos.",
      },
      { status: 503 }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Error al guardar cambios.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
