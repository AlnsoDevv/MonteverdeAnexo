import cmsStore from "./cms-store.json";
import {
  ADMISSION_DOCUMENTS_REQUIRED,
  ADMISSION_STEPS,
  ANNOUNCEMENTS,
  BANK_ACCOUNT,
  CAMPUSES,
  COMMUNITY_POSTS,
  DIRECTIVOS,
  DOCUMENTS,
  FAQ_ITEMS,
  SITE_INFO,
  SUPPLY_LISTS,
} from "./data";
import type {
  AdmissionStep,
  AnnouncementItem,
  BankAccountInfo,
  CalendarEvent,
  CampusLocation,
  CommunityPost,
  DirectorContact,
  FaqItem,
  InstitutionalDocument,
  NewsItem,
  SupplyListItem,
} from "./types";

export interface StoredGalleryPhoto {
  id: string;
  src: string;
  title: string;
  alt: string;
}

export interface CmsStoreData {
  news: NewsItem[];
  calendarEvents: CalendarEvent[];
  documents?: InstitutionalDocument[];
  supplyLists?: SupplyListItem[];
  galleryPhotos?: StoredGalleryPhoto[];
}

export function readCmsStore(): CmsStoreData {
  if (typeof window === "undefined") {
    try {
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      const fs = require("node:fs") as typeof import("node:fs");
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      const path = require("node:path") as typeof import("node:path");
      const filePath = path.join(
        process.cwd(),
        "src",
        "lib",
        "content",
        "cms-store.json"
      );
      if (fs.existsSync(filePath)) {
        const raw = fs.readFileSync(filePath, "utf-8");
        return JSON.parse(raw) as CmsStoreData;
      }
    } catch {
      // Fallback al bundle estático
    }
  }
  return cmsStore as CmsStoreData;
}

/**
 * Capa de repositorio desacoplada (CMS-ready).
 * Lee Circulares, Calendario, Reglamentos, Listas de Útiles y Galería desde `cms-store.json`
 * (actualizable desde `/admin` en local o vía GitHub API en Vercel sin base de datos).
 */
export const contentRepository = {
  getSiteInfo: () => SITE_INFO,
  getAnnouncements: (): AnnouncementItem[] => ANNOUNCEMENTS,
  getCampuses: (): CampusLocation[] => CAMPUSES,
  getBankAccount: (): BankAccountInfo => BANK_ACCOUNT,
  getAdmissionSteps: (): AdmissionStep[] => ADMISSION_STEPS,
  getAdmissionDocumentsRequired: (): string[] => ADMISSION_DOCUMENTS_REQUIRED,
  getNews: (): NewsItem[] =>
    [...readCmsStore().news].sort((a, b) =>
      b.publishedAt.localeCompare(a.publishedAt)
    ),
  getFeaturedNews: (limit = 3): NewsItem[] =>
    contentRepository.getNews().slice(0, limit),
  getNewsBySlug: (slug: string): NewsItem | undefined =>
    readCmsStore().news.find((item) => item.slug === slug),
  getDocuments: (): InstitutionalDocument[] =>
    readCmsStore().documents ?? DOCUMENTS,
  getCommunityPosts: (): CommunityPost[] => COMMUNITY_POSTS,
  getFaqs: (): FaqItem[] => FAQ_ITEMS,
  getCalendarEvents: (): CalendarEvent[] => readCmsStore().calendarEvents,
  getSupplyLists: (): SupplyListItem[] =>
    readCmsStore().supplyLists ?? SUPPLY_LISTS,
  getDirectivos: (): DirectorContact[] => DIRECTIVOS,
  getStoredGalleryPhotos: (): StoredGalleryPhoto[] | undefined =>
    readCmsStore().galleryPhotos,
};

export function formatChileanDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return new Intl.DateTimeFormat("es-CL", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

/**
 * Convierte enlaces de vista de Google Drive (/file/d/ID/view) en descarga directa de PDF,
 * valida que el protocolo sea seguro en render, y mantiene intactas las rutas locales (/docs/...).
 */
export function toPdfDownloadUrl(url: string): string {
  const trimmed = url.trim();
  if (
    trimmed.startsWith("/") &&
    !trimmed.startsWith("//") &&
    !trimmed.includes("\\")
  ) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return "#";
    }
    if (parsed.hostname.toLowerCase() === "drive.google.com") {
      const match = parsed.pathname.match(/^\/file\/d\/([a-zA-Z0-9_-]+)/);
      if (match && match[1]) {
        return `https://drive.google.com/uc?export=download&id=${encodeURIComponent(match[1])}`;
      }
    }
    return parsed.toString();
  } catch {
    return "#";
  }
}
