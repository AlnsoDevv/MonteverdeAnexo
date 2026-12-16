import {
  ADMISSION_DOCUMENTS_REQUIRED,
  ADMISSION_STEPS,
  ANNOUNCEMENTS,
  BANK_ACCOUNT,
  CAMPUSES,
  COMMUNITY_POSTS,
  DOCUMENTS,
  NEWS_ITEMS,
  SITE_INFO,
} from "./data";
import type {
  AdmissionStep,
  AnnouncementItem,
  BankAccountInfo,
  CampusLocation,
  CommunityPost,
  InstitutionalDocument,
  NewsItem,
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
