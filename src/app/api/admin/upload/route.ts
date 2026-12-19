import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin/session";

export const runtime = "nodejs";

const ALLOWED_IMAGE_TYPES = new Map<string, string>([
  ["image/jpeg", ".jpg"],
  ["image/png", ".png"],
  ["image/webp", ".webp"],
]);

const MAX_IMAGE_BYTES = 4 * 1024 * 1024; // 4 MB
const MAX_PDF_BYTES = 10 * 1024 * 1024; // 10 MB

function sanitizeBaseName(name: string): string {
  const raw = path.parse(name).name;
  const clean = raw
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 45);
  return clean || "archivo";
}

function hasGitHubStorage(): boolean {
  return Boolean(
    process.env.GITHUB_TOKEN &&
      process.env.GITHUB_OWNER &&
      process.env.GITHUB_REPO
  );
}

async function uploadFileToGitHub(
  repoPath: string,
  buffer: Buffer,
  commitMessage: string
): Promise<void> {
  const token = process.env.GITHUB_TOKEN!;
  const owner = process.env.GITHUB_OWNER!;
  const repo = process.env.GITHUB_REPO!;
  const branch = process.env.GITHUB_BRANCH || "main";
  const apiUrl = `https://api.github.com/repos/${owner}/${repo}/contents/${repoPath}`;

  const res = await fetch(apiUrl, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "User-Agent": "colegio-monteverde-admin",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      message: commitMessage,
      content: buffer.toString("base64"),
      branch,
    }),
  });

  if (!res.ok) {
    throw new Error(`No se pudo subir el archivo a GitHub (${res.status}).`);
  }
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "No autorizado." }, { status: 401 });
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { error: "No se pudo leer el archivo enviado." },
      { status: 400 }
    );
  }

  const file = formData.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json(
      { error: "Selecciona un archivo válido." },
      { status: 400 }
    );
  }

  const isPdf =
    file.type === "application/pdf" ||
    file.name.toLowerCase().endsWith(".pdf");
  const imageExt = ALLOWED_IMAGE_TYPES.get(file.type);

  if (!isPdf && !imageExt) {
    return NextResponse.json(
      { error: "Solo se permiten archivos PDF o imágenes JPG, PNG o WEBP." },
      { status: 400 }
    );
  }

  const maxBytes = isPdf ? MAX_PDF_BYTES : MAX_IMAGE_BYTES;
  if (file.size > maxBytes) {
    return NextResponse.json(
      {
        error: isPdf
          ? "El PDF supera los 10 MB. Comprímelo antes de subirlo."
          : "La imagen supera los 4 MB. Comprímela antes de subirla.",
      },
      { status: 400 }
    );
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const folder = isPdf ? "docs" : "images";
  const prefix = isPdf ? "doc" : "galeria";
  const ext = isPdf ? ".pdf" : imageExt;
  const filename = `${prefix}-${Date.now()}-${sanitizeBaseName(file.name)}${ext}`;
  const publicUrl = `/${folder}/${filename}`;
  const repoPath = `public/${folder}/${encodeURIComponent(filename)}`;

  try {
    if (hasGitHubStorage()) {
      await uploadFileToGitHub(
        repoPath,
        buffer,
        `Subir ${isPdf ? "PDF" : "foto"} desde panel admin: ${filename}`
      );
      return NextResponse.json({ ok: true, src: publicUrl, filename });
    }

    if (process.env.NODE_ENV !== "production") {
      const destDir = path.join(process.cwd(), "public", folder);
      fs.mkdirSync(destDir, { recursive: true });
      fs.writeFileSync(path.join(destDir, filename), buffer);
      return NextResponse.json({ ok: true, src: publicUrl, filename });
    }

    return NextResponse.json(
      {
        error:
          "En Vercel falta configurar GITHUB_TOKEN, GITHUB_OWNER y GITHUB_REPO para subir archivos desde el computador.",
      },
      { status: 503 }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Error al subir el archivo.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
