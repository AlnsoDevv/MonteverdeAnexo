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

interface CmsStoreData {
  news: NewsItem[];
  calendarEvents: CalendarEvent[];
}

function readStore(): CmsStoreData {
  // En desarrollo/servidor Node, leemos el JSON más reciente si existe en disco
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
 * Lee Circulares/Noticias y Calendario desde `cms-store.json` (actualizable desde `/admin`
 * en local o vía GitHub API en producción sin necesidad de base de datos).
 */
export const contentRepository = {
  getSiteInfo: () => SITE_INFO,
  getAnnouncements: (): AnnouncementItem[] => ANNOUNCEMENTS,
  getCampuses: (): CampusLocation[] => CAMPUSES,
  getBankAccount: (): BankAccountInfo => BANK_ACCOUNT,
  getAdmissionSteps: (): AdmissionStep[] => ADMISSION_STEPS,
  getAdmissionDocumentsRequired: (): string[] => ADMISSION_DOCUMENTS_REQUIRED,
  getNews: (): NewsItem[] =>
    [...readStore().news].sort((a, b) =>
      b.publishedAt.localeCompare(a.publishedAt)
    ),
  getFeaturedNews: (limit = 3): NewsItem[] =>
    contentRepository.getNews().slice(0, limit),
  getNewsBySlug: (slug: string): NewsItem | undefined =>
    readStore().news.find((item) => item.slug === slug),
  getDocuments: (): InstitutionalDocument[] => DOCUMENTS,
  getCommunityPosts: (): CommunityPost[] => COMMUNITY_POSTS,
  getFaqs: (): FaqItem[] => FAQ_ITEMS,
  getCalendarEvents: (): CalendarEvent[] => readStore().calendarEvents,
  getSupplyLists: (): SupplyListItem[] => SUPPLY_LISTS,
  getDirectivos: (): DirectorContact[] => DIRECTIVOS,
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
