"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import {
  BookOpen,
  CalendarDays,
  CheckCircle2,
  FileText,
  HelpCircle,
  Image as ImageIcon,
  Lock,
  LogOut,
  Pencil,
  Plus,
  Save,
  Shield,
  Trash2,
  Upload,
} from "lucide-react";
import { SchoolCrest } from "@/components/SchoolCrest";
import type { StoredGalleryPhoto } from "@/lib/content/repository";
import type {
  CalendarCategory,
  CalendarEvent,
  DocumentCategory,
  InstitutionalDocument,
  NewsCategory,
  NewsItem,
  SchoolLevel,
  SupplyListItem,
} from "@/lib/content/types";

type ActiveTab = "news" | "calendar" | "documents" | "supplies" | "gallery";

const NEWS_CATEGORIES: NewsCategory[] = [
  "Circular",
  "Noticia",
  "Admisión",
  "Comunidad",
];

const CALENDAR_CATEGORIES: CalendarCategory[] = [
  "Académico",
  "Admisión",
  "Vacaciones",
  "Comunidad",
];

const DOCUMENT_CATEGORIES: DocumentCategory[] = [
  "Protocolos",
  "Reglamento Interno",
  "Planes Institucionales",
  "Proyecto Educativo (PEI)",
];

const SCHOOL_LEVELS: SchoolLevel[] = [
  "Educación Parvularia",
  "Enseñanza Básica",
  "Enseñanza Media",
];

const MONTHS = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre",
];

const MONTH_ABBR: Record<string, string> = {
  Enero: "Ene",
  Febrero: "Feb",
  Marzo: "Mar",
  Abril: "Abr",
  Mayo: "May",
  Junio: "Jun",
  Julio: "Jul",
  Agosto: "Ago",
  Septiembre: "Sep",
  Octubre: "Oct",
  Noviembre: "Nov",
  Diciembre: "Dic",
};

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 70);
}

export function AdminDashboard() {
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  const [activeTab, setActiveTab] = useState<ActiveTab>("news");
  const [news, setNews] = useState<NewsItem[]>([]);
  const [calendarEvents, setCalendarEvents] = useState<CalendarEvent[]>([]);
  const [documents, setDocuments] = useState<InstitutionalDocument[]>([]);
  const [supplyLists, setSupplyLists] = useState<SupplyListItem[]>([]);
  const [galleryPhotos, setGalleryPhotos] = useState<StoredGalleryPhoto[]>([]);

  const [storageMode, setStorageMode] = useState<string>("local");
  const [contentLoaded, setContentLoaded] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // --- Estado formulario Circulares / Noticias ---
  const [editingNewsId, setEditingNewsId] = useState<string | null>(null);
  const [showNewsForm, setShowNewsForm] = useState(false);
  const [newsTitle, setNewsTitle] = useState("");
  const [newsCategory, setNewsCategory] = useState<NewsCategory>("Circular");
  const [newsDate, setNewsDate] = useState(
    new Date().toISOString().slice(0, 10)
  );
  const [newsSummary, setNewsSummary] = useState("");
  const [newsBody, setNewsBody] = useState("");
  const [newsDocUrl, setNewsDocUrl] = useState("");
  const [newsDocLabel, setNewsDocLabel] = useState("");

  // --- Estado formulario Calendario ---
  const [editingCalId, setEditingCalId] = useState<string | null>(null);
  const [showCalForm, setShowCalForm] = useState(false);
  const [calStartDay, setCalStartDay] = useState("");
  const [calEndDay, setCalEndDay] = useState("");
  const [calMonth, setCalMonth] = useState("Marzo");
  const [calCategory, setCalCategory] = useState<CalendarCategory>("Académico");
  const [calTitle, setCalTitle] = useState("");
  const [calDesc, setCalDesc] = useState("");

  // --- Estado formulario Reglamentos / Protocolos ---
  const [editingDocId, setEditingDocId] = useState<string | null>(null);
  const [showDocForm, setShowDocForm] = useState(false);
  const [docCode, setDocCode] = useState("");
  const [docTitle, setDocTitle] = useState("");
  const [docCategory, setDocCategory] =
    useState<DocumentCategory>("Protocolos");
  const [docDesc, setDocDesc] = useState("");
  const [docUrl, setDocUrl] = useState("");
  const [docYear, setDocYear] = useState("2026");
  const [docTags, setDocTags] = useState("");

  // --- Estado formulario Listas de Útiles ---
  const [editingSupId, setEditingSupId] = useState<string | null>(null);
  const [showSupForm, setShowSupForm] = useState(false);
  const [supGrade, setSupGrade] = useState("");
  const [supLevel, setSupLevel] = useState<SchoolLevel>("Enseñanza Básica");
  const [supYear, setSupYear] = useState("2026");
  const [supReading, setSupReading] = useState(true);
  const [supUrl, setSupUrl] = useState("");

  // --- Estado formulario Galería de Fotos ---
  const [showPhotoForm, setShowPhotoForm] = useState(false);
  const [photoTitle, setPhotoTitle] = useState("");
  const [photoSrc, setPhotoSrc] = useState("");
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [uploadingPdf, setUploadingPdf] = useState(false);

  const loadContent = async () => {
    try {
      const res = await fetch("/api/admin/content", { cache: "no-store" });
      if (!res.ok) {
        setContentLoaded(false);
        setFeedback({
          type: "error",
          text: "No se pudo cargar el contenido actual. Recarga la página antes de guardar cambios.",
        });
        return;
      }
      const data = (await res.json()) as {
        news: NewsItem[];
        calendarEvents: CalendarEvent[];
        documents: InstitutionalDocument[];
        supplyLists: SupplyListItem[];
        galleryPhotos: StoredGalleryPhoto[];
        storageMode: string;
      };
      setNews(data.news);
      setCalendarEvents(data.calendarEvents);
      setDocuments(data.documents);
      setSupplyLists(data.supplyLists);
      setGalleryPhotos(data.galleryPhotos);
      setStorageMode(data.storageMode);
      setContentLoaded(true);
      setHasUnsavedChanges(false);
    } catch {
      setContentLoaded(false);
      setFeedback({
        type: "error",
        text: "Error de conexión al cargar el contenido. Recarga la página antes de guardar.",
      });
    }
  };

  useEffect(() => {
    const check = async () => {
      try {
        const res = await fetch("/api/admin/auth", { cache: "no-store" });
        const data = (await res.json()) as { authenticated: boolean };
        if (data.authenticated) {
          setAuthenticated(true);
          await loadContent();
        }
      } finally {
        setCheckingAuth(false);
      }
    };
    check();
  }, []);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setLoggingIn(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setAuthError(data.error ?? "No se pudo iniciar sesión.");
        return;
      }
      setPassword("");
      setAuthenticated(true);
      await loadContent();
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
    setContentLoaded(false);
    setFeedback(null);
  };

  const handleSaveAll = async () => {
    if (!contentLoaded) {
      setFeedback({
        type: "error",
        text: "No se puede guardar porque el contenido inicial no se cargó correctamente.",
      });
      return;
    }
    setSaving(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          news,
          calendarEvents,
          documents,
          supplyLists,
          galleryPhotos,
        }),
      });
      const data = (await res.json()) as { message?: string; error?: string };
      if (!res.ok) {
        setFeedback({
          type: "error",
          text: data.error ?? "No se pudieron guardar los cambios.",
        });
        return;
      }
      setHasUnsavedChanges(false);
      setFeedback({
        type: "success",
        text:
          data.message ??
          "¡Cambios guardados y publicados! La actualización se reflejará en la página web en aproximadamente 30 segundos.",
      });
    } finally {
      setSaving(false);
    }
  };

  // --- Handlers Circulares ---
  const openNewNewsForm = () => {
    setEditingNewsId(null);
    setNewsTitle("");
    setNewsCategory("Circular");
    setNewsDate(new Date().toISOString().slice(0, 10));
    setNewsSummary("");
    setNewsBody("");
    setNewsDocUrl("");
    setNewsDocLabel("");
    setShowNewsForm(true);
    setFeedback(null);
  };

  const openEditNewsForm = (item: NewsItem) => {
    setEditingNewsId(item.id);
    setNewsTitle(item.title);
    setNewsCategory(item.category);
    setNewsDate(item.publishedAt);
    setNewsSummary(item.summary);
    setNewsBody(item.content.join("\n\n"));
    setNewsDocUrl(item.externalDocumentUrl ?? "");
    setNewsDocLabel(item.externalDocumentLabel ?? "");
    setShowNewsForm(true);
    setFeedback(null);
  };

  const submitNewsForm = (e: FormEvent) => {
    e.preventDefault();
    const paragraphs = newsBody
      .split(/\n+/)
      .map((p) => p.trim())
      .filter(Boolean);

    const newItem: NewsItem = {
      id: editingNewsId ?? `news-${Date.now()}`,
      slug: editingNewsId
        ? news.find((n) => n.id === editingNewsId)?.slug ?? slugify(newsTitle)
        : `${slugify(newsTitle)}-${newsDate.slice(0, 4)}`,
      title: newsTitle.trim(),
      category: newsCategory,
      publishedAt: newsDate,
      summary: newsSummary.trim(),
      content: paragraphs.length > 0 ? paragraphs : [newsSummary.trim()],
      ...(newsDocUrl.trim()
        ? {
            externalDocumentUrl: newsDocUrl.trim(),
            externalDocumentLabel:
              newsDocLabel.trim() || "Descargar documento PDF",
          }
        : {}),
    };

    setNews((prev) =>
      editingNewsId
        ? prev.map((item) => (item.id === editingNewsId ? newItem : item))
        : [newItem, ...prev]
    );
    setShowNewsForm(false);
    setHasUnsavedChanges(true);
  };

  // --- Handlers Calendario ---
  const openNewCalForm = () => {
    setEditingCalId(null);
    setCalStartDay("1");
    setCalEndDay("");
    setCalMonth("Marzo");
    setCalCategory("Académico");
    setCalTitle("");
    setCalDesc("");
    setShowCalForm(true);
    setFeedback(null);
  };

  const openEditCalForm = (ev: CalendarEvent) => {
    setEditingCalId(ev.id);
    const nums = ev.dayLabel.match(/\d+/g);
    setCalStartDay(nums?.[0] ?? "");
    setCalEndDay(nums?.[1] ?? "");
    setCalMonth(ev.month);
    setCalCategory(ev.category);
    setCalTitle(ev.title);
    setCalDesc(ev.description);
    setShowCalForm(true);
    setFeedback(null);
  };

  const submitCalForm = (e: FormEvent) => {
    e.preventDefault();
    const startNum = calStartDay ? Math.min(31, Math.max(1, Number(calStartDay))) : null;
    const endNum = calEndDay ? Math.min(31, Math.max(1, Number(calEndDay))) : null;

    if (startNum !== null && endNum !== null && endNum < startNum) {
      setFeedback({
        type: "error",
        text: "El día de término no puede ser menor al día de inicio.",
      });
      return;
    }

    const abbr = MONTH_ABBR[calMonth] ?? calMonth.slice(0, 3);
    const computedLabel =
      startNum !== null && endNum !== null && endNum > startNum
        ? `${startNum}–${endNum} ${abbr}`
        : startNum !== null
        ? `${startNum} ${abbr}`
        : abbr;

    const newEv: CalendarEvent = {
      id: editingCalId ?? `cal-${Date.now()}`,
      dayLabel: computedLabel,
      month: calMonth,
      category: calCategory,
      title: calTitle.trim(),
      description: calDesc.trim(),
    };
    setCalendarEvents((prev) =>
      editingCalId
        ? prev.map((ev) => (ev.id === editingCalId ? newEv : ev))
        : [...prev, newEv]
    );
    setShowCalForm(false);
    setHasUnsavedChanges(true);
  };

  // --- Handlers Reglamentos / Protocolos ---
  const openNewDocForm = () => {
    setEditingDocId(null);
    setDocCode("Anexo XIX");
    setDocTitle("");
    setDocCategory("Protocolos");
    setDocDesc("");
    setDocUrl("");
    setDocYear("2026");
    setDocTags("");
    setShowDocForm(true);
    setFeedback(null);
  };

  const openEditDocForm = (doc: InstitutionalDocument) => {
    setEditingDocId(doc.id);
    setDocCode(doc.code);
    setDocTitle(doc.title);
    setDocCategory(doc.category);
    setDocDesc(doc.description);
    setDocUrl(doc.url);
    setDocYear(doc.updatedYear);
    setDocTags(doc.tags.join(", "));
    setShowDocForm(true);
    setFeedback(null);
  };

  const submitDocForm = (e: FormEvent) => {
    e.preventDefault();
    const parsedTags = docTags
      .split(",")
      .map((t) => t.trim().toLowerCase())
      .filter(Boolean);

    const newDoc: InstitutionalDocument = {
      id: editingDocId ?? `doc-${Date.now()}`,
      code: docCode.trim() || "Documento",
      title: docTitle.trim(),
      category: docCategory,
      description: docDesc.trim(),
      url: docUrl.trim(),
      updatedYear: docYear.trim() || "2026",
      tags: parsedTags.length > 0 ? parsedTags : [docCategory.toLowerCase()],
    };

    setDocuments((prev) =>
      editingDocId
        ? prev.map((d) => (d.id === editingDocId ? newDoc : d))
        : [newDoc, ...prev]
    );
    setShowDocForm(false);
    setHasUnsavedChanges(true);
  };

  // --- Handlers Listas de Útiles ---
  const openNewSupForm = () => {
    setEditingSupId(null);
    setSupGrade("");
    setSupLevel("Enseñanza Básica");
    setSupYear("2026");
    setSupReading(true);
    setSupUrl("");
    setShowSupForm(true);
    setFeedback(null);
  };

  const openEditSupForm = (item: SupplyListItem) => {
    setEditingSupId(item.id);
    setSupGrade(item.grade);
    setSupLevel(item.level);
    setSupYear(item.year);
    setSupReading(item.includesReadingPlan);
    setSupUrl(item.url);
    setShowSupForm(true);
    setFeedback(null);
  };

  const submitSupForm = (e: FormEvent) => {
    e.preventDefault();
    const newSup: SupplyListItem = {
      id: editingSupId ?? `sup-${Date.now()}`,
      grade: supGrade.trim(),
      level: supLevel,
      year: supYear.trim() || "2026",
      includesReadingPlan: supReading,
      url: supUrl.trim(),
    };
    setSupplyLists((prev) =>
      editingSupId
        ? prev.map((s) => (s.id === editingSupId ? newSup : s))
        : [...prev, newSup]
    );
    setShowSupForm(false);
    setHasUnsavedChanges(true);
  };

  // --- Subida directa de PDFs (sin Google Drive) ---
  const handlePdfUpload = async (
    e: ChangeEvent<HTMLInputElement>,
    onUploaded: (url: string, filename: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingPdf(true);
    setFeedback(null);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = (await res.json()) as {
        src?: string;
        filename?: string;
        error?: string;
      };
      if (!res.ok || !data.src) {
        setFeedback({
          type: "error",
          text: data.error ?? "No se pudo subir el PDF.",
        });
        return;
      }
      onUploaded(data.src, file.name);
      setFeedback({
        type: "success",
        text: `PDF "${file.name}" subido correctamente. Presiona "Aplicar/Agregar" y luego "Guardar y Publicar".`,
      });
    } finally {
      setUploadingPdf(false);
      e.target.value = "";
    }
  };

  // --- Handlers Galería de Fotos ---
  const handleFileUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingPhoto(true);
    setFeedback(null);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = (await res.json()) as { src?: string; error?: string };
      if (!res.ok || !data.src) {
        setFeedback({
          type: "error",
          text: data.error ?? "No se pudo subir la imagen.",
        });
        return;
      }
      setPhotoSrc(data.src);
      if (!photoTitle.trim()) {
        setPhotoTitle(file.name.replace(/\.[^/.]+$/, "").replace(/[-_]+/g, " "));
      }
      setFeedback({
        type: "success",
        text: "Fotografía subida. Haz clic en 'Agregar a la galería' y luego en 'Guardar y Publicar'.",
      });
    } finally {
      setUploadingPhoto(false);
    }
  };

  const submitPhotoForm = (e: FormEvent) => {
    e.preventDefault();
    if (!photoSrc.trim()) return;
    const newPhoto: StoredGalleryPhoto = {
      id: `photo-${Date.now()}`,
      src: photoSrc.trim(),
      title: photoTitle.trim() || "Fotografía Colegio Monteverde",
      alt: `Colegio Monteverde — ${photoTitle.trim() || "Galería"}`,
    };
    setGalleryPhotos((prev) => [...prev, newPhoto]);
    setPhotoTitle("");
    setPhotoSrc("");
    setShowPhotoForm(false);
    setHasUnsavedChanges(true);
  };

  if (checkingAuth) {
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center text-sm text-stone-600">
        Verificando acceso...
      </div>
    );
  }

  if (!authenticated) {
    return (
      <section className="mx-auto max-w-md px-4 py-16 sm:py-24">
        <div className="rounded-md border border-slate-200 bg-white p-8 shadow-sm">
          <div className="flex flex-col items-center text-center">
            <SchoolCrest className="h-16 w-auto" />
            <h1 className="mt-4 font-display text-2xl font-bold text-stone-950">
              Panel de Administración
            </h1>
            <p className="mt-1 text-sm text-stone-600">
              Acceso privado para Dirección y Secretaría del Colegio Monteverde.
            </p>
          </div>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-bold uppercase tracking-wide text-stone-700"
              >
                Contraseña de acceso
              </label>
              <div className="relative mt-1.5">
                <Lock
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
                  aria-hidden="true"
                />
                <input
                  id="admin-password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Ingresa la contraseña"
                  className="w-full rounded-md border border-slate-300 bg-surface-50 py-2.5 pl-10 pr-3.5 text-sm text-stone-900 focus:border-brand-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-700/20"
                />
              </div>
            </div>

            {authError && (
              <p className="rounded-md border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-800">
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full rounded-full bg-brand-700 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-800 disabled:opacity-60 transition-colors"
            >
              {loggingIn ? "Verificando..." : "Ingresar al Panel"}
            </button>
          </form>
        </div>
      </section>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      {/* Barra superior */}
      <div className="flex flex-col justify-between gap-4 rounded-md border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold text-stone-950">
            Panel de Administración
          </h1>
          <p className="mt-1 text-sm text-stone-600">
            Administra circulares, calendario, reglamentos, listas de útiles y
            galería. Al terminar, presiona <strong>Guardar y Publicar</strong>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleSaveAll}
            disabled={saving || !hasUnsavedChanges || !contentLoaded}
            className="inline-flex items-center gap-2 rounded-full bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-800 disabled:cursor-not-allowed disabled:opacity-50 transition-colors"
          >
            <Save className="h-4 w-4" aria-hidden="true" />
            <span>
              {saving
                ? "Publicando..."
                : hasUnsavedChanges
                ? "Guardar y Publicar Cambios"
                : "Todo Guardado"}
            </span>
          </button>

          <Link
            href="/"
            className="rounded-md border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-stone-800 hover:bg-slate-50"
          >
            Ver sitio web
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-semibold text-stone-700 hover:bg-slate-50"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Salir</span>
          </button>
        </div>
      </div>

      {feedback && (
        <div
          className={`flex items-center gap-2.5 rounded-md border px-4 py-3 text-sm font-semibold ${
            feedback.type === "success"
              ? "border-emerald-200 bg-emerald-50 text-emerald-900"
              : "border-red-200 bg-red-50 text-red-900"
          }`}
        >
          {feedback.type === "success" && (
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          )}
          <span>{feedback.text}</span>
        </div>
      )}

      {storageMode === "demo-readonly" && (
        <div className="rounded-md border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-950">
          <strong>Modo solo lectura:</strong> el almacenamiento persistente de
          cambios no está habilitado en este entorno.
        </div>
      )}

      {/* 5 Pestañas */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-4">
        <button
          type="button"
          onClick={() => setActiveTab("news")}
          className={`inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-xs font-bold sm:text-sm transition-colors ${
            activeTab === "news"
              ? "bg-brand-700 text-white"
              : "border border-slate-200 bg-white text-stone-700 hover:bg-slate-50"
          }`}
        >
          <FileText className="h-4 w-4" aria-hidden="true" />
          <span>Circulares ({news.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("calendar")}
          className={`inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-xs font-bold sm:text-sm transition-colors ${
            activeTab === "calendar"
              ? "bg-brand-700 text-white"
              : "border border-slate-200 bg-white text-stone-700 hover:bg-slate-50"
          }`}
        >
          <CalendarDays className="h-4 w-4" aria-hidden="true" />
          <span>Calendario ({calendarEvents.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("documents")}
          className={`inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-xs font-bold sm:text-sm transition-colors ${
            activeTab === "documents"
              ? "bg-brand-700 text-white"
              : "border border-slate-200 bg-white text-stone-700 hover:bg-slate-50"
          }`}
        >
          <Shield className="h-4 w-4" aria-hidden="true" />
          <span>Reglamentos ({documents.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("supplies")}
          className={`inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-xs font-bold sm:text-sm transition-colors ${
            activeTab === "supplies"
              ? "bg-brand-700 text-white"
              : "border border-slate-200 bg-white text-stone-700 hover:bg-slate-50"
          }`}
        >
          <BookOpen className="h-4 w-4" aria-hidden="true" />
          <span>Listas de Útiles ({supplyLists.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("gallery")}
          className={`inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-xs font-bold sm:text-sm transition-colors ${
            activeTab === "gallery"
              ? "bg-brand-700 text-white"
              : "border border-slate-200 bg-white text-stone-700 hover:bg-slate-50"
          }`}
        >
          <ImageIcon className="h-4 w-4" aria-hidden="true" />
          <span>Galería ({galleryPhotos.length})</span>
        </button>
      </div>

      {/* TAB 1: CIRCULARES Y NOTICIAS */}
      {activeTab === "news" && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-xl font-bold text-stone-950">
              Circulares y Noticias
            </h2>
            <button
              type="button"
              onClick={openNewNewsForm}
              className="inline-flex items-center gap-2 rounded-full bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-800"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Nueva Circular / Noticia</span>
            </button>
          </div>

          {showNewsForm && (
            <form
              onSubmit={submitNewsForm}
              className="rounded-md border-2 border-brand-700/30 bg-white p-6 shadow-sm space-y-4"
            >
              <h3 className="font-display text-lg font-bold text-stone-950">
                {editingNewsId ? "Editar Circular" : "Nueva Circular / Noticia"}
              </h3>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-stone-700">
                    Título *
                  </label>
                  <input
                    type="text"
                    required
                    value={newsTitle}
                    onChange={(e) => setNewsTitle(e.target.value)}
                    placeholder="Ej. Circular Informativa — Reunión de Apoderados"
                    className="mt-1 w-full rounded-md border border-slate-300 bg-surface-50 px-3.5 py-2 text-sm focus:border-brand-700 focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700">
                    Tipo *
                  </label>
                  <select
                    value={newsCategory}
                    onChange={(e) =>
                      setNewsCategory(e.target.value as NewsCategory)
                    }
                    className="mt-1 w-full rounded-md border border-slate-300 bg-surface-50 px-3.5 py-2 text-sm focus:border-brand-700 focus:bg-white focus:outline-none"
                  >
                    {NEWS_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-bold text-stone-700">
                    Fecha *
                  </label>
                  <input
                    type="date"
                    required
                    value={newsDate}
                    onChange={(e) => setNewsDate(e.target.value)}
                    className="mt-1 w-full rounded-md border border-slate-300 bg-surface-50 px-3.5 py-2 text-sm focus:border-brand-700 focus:bg-white focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-stone-700">
                    Resumen corto *
                  </label>
                  <input
                    type="text"
                    required
                    value={newsSummary}
                    onChange={(e) => setNewsSummary(e.target.value)}
                    className="mt-1 w-full rounded-md border border-slate-300 bg-surface-50 px-3.5 py-2 text-sm focus:border-brand-700 focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700">
                  Texto completo *
                </label>
                <textarea
                  rows={4}
                  required
                  value={newsBody}
                  onChange={(e) => setNewsBody(e.target.value)}
                  className="mt-1 w-full rounded-md border border-slate-300 bg-surface-50 px-3.5 py-2 text-sm focus:border-brand-700 focus:bg-white focus:outline-none"
                />
              </div>

              <div className="rounded-md border border-slate-200 bg-surface-50 p-4 space-y-3">
                <p className="flex items-center gap-2 text-xs font-bold text-stone-800">
                  <HelpCircle className="h-4 w-4 text-brand-700" />
                  <span>Adjuntar PDF descargable (opcional, máx. 10 MB)</span>
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="flex cursor-pointer items-center justify-center gap-2 rounded-md border-2 border-dashed border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-stone-700 hover:border-brand-700">
                    <Upload className="h-4 w-4 text-brand-700" />
                    <span>
                      {uploadingPdf
                        ? "Subiendo PDF..."
                        : "Subir PDF desde mi PC"}
                    </span>
                    <input
                      type="file"
                      accept="application/pdf,.pdf"
                      disabled={uploadingPdf}
                      onChange={(e) =>
                        handlePdfUpload(e, (url) => {
                          setNewsDocUrl(url);
                          if (!newsDocLabel.trim()) {
                            setNewsDocLabel("Descargar Circular PDF");
                          }
                        })
                      }
                      className="sr-only"
                    />
                  </label>
                  <input
                    type="text"
                    value={newsDocLabel}
                    onChange={(e) => setNewsDocLabel(e.target.value)}
                    placeholder="Texto del botón (ej. Descargar Circular PDF)"
                    className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
                  />
                </div>
                <input
                  type="text"
                  value={newsDocUrl}
                  onChange={(e) => setNewsDocUrl(e.target.value)}
                  placeholder="Ruta del PDF subido (/docs/...) o enlace externo opcional"
                  className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs text-stone-600"
                />
              </div>

              <div className="flex gap-3">
                <button
                  type="submit"
                  className="rounded-full bg-brand-700 px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-800"
                >
                  {editingNewsId ? "Aplicar cambios" : "Agregar a la lista"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowNewsForm(false)}
                  className="rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-stone-700"
                >
                  Cancelar
                </button>
              </div>
            </form>
          )}

          <div className="space-y-3">
            {news.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-4 rounded-md border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded bg-brand-50 px-2 py-0.5 font-bold text-brand-800">
                      {item.category}
                    </span>
                    <span className="text-stone-500">{item.publishedAt}</span>
                  </div>
                  <h3 className="mt-1 font-display text-base font-bold text-stone-950">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-stone-600 line-clamp-2">
                    {item.summary}
                  </p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    onClick={() => openEditNewsForm(item)}
                    className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-stone-800 hover:bg-slate-50"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    <span>Editar</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (!window.confirm(`¿Eliminar "${item.title}"?`)) return;
                      setNews((prev) => prev.filter((n) => n.id !== item.id));
                      setHasUnsavedChanges(true);
                    }}
                    className="inline-flex items-center gap-1 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-800 hover:bg-red-100"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Eliminar</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: CALENDARIO */}
      {activeTab === "calendar" && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-xl font-bold text-stone-950">
              Fechas Clave del Año Escolar
            </h2>
            <button
              type="button"
              onClick={openNewCalForm}
              className="inline-flex items-center gap-2 rounded-full bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-800"
            >
              <Plus className="h-4 w-4" />
              <span>Nueva Fecha</span>
            </button>
          </div>

          {showCalForm && (
            <form
              onSubmit={submitCalForm}
              className="rounded-md border-2 border-brand-700/30 bg-white p-6 shadow-sm space-y-4"
            >
              <div className="grid gap-4 sm:grid-cols-4">
                <div>
                  <label className="block text-xs font-bold text-stone-700">
                    Día inicio (1 a 31)
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={31}
                    value={calStartDay}
                    onChange={(e) => {
                      const v = e.target.value.replace(/[^0-9]/g, "");
                      setCalStartDay(v);
                    }}
                    placeholder="Ej. 15"
                    className="mt-1 w-full rounded-md border border-slate-300 bg-surface-50 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700">
                    Día fin (opcional)
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={31}
                    value={calEndDay}
                    onChange={(e) => {
                      const v = e.target.value.replace(/[^0-9]/g, "");
                      setCalEndDay(v);
                    }}
                    placeholder="Ej. 18"
                    className="mt-1 w-full rounded-md border border-slate-300 bg-surface-50 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700">
                    Mes *
                  </label>
                  <select
                    value={calMonth}
                    onChange={(e) => setCalMonth(e.target.value)}
                    className="mt-1 w-full rounded-md border border-slate-300 bg-surface-50 px-3 py-2 text-sm"
                  >
                    {MONTHS.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700">
                    Categoría *
                  </label>
                  <select
                    value={calCategory}
                    onChange={(e) =>
                      setCalCategory(e.target.value as CalendarCategory)
                    }
                    className="mt-1 w-full rounded-md border border-slate-300 bg-surface-50 px-3 py-2 text-sm"
                  >
                    {CALENDAR_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-stone-700">
                  Título *
                </label>
                <input
                  type="text"
                  required
                  value={calTitle}
                  onChange={(e) => setCalTitle(e.target.value)}
                  className="mt-1 w-full rounded-md border border-slate-300 bg-surface-50 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-stone-700">
                  Descripción breve *
                </label>
                <textarea
                  rows={2}
                  required
                  value={calDesc}
                  onChange={(e) => setCalDesc(e.target.value)}
                  className="mt-1 w-full rounded-md border border-slate-300 bg-surface-50 px-3 py-2 text-sm"
                />
              </div>
              <div className="flex gap-3">
                <button
                  type="submit"
                  className="rounded-full bg-brand-700 px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-800"
                >
                  {editingCalId ? "Aplicar cambios" : "Agregar al calendario"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowCalForm(false)}
                  className="rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-stone-700"
                >
                  Cancelar
                </button>
              </div>
            </form>
          )}

          <div className="grid gap-3 md:grid-cols-2">
            {calendarEvents.map((ev) => (
              <div
                key={ev.id}
                className="flex items-start justify-between gap-4 rounded-md border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex gap-3">
                  <div className="flex h-12 w-16 shrink-0 items-center justify-center rounded-md bg-brand-950 px-2 text-center text-xs font-bold text-white">
                    {ev.dayLabel}
                  </div>
                  <div>
                    <span className="inline-block rounded border border-slate-200 bg-surface-100 px-2 py-0.5 text-[11px] font-semibold text-stone-700">
                      {ev.category}
                    </span>
                    <h3 className="mt-1 font-display text-sm font-bold text-stone-950">
                      {ev.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-stone-600">
                      {ev.description}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 flex-col gap-1.5">
                  <button
                    type="button"
                    onClick={() => openEditCalForm(ev)}
                    className="inline-flex items-center justify-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-stone-800"
                  >
                    <Pencil className="h-3 w-3" />
                    <span>Editar</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (!window.confirm(`¿Eliminar "${ev.title}"?`)) return;
                      setCalendarEvents((prev) =>
                        prev.filter((i) => i.id !== ev.id)
                      );
                      setHasUnsavedChanges(true);
                    }}
                    className="inline-flex items-center justify-center gap-1 rounded-md border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-semibold text-red-800"
                  >
                    <Trash2 className="h-3 w-3" />
                    <span>Borrar</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: REGLAMENTOS Y PROTOCOLOS */}
      {activeTab === "documents" && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-xl font-bold text-stone-950">
              Reglamentos, Protocolos, Planes y PEI
            </h2>
            <button
              type="button"
              onClick={openNewDocForm}
              className="inline-flex items-center gap-2 rounded-full bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-800"
            >
              <Plus className="h-4 w-4" />
              <span>Nuevo Reglamento / Protocolo</span>
            </button>
          </div>

          {showDocForm && (
            <form
              onSubmit={submitDocForm}
              className="rounded-md border-2 border-brand-700/30 bg-white p-6 shadow-sm space-y-4"
            >
              <h3 className="font-display text-lg font-bold text-stone-950">
                {editingDocId
                  ? "Editar Reglamento / Protocolo"
                  : "Agregar Reglamento o Protocolo"}
              </h3>
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-bold text-stone-700">
                    Código (ej. Anexo XIX, RICE) *
                  </label>
                  <input
                    type="text"
                    required
                    value={docCode}
                    onChange={(e) => setDocCode(e.target.value)}
                    className="mt-1 w-full rounded-md border border-slate-300 bg-surface-50 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700">
                    Categoría *
                  </label>
                  <select
                    value={docCategory}
                    onChange={(e) =>
                      setDocCategory(e.target.value as DocumentCategory)
                    }
                    className="mt-1 w-full rounded-md border border-slate-300 bg-surface-50 px-3 py-2 text-sm"
                  >
                    {DOCUMENT_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700">
                    Año vigente *
                  </label>
                  <input
                    type="number"
                    min={2024}
                    max={2035}
                    required
                    value={docYear}
                    onChange={(e) =>
                      setDocYear(e.target.value.replace(/[^0-9]/g, ""))
                    }
                    className="mt-1 w-full rounded-md border border-slate-300 bg-surface-50 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700">
                  Nombre del documento *
                </label>
                <input
                  type="text"
                  required
                  value={docTitle}
                  onChange={(e) => setDocTitle(e.target.value)}
                  placeholder="Ej. Protocolo de Convivencia Digital"
                  className="mt-1 w-full rounded-md border border-slate-300 bg-surface-50 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700">
                  Descripción breve *
                </label>
                <textarea
                  rows={2}
                  required
                  value={docDesc}
                  onChange={(e) => setDocDesc(e.target.value)}
                  className="mt-1 w-full rounded-md border border-slate-300 bg-surface-50 px-3 py-2 text-sm"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-stone-700">
                    Archivo PDF del reglamento *
                  </label>
                  <label className="flex cursor-pointer items-center justify-center gap-2 rounded-md border-2 border-dashed border-slate-300 bg-surface-50 px-4 py-2.5 text-xs font-semibold text-stone-700 hover:border-brand-700 hover:bg-white">
                    <Upload className="h-4 w-4 text-brand-700" />
                    <span>
                      {uploadingPdf
                        ? "Subiendo PDF..."
                        : "Subir PDF desde mi PC (máx. 10 MB)"}
                    </span>
                    <input
                      type="file"
                      accept="application/pdf,.pdf"
                      disabled={uploadingPdf}
                      onChange={(e) =>
                        handlePdfUpload(e, (url) => setDocUrl(url))
                      }
                      className="sr-only"
                    />
                  </label>
                  <input
                    type="text"
                    required
                    value={docUrl}
                    onChange={(e) => setDocUrl(e.target.value)}
                    placeholder="/docs/archivo.pdf o https://..."
                    className="w-full rounded-md border border-slate-300 bg-surface-50 px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700">
                    Palabras clave para el buscador (separadas por coma)
                  </label>
                  <input
                    type="text"
                    value={docTags}
                    onChange={(e) => setDocTags(e.target.value)}
                    placeholder="convivencia, celular, seguridad"
                    className="mt-1 w-full rounded-md border border-slate-300 bg-surface-50 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  type="submit"
                  className="rounded-full bg-brand-700 px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-800"
                >
                  {editingDocId ? "Aplicar cambios" : "Agregar documento"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowDocForm(false)}
                  className="rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-stone-700"
                >
                  Cancelar
                </button>
              </div>
            </form>
          )}

          <div className="space-y-3">
            {documents.map((doc) => (
              <div
                key={doc.id}
                className="flex flex-col justify-between gap-4 rounded-md border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded bg-brand-50 px-2 py-0.5 font-bold text-brand-800">
                      {doc.code}
                    </span>
                    <span className="text-stone-500">
                      {doc.category} · {doc.updatedYear}
                    </span>
                  </div>
                  <h3 className="mt-1 font-display text-sm font-bold text-stone-950">
                    {doc.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-stone-500 truncate">
                    {doc.url}
                  </p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    onClick={() => openEditDocForm(doc)}
                    className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-stone-800"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    <span>Editar</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (!window.confirm(`¿Eliminar "${doc.title}"?`)) return;
                      setDocuments((prev) =>
                        prev.filter((d) => d.id !== doc.id)
                      );
                      setHasUnsavedChanges(true);
                    }}
                    className="inline-flex items-center gap-1 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-800"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Eliminar</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: LISTAS DE ÚTILES */}
      {activeTab === "supplies" && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-xl font-bold text-stone-950">
              Listas de Útiles y Plan Lector por Curso
            </h2>
            <button
              type="button"
              onClick={openNewSupForm}
              className="inline-flex items-center gap-2 rounded-full bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-800"
            >
              <Plus className="h-4 w-4" />
              <span>Agregar Curso / Lista</span>
            </button>
          </div>

          {showSupForm && (
            <form
              onSubmit={submitSupForm}
              className="rounded-md border-2 border-brand-700/30 bg-white p-6 shadow-sm space-y-4"
            >
              <h3 className="font-display text-lg font-bold text-stone-950">
                {editingSupId
                  ? `Actualizar Lista — ${supGrade}`
                  : "Agregar Lista de Útiles"}
              </h3>
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-bold text-stone-700">
                    Curso (ej. 1° Básico, Kínder) *
                  </label>
                  <input
                    type="text"
                    required
                    value={supGrade}
                    onChange={(e) => setSupGrade(e.target.value)}
                    className="mt-1 w-full rounded-md border border-slate-300 bg-surface-50 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700">
                    Nivel *
                  </label>
                  <select
                    value={supLevel}
                    onChange={(e) => setSupLevel(e.target.value as SchoolLevel)}
                    className="mt-1 w-full rounded-md border border-slate-300 bg-surface-50 px-3 py-2 text-sm"
                  >
                    {SCHOOL_LEVELS.map((l) => (
                      <option key={l} value={l}>
                        {l}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700">
                    Año *
                  </label>
                  <input
                    type="number"
                    min={2024}
                    max={2035}
                    required
                    value={supYear}
                    onChange={(e) =>
                      setSupYear(e.target.value.replace(/[^0-9]/g, ""))
                    }
                    className="mt-1 w-full rounded-md border border-slate-300 bg-surface-50 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-bold text-stone-700">
                  Archivo PDF de la lista de útiles *
                </label>
                <label className="flex cursor-pointer items-center justify-center gap-2 rounded-md border-2 border-dashed border-slate-300 bg-surface-50 px-4 py-3 text-xs font-semibold text-stone-700 hover:border-brand-700 hover:bg-white">
                  <Upload className="h-4 w-4 text-brand-700" />
                  <span>
                    {uploadingPdf
                      ? "Subiendo PDF..."
                      : "Subir PDF de la lista desde mi PC (máx. 10 MB)"}
                  </span>
                  <input
                    type="file"
                    accept="application/pdf,.pdf"
                    disabled={uploadingPdf}
                    onChange={(e) =>
                      handlePdfUpload(e, (url) => setSupUrl(url))
                    }
                    className="sr-only"
                  />
                </label>
                <input
                  type="text"
                  required
                  value={supUrl}
                  onChange={(e) => setSupUrl(e.target.value)}
                  placeholder="/docs/lista-utiles.pdf o https://..."
                  className="w-full rounded-md border border-slate-300 bg-surface-50 px-3 py-2 text-xs"
                />
              </div>

              <label className="inline-flex items-center gap-2 text-sm font-medium text-stone-700">
                <input
                  type="checkbox"
                  checked={supReading}
                  onChange={(e) => setSupReading(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-brand-700"
                />
                <span>Incluye Plan Lector</span>
              </label>

              <div className="flex gap-3">
                <button
                  type="submit"
                  className="rounded-full bg-brand-700 px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-800"
                >
                  {editingSupId ? "Actualizar lista" : "Agregar lista"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowSupForm(false)}
                  className="rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-stone-700"
                >
                  Cancelar
                </button>
              </div>
            </form>
          )}

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {supplyLists.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-md border border-slate-200 bg-white p-4 shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-stone-950">
                      {item.grade}
                    </h3>
                    <span className="rounded bg-surface-100 px-2 py-0.5 text-xs font-semibold text-stone-600">
                      {item.year}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs font-medium text-brand-700">
                    {item.level}
                  </p>
                  <p className="mt-1 text-xs text-stone-500 truncate">
                    {item.url}
                  </p>
                </div>

                <div className="mt-4 flex gap-2 border-t border-slate-100 pt-3">
                  <button
                    type="button"
                    onClick={() => openEditSupForm(item)}
                    className="flex-1 inline-flex items-center justify-center gap-1 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-stone-800"
                  >
                    <Pencil className="h-3 w-3" />
                    <span>Actualizar PDF</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (!window.confirm(`¿Eliminar lista de ${item.grade}?`))
                        return;
                      setSupplyLists((prev) =>
                        prev.filter((s) => s.id !== item.id)
                      );
                      setHasUnsavedChanges(true);
                    }}
                    className="inline-flex items-center justify-center rounded-md border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-semibold text-red-800"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: GALERÍA DE FOTOS */}
      {activeTab === "gallery" && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-xl font-bold text-stone-950">
              Galería Monteverde Anexo
            </h2>
            <button
              type="button"
              onClick={() => {
                setPhotoTitle("");
                setPhotoSrc("");
                setShowPhotoForm(true);
              }}
              className="inline-flex items-center gap-2 rounded-full bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-800"
            >
              <Plus className="h-4 w-4" />
              <span>Agregar Fotografía</span>
            </button>
          </div>

          {showPhotoForm && (
            <form
              onSubmit={submitPhotoForm}
              className="rounded-md border-2 border-brand-700/30 bg-white p-6 shadow-sm space-y-4"
            >
              <h3 className="font-display text-lg font-bold text-stone-950">
                Subir nueva fotografía a la galería
              </h3>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-stone-700">
                    Opción 1: Subir desde tu computador (JPG, PNG o WEBP, máx. 4 MB)
                  </label>
                  <label className="mt-1.5 flex cursor-pointer items-center justify-center gap-2 rounded-md border-2 border-dashed border-slate-300 bg-surface-50 px-4 py-4 text-xs font-semibold text-stone-700 hover:border-brand-700 hover:bg-white">
                    <Upload className="h-4 w-4 text-brand-700" />
                    <span>
                      {uploadingPhoto
                        ? "Subiendo fotografía..."
                        : "Elegir imagen desde mi PC"}
                    </span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleFileUpload}
                      disabled={uploadingPhoto}
                      className="sr-only"
                    />
                  </label>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700">
                    Opción 2: Ruta o enlace directo de imagen
                  </label>
                  <input
                    type="text"
                    required
                    value={photoSrc}
                    onChange={(e) => setPhotoSrc(e.target.value)}
                    placeholder="/images/mi-foto.jpg o https://..."
                    className="mt-1.5 w-full rounded-md border border-slate-300 bg-surface-50 px-3 py-2.5 text-sm"
                  />
                  <label className="mt-3 block text-xs font-bold text-stone-700">
                    Título de la foto (se ve al ampliarla) *
                  </label>
                  <input
                    type="text"
                    required
                    value={photoTitle}
                    onChange={(e) => setPhotoTitle(e.target.value)}
                    placeholder="Ej. Acto de Fiestas Patrias"
                    className="mt-1 w-full rounded-md border border-slate-300 bg-surface-50 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              {photoSrc &&
                ((photoSrc.startsWith("/") &&
                  !photoSrc.startsWith("//") &&
                  !photoSrc.includes("\\")) ||
                  photoSrc.startsWith("https://") ||
                  photoSrc.startsWith("http://")) && (
                  <div className="max-w-xs overflow-hidden rounded-md border border-slate-200 bg-slate-100">
                    <img
                      src={photoSrc}
                      alt={photoTitle || "Vista previa"}
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </div>
                )}

              <div className="flex gap-3">
                <button
                  type="submit"
                  disabled={!photoSrc.trim() || uploadingPhoto}
                  className="rounded-full bg-brand-700 px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-800 disabled:opacity-50"
                >
                  Agregar a la galería
                </button>
                <button
                  type="button"
                  onClick={() => setShowPhotoForm(false)}
                  className="rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-stone-700"
                >
                  Cancelar
                </button>
              </div>
            </form>
          )}

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {galleryPhotos.map((photo) => (
              <div
                key={photo.id}
                className="overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm"
              >
                <div className="aspect-[4/3] bg-slate-100">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 p-3.5">
                  <p className="truncate text-xs font-bold text-stone-900">
                    {photo.title}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      if (!window.confirm(`¿Quitar "${photo.title}" de la galería?`))
                        return;
                      setGalleryPhotos((prev) =>
                        prev.filter((p) => p.id !== photo.id)
                      );
                      setHasUnsavedChanges(true);
                    }}
                    className="inline-flex items-center gap-1 rounded-md border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-800 hover:bg-red-100"
                  >
                    <Trash2 className="h-3 w-3" />
                    <span>Quitar</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
