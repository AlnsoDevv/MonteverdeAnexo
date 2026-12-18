import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function GET() {
  const imagePath = path.join(
    process.cwd(),
    "public",
    "images",
    "escudo-monteverde.jpg"
  );

  let base64 = "";
  try {
    const buffer = fs.readFileSync(imagePath);
    base64 = buffer.toString("base64");
  } catch {
    return new NextResponse("Favicon image not found", { status: 404 });
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="24 83 702 855">
  <defs>
    <clipPath id="shield">
      <path d="M 27 86 H 723 V 792 C 723 850 696 878 645 880 H 453 C 415 880 392 893 375 933 C 358 893 335 880 297 880 H 105 C 54 878 27 850 27 792 Z" />
    </clipPath>
  </defs>
  <image href="data:image/jpeg;base64,${base64}" x="0" y="0" width="750" height="1000" preserveAspectRatio="xMidYMid meet" clip-path="url(#shield)" />
</svg>`;

  return new NextResponse(svg, {
    status: 200,
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "public, max-age=86400, immutable",
    },
  });
}
