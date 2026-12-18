import type { MetadataRoute } from "next";
import { contentRepository } from "@/lib/content/repository";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://web.colegiomonteverde.cl";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/colegio",
    "/comunidad",
    "/admision",
    "/documentos",
    "/noticias",
    "/contacto",
  ].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: (route === "" || route === "/noticias"
      ? "weekly"
      : "monthly") as "weekly" | "monthly",
    priority: route === "" ? 1.0 : route === "/admision" ? 0.9 : 0.8,
  }));

  const newsRoutes = contentRepository.getNews().map((item) => ({
    url: `${SITE_URL}/noticias/${item.slug}`,
    lastModified: new Date(item.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...newsRoutes];
}
