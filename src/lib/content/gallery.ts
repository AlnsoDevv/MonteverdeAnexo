import fs from "node:fs";
import path from "node:path";
import { contentRepository } from "./repository";

export interface GalleryPhoto {
  filename: string;
  src: string;
  alt: string;
  title: string;
  subtitle: string;
  isUserUploaded: boolean;
}

const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);
const DEFAULT_GENERATED = new Set([
  "hero-campus.jpg",
  "comunidad-aula.jpg",
  "sede-deportes.jpg",
]);

const KNOWN_CAPTIONS: Record<string, { title: string; subtitle: string }> = {
  entrada: {
    title: "Acceso Principal",
    subtitle: "Fachada oficial del Colegio Monteverde en Peñalolén.",
  },
  entrada2: {
    title: "Ingreso al Establecimiento",
    subtitle: "Espacio de bienvenida para estudiantes y familias.",
  },
  "escalera 1": {
    title: "Infraestructura Escolar",
    subtitle: "Circulaciones amplias y seguras para toda la comunidad.",
  },
  patio: {
    title: "Patio y Gimnasio Techado",
    subtitle: "Encuentros deportivos, recreación y actos comunitarios.",
  },
  patiokinder: {
    title: "Patio Educación Parvularia",
    subtitle: "Ambiente lúdico y protegido para nuestros estudiantes de Kínder.",
  },
  sala: {
    title: "Salas de Clases",
    subtitle: "Espacios preparados para el aprendizaje diario y el trabajo en equipo.",
  },
};

function formatPhotoMeta(filename: string): {
  alt: string;
  title: string;
  subtitle: string;
} {
  const base = path.parse(filename).name;
  const normalized = base.toLowerCase().replace(/[-_]+/g, " ").trim();
  const known = KNOWN_CAPTIONS[normalized];
  if (known) {
    return {
      alt: `Colegio Monteverde — ${known.title}`,
      title: known.title,
      subtitle: known.subtitle,
    };
  }
  const cleaned = base
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const label =
    !cleaned || /^img\s*\d*$/i.test(cleaned) || /^\d+$/.test(cleaned)
      ? "Vida Escolar"
      : `${cleaned.charAt(0).toUpperCase()}${cleaned.slice(1)}`;
  return {
    alt: `Colegio Monteverde — ${label}`,
    title: label,
    subtitle: "Espacios y vida escolar en Colegio Monteverde.",
  };
}

function scanDirectory(dirPath: string, urlPrefix: string): GalleryPhoto[] {
  if (!fs.existsSync(dirPath)) return [];
  try {
    const entries = fs.readdirSync(dirPath, { withFileTypes: true });
    return entries
      .filter((entry) => entry.isFile())
      .map((entry) => entry.name)
      .filter((name) => {
        const lower = name.toLowerCase();
        const ext = path.extname(lower);
        if (!IMAGE_EXTENSIONS.has(ext)) return false;
        if (lower.startsWith("escudo-monteverde")) return false;
        return true;
      })
      .map((filename) => {
        const meta = formatPhotoMeta(filename);
        return {
          filename,
          src: `${urlPrefix}/${encodeURIComponent(filename)}`,
          alt: meta.alt,
          title: meta.title,
          subtitle: meta.subtitle,
          isUserUploaded: !DEFAULT_GENERATED.has(filename.toLowerCase()),
        };
      });
  } catch {
    return [];
  }
}

/**
 * Descubre automáticamente las fotos agregadas en `public/images/` y (si existe) en `images/`.
 * Prioriza las fotos reales agregadas por el usuario sobre las de apoyo generadas.
 */
export function getSchoolPhotos(): GalleryPhoto[] {
  const stored = contentRepository.getStoredGalleryPhotos();
  if (stored && stored.length > 0) {
    return stored.map((item) => ({
      filename: item.id,
      src: item.src,
      alt: item.alt || `Colegio Monteverde — ${item.title}`,
      title: item.title,
      subtitle: "Colegio Monteverde · Peñalolén",
      isUserUploaded: true,
    }));
  }

  const root = process.cwd();
  const fromPublic = scanDirectory(path.join(root, "public", "images"), "/images");
  const fromRootImages = scanDirectory(path.join(root, "images"), "/api/campus-photo");

  const combined = [...fromPublic, ...fromRootImages];
  const userPhotos = combined.filter((p) => p.isUserUploaded);
  const defaultPhotos = combined.filter((p) => !p.isUserUploaded);

  return userPhotos.length > 0 ? userPhotos : defaultPhotos;
}
