import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const MIME_BY_EXT: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".avif": "image/avif",
};

interface RouteContext {
  params: Promise<{ slug: string[] }>;
}

export async function GET(_request: Request, context: RouteContext) {
  const { slug } = await context.params;
  if (!slug || slug.length !== 1) {
    return new NextResponse("Not found", { status: 404 });
  }

  const filename = path.basename(slug[0]);
  const ext = path.extname(filename).toLowerCase();
  const mime = MIME_BY_EXT[ext];
  if (!mime) {
    return new NextResponse("Unsupported format", { status: 400 });
  }

  const imagesDir = path.join(process.cwd(), "images");
  const fullPath = path.join(imagesDir, filename);

  if (!fullPath.startsWith(imagesDir) || !fs.existsSync(fullPath)) {
    return new NextResponse("Not found", { status: 404 });
  }

  const buffer = fs.readFileSync(fullPath);
  return new NextResponse(buffer, {
    status: 200,
    headers: {
      "Content-Type": mime,
      "Cache-Control": "public, max-age=3600",
    },
  });
}
