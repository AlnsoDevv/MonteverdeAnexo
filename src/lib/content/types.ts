export type AnnouncementVariant = "urgent" | "info" | "event";

export interface AnnouncementItem {
  id: string;
  label: string;
  text: string;
  href: string;
  external?: boolean;
  variant: AnnouncementVariant;
}

export type NewsCategory = "Circular" | "Noticia" | "Admisión" | "Comunidad";

export interface NewsItem {
  id: string;
  slug: string;
  title: string;
  category: NewsCategory;
  publishedAt: string; // ISO YYYY-MM-DD
  summary: string;
  content: string[];
  highlights?: string[];
  externalDocumentUrl?: string;
  externalDocumentLabel?: string;
  featured?: boolean;
}

export type DocumentCategory =
  | "Protocolos"
  | "Reglamento Interno"
  | "Planes Institucionales"
  | "Proyecto Educativo (PEI)";

export interface InstitutionalDocument {
  id: string;
  code: string;
  title: string;
  category: DocumentCategory;
  description: string;
  url: string;
  updatedYear: string;
  tags: string[];
}

export interface CampusPhone {
  label: string;
  display: string;
  href: string;
}

export interface CampusLocation {
  id: string;
  name: string;
  subtitle: string;
  address: string;
  addressNote?: string;
  schedule: string;
  phones: CampusPhone[];
  mapEmbedUrl?: string;
}

export interface BankAccountInfo {
  bank: string;
  accountType: string;
  accountNumber: string;
  holder: string;
  rut: string;
  receiptEmail: string;
  receiptSubject: string;
}

export interface AdmissionStep {
  step: number;
  title: string;
  description: string;
}

export interface CommunityPost {
  id: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  image: string;
  imageAlt: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: "Admisión" | "Plataformas" | "Pagos y Becas" | "Funcionamiento";
}

export type CalendarCategory = "Académico" | "Admisión" | "Vacaciones" | "Comunidad";

export interface CalendarEvent {
  id: string;
  month: string;
  dayLabel: string;
  title: string;
  description: string;
  category: CalendarCategory;
}

export type SchoolLevel =
  | "Educación Parvularia"
  | "Enseñanza Básica"
  | "Enseñanza Media";

export interface SupplyListItem {
  id: string;
  grade: string;
  level: SchoolLevel;
  year: string;
  includesReadingPlan: boolean;
  url: string;
}

export interface DirectorContact {
  id: string;
  name: string;
  role: string;
  initials: string;
  email?: string;
}
