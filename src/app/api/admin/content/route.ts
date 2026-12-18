import fs from "node:fs";
import path from "node:path";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin/session";
import { contentRepository } from "@/lib/content/repository";
import type { CalendarEvent, NewsItem } from "@/lib/content/types";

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

function isSafeExternalUrl(url: string): boolean {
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

  // Obtener el SHA actual del archivo en GitHub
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

  return NextResponse.json(
    {
      news: contentRepository.getNews(),
      calendarEvents: contentRepository.getCalendarEvents(),
      storageMode: getStorageMode(),
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "No autorizado." }, { status: 401 });
  }

  let body: { news?: NewsItem[]; calendarEvents?: CalendarEvent[] };
  try {
    body = (await request.json()) as {
      news?: NewsItem[];
      calendarEvents?: CalendarEvent[];
    };
  } catch {
    return NextResponse.json({ error: "JSON inválido." }, { status: 400 });
  }

  if (!Array.isArray(body.news) || !Array.isArray(body.calendarEvents)) {
    return NextResponse.json(
      { error: "Faltan listas válidas de noticias o calendario." },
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
      !isSafeExternalUrl(item.externalDocumentUrl.trim())
    ) {
      return NextResponse.json(
        {
          error: `El enlace del documento en "${item.title}" debe comenzar con https://`,
        },
        { status: 400 }
      );
    }
  }

  const serialized = JSON.stringify(
    { news: body.news, calendarEvents: body.calendarEvents },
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
          "Cambios publicados correctamente. El sitio web se actualizará automáticamente en ~30 segundos.",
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
      return NextResponse.json({
        ok: true,
        mode,
        message:
          "Cambios guardados en cms-store.json. Ya están visibles en el sitio web.",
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
