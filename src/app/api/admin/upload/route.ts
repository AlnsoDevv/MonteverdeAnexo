import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import {
  isAdminAuthenticated,
  isSameOriginRequest,
} from "@/lib/admin/session";

export const runtime = "nodejs";

type DetectedFileKind = "pdf" | "jpg" | "png" | "webp";

const ALLOWED_IMAGE_TYPES = new Map<string, "jpg" | "png" | "webp">([
  ["image/jpeg", "jpg"],
  ["image/png", "png"],
  ["image/webp", "webp"],
]);

const EXT_BY_KIND: Record<DetectedFileKind, string> = {
  pdf: ".pdf",
  jpg: ".jpg",
  png: ".png",
  webp: ".webp",
};

const MAX_IMAGE_BYTES = 4 * 1024 * 1024; // 4 MB
const MAX_PDF_BYTES = 10 * 1024 * 1024; // 10 MB

function detectFileKindByMagicBytes(buf: Buffer): DetectedFileKind | null {
  if (buf.length < 12) return null;

  // PDF: %PDF-
  if (
    buf[0] === 0x25 &&
    buf[1] === 0x50 &&
    buf[2] === 0x44 &&
    buf[3] === 0x46 &&
    buf[4] === 0x2d
  ) {
    return "pdf";
  }

  // JPEG: FF D8 FF
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return "jpg";
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47 &&
    buf[4] === 0x0d &&
    buf[5] === 0x0a &&
    buf[6] === 0x1a &&
    buf[7] === 0x0a
  ) {
    return "png";
  }

  // WEBP: RIFF....WEBP
  if (
    buf[0] === 0x52 &&
    buf[1] === 0x49 &&
    buf[2] === 0x46 &&
    buf[3] === 0x46 &&
    buf[8] === 0x57 &&
    buf[9] === 0x45 &&
    buf[10] === 0x42 &&
    buf[11] === 0x50
  ) {
    return "webp";
  }

  return null;
}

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
  const owner = encodeURIComponent(process.env.GITHUB_OWNER!);
  const repo = encodeURIComponent(process.env.GITHUB_REPO!);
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
    signal: AbortSignal.timeout(15_000),
  });

  if (!res.ok) {
    throw new Error(`GitHub upload failed (${res.status})`);
  }
}

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Origen no permitido." }, { status: 403 });
  }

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
  if (!(file instanceof File) || file.size === 0) {
    return NextResponse.json(
      { error: "Selecciona un archivo válido." },
      { status: 400 }
    );
  }

  const declaredPdf =
    file.name.toLowerCase().endsWith(".pdf") &&
    (file.type === "application/pdf" || file.type === "");
  const declaredImageKind = ALLOWED_IMAGE_TYPES.get(file.type);

  if (!declaredPdf && !declaredImageKind) {
    return NextResponse.json(
      { error: "Solo se permiten archivos PDF o imágenes JPG, PNG o WEBP." },
      { status: 400 }
    );
  }

  const maxBytes = declaredPdf ? MAX_PDF_BYTES : MAX_IMAGE_BYTES;
  if (file.size > maxBytes) {
    return NextResponse.json(
      {
        error: declaredPdf
          ? "El PDF supera los 10 MB. Comprímelo antes de subirlo."
          : "La imagen supera los 4 MB. Comprímela antes de subirla.",
      },
      { status: 400 }
    );
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const detectedKind = detectFileKindByMagicBytes(buffer);
  const expectedKind: DetectedFileKind = declaredPdf
    ? "pdf"
    : declaredImageKind!;

  if (!detectedKind || detectedKind !== expectedKind) {
    return NextResponse.json(
      {
        error:
          "El contenido real del archivo no coincide con un PDF o imagen JPG/PNG/WEBP válido.",
      },
      { status: 400 }
    );
  }

  const isPdf = detectedKind === "pdf";
  const folder = isPdf ? "docs" : "images";
  const prefix = isPdf ? "doc" : "galeria";
  const ext = EXT_BY_KIND[detectedKind];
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
          "El almacenamiento de archivos no está habilitado en este entorno.",
      },
      { status: 503 }
    );
  } catch (err) {
    console.error("[admin/upload] Error al subir archivo:", err);
    return NextResponse.json(
      { error: "No se pudo subir el archivo. Intenta nuevamente." },
      { status: 500 }
    );
  }
}
