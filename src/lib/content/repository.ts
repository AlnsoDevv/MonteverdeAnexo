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
  NEWS_ITEMS,
  SCHOOL_CALENDAR_EVENTS,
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

/**
 * Capa de repositorio desacoplada (CMS-ready).
 * En producción, reemplaza el cuerpo de estas funciones por consultas a Sanity, Strapi o Directus
 * sin modificar ninguna página ni componente de UI.
 */
export const contentRepository = {
  getSiteInfo: () => SITE_INFO,
  getAnnouncements: (): AnnouncementItem[] => ANNOUNCEMENTS,
  getCampuses: (): CampusLocation[] => CAMPUSES,
  getBankAccount: (): BankAccountInfo => BANK_ACCOUNT,
  getAdmissionSteps: (): AdmissionStep[] => ADMISSION_STEPS,
  getAdmissionDocumentsRequired: (): string[] => ADMISSION_DOCUMENTS_REQUIRED,
  getNews: (): NewsItem[] =>
    [...NEWS_ITEMS].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)),
  getFeaturedNews: (limit = 3): NewsItem[] =>
    contentRepository.getNews().slice(0, limit),
  getNewsBySlug: (slug: string): NewsItem | undefined =>
    NEWS_ITEMS.find((item) => item.slug === slug),
  getDocuments: (): InstitutionalDocument[] => DOCUMENTS,
  getCommunityPosts: (): CommunityPost[] => COMMUNITY_POSTS,
  getFaqs: (): FaqItem[] => FAQ_ITEMS,
  getCalendarEvents: (): CalendarEvent[] => SCHOOL_CALENDAR_EVENTS,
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
