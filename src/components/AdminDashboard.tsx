"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  CalendarDays,
  CheckCircle2,
  FileText,
  HelpCircle,
  Lock,
  LogOut,
  Pencil,
  Plus,
  Save,
  Trash2,
} from "lucide-react";
import { SchoolCrest } from "@/components/SchoolCrest";
import type {
  CalendarCategory,
  CalendarEvent,
  NewsCategory,
  NewsItem,
} from "@/lib/content/types";

type ActiveTab = "news" | "calendar";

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
  const [storageMode, setStorageMode] = useState<string>("local");
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // Estado formulario Circular / Noticia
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

  // Estado formulario Calendario
  const [editingCalId, setEditingCalId] = useState<string | null>(null);
  const [showCalForm, setShowCalForm] = useState(false);
  const [calDayLabel, setCalDayLabel] = useState("");
  const [calMonth, setCalMonth] = useState("Marzo");
  const [calCategory, setCalCategory] = useState<CalendarCategory>("Académico");
  const [calTitle, setCalTitle] = useState("");
  const [calDesc, setCalDesc] = useState("");

  const loadContent = async () => {
    const res = await fetch("/api/admin/content", { cache: "no-store" });
    if (res.ok) {
      const data = (await res.json()) as {
        news: NewsItem[];
        calendarEvents: CalendarEvent[];
        storageMode: string;
      };
      setNews(data.news);
      setCalendarEvents(data.calendarEvents);
      setStorageMode(data.storageMode);
      setHasUnsavedChanges(false);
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
    setFeedback(null);
  };

  const handleSaveAll = async () => {
    setSaving(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ news, calendarEvents }),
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
        text: data.message ?? "Cambios publicados correctamente.",
      });
    } finally {
      setSaving(false);
    }
  };

  // --- Handlers Circulares / Noticias ---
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
      slug:
        editingNewsId
          ? news.find((n) => n.id === editingNewsId)?.slug ??
            slugify(newsTitle)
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
              newsDocLabel.trim() || "Descargar documento oficial (Google Drive)",
          }
        : {}),
    };

    if (editingNewsId) {
      setNews((prev) =>
        prev.map((item) => (item.id === editingNewsId ? newItem : item))
      );
    } else {
      setNews((prev) => [newItem, ...prev]);
    }

    setShowNewsForm(false);
    setHasUnsavedChanges(true);
    setFeedback(null);
  };

  const deleteNewsItem = (item: NewsItem) => {
    if (!window.confirm(`¿Seguro que deseas eliminar "${item.title}"?`)) return;
    setNews((prev) => prev.filter((n) => n.id !== item.id));
    setHasUnsavedChanges(true);
  };

  // --- Handlers Calendario ---
  const openNewCalForm = () => {
    setEditingCalId(null);
    setCalDayLabel("");
    setCalMonth("Marzo");
    setCalCategory("Académico");
    setCalTitle("");
    setCalDesc("");
    setShowCalForm(true);
    setFeedback(null);
  };

  const openEditCalForm = (ev: CalendarEvent) => {
    setEditingCalId(ev.id);
    setCalDayLabel(ev.dayLabel);
    setCalMonth(ev.month);
    setCalCategory(ev.category);
    setCalTitle(ev.title);
    setCalDesc(ev.description);
    setShowCalForm(true);
    setFeedback(null);
  };

  const submitCalForm = (e: FormEvent) => {
    e.preventDefault();
    const newEv: CalendarEvent = {
      id: editingCalId ?? `cal-${Date.now()}`,
      dayLabel: calDayLabel.trim(),
      month: calMonth,
      category: calCategory,
      title: calTitle.trim(),
      description: calDesc.trim(),
    };

    if (editingCalId) {
      setCalendarEvents((prev) =>
        prev.map((ev) => (ev.id === editingCalId ? newEv : ev))
      );
    } else {
      setCalendarEvents((prev) => [...prev, newEv]);
    }

    setShowCalForm(false);
    setHasUnsavedChanges(true);
    setFeedback(null);
  };

  const deleteCalEvent = (ev: CalendarEvent) => {
    if (!window.confirm(`¿Seguro que deseas eliminar la fecha "${ev.title}"?`)) {
      return;
    }
    setCalendarEvents((prev) => prev.filter((item) => item.id !== ev.id));
    setHasUnsavedChanges(true);
  };

  if (checkingAuth) {
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center text-sm text-stone-600">
        Verificando acceso...
      </div>
    );
  }

  // Pantalla de inicio de sesión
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

  // Panel principal autenticado
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      {/* Encabezado y barra de guardado */}
      <div className="flex flex-col justify-between gap-4 rounded-md border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold text-stone-950">
            Panel de Administración
          </h1>
          <p className="mt-1 text-sm text-stone-600">
            Agrega o edita circulares, noticias y fechas del calendario escolar.
            Al terminar, presiona <strong>Guardar y Publicar</strong>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleSaveAll}
            disabled={saving || !hasUnsavedChanges}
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

      {/* Avisos de estado */}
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
          <strong>Modo vista previa en Vercel:</strong> puedes probar agregar,
          editar y ordenar elementos aquí. Para activar el guardado permanente
          sin base de datos en producción, agrega las variables{" "}
          <code>GITHUB_TOKEN</code>, <code>GITHUB_OWNER</code> y{" "}
          <code>GITHUB_REPO</code> en Vercel.
        </div>
      )}

      {/* Pestañas principales */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-4">
        <button
          type="button"
          onClick={() => setActiveTab("news")}
          className={`inline-flex items-center gap-2 rounded-md px-5 py-3 text-sm font-bold transition-colors ${
            activeTab === "news"
              ? "bg-brand-700 text-white"
              : "border border-slate-200 bg-white text-stone-700 hover:bg-slate-50"
          }`}
        >
          <FileText className="h-4 w-4" aria-hidden="true" />
          <span>1. Circulares y Noticias ({news.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("calendar")}
          className={`inline-flex items-center gap-2 rounded-md px-5 py-3 text-sm font-bold transition-colors ${
            activeTab === "calendar"
              ? "bg-brand-700 text-white"
              : "border border-slate-200 bg-white text-stone-700 hover:bg-slate-50"
          }`}
        >
          <CalendarDays className="h-4 w-4" aria-hidden="true" />
          <span>2. Fechas del Calendario ({calendarEvents.length})</span>
        </button>
      </div>

      {/* TAB 1: CIRCULARES Y NOTICIAS */}
      {activeTab === "news" && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-xl font-bold text-stone-950">
              Circulares y Noticias publicadas
            </h2>
            <button
              type="button"
              onClick={openNewNewsForm}
              className="inline-flex items-center gap-2 rounded-full bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-800 transition-colors"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Nueva Circular / Noticia</span>
            </button>
          </div>

          {showNewsForm && (
            <form
              onSubmit={submitNewsForm}
              className="rounded-md border-2 border-brand-700/30 bg-white p-6 shadow-sm space-y-5"
            >
              <h3 className="font-display text-lg font-bold text-stone-950">
                {editingNewsId
                  ? "Editar Circular / Noticia"
                  : "Crear nueva Circular / Noticia"}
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
                    placeholder="Ej. Circular Informativa — Reunión de Apoderados Marzo"
                    className="mt-1 w-full rounded-md border border-slate-300 bg-surface-50 px-3.5 py-2.5 text-sm focus:border-brand-700 focus:bg-white focus:outline-none"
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
                    className="mt-1 w-full rounded-md border border-slate-300 bg-surface-50 px-3.5 py-2.5 text-sm focus:border-brand-700 focus:bg-white focus:outline-none"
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
                    className="mt-1 w-full rounded-md border border-slate-300 bg-surface-50 px-3.5 py-2.5 text-sm focus:border-brand-700 focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-stone-700">
                    Resumen corto (se ve en portada y WhatsApp) *
                  </label>
                  <input
                    type="text"
                    required
                    value={newsSummary}
                    onChange={(e) => setNewsSummary(e.target.value)}
                    placeholder="Ej. Horarios y salas de la primera reunión de apoderados."
                    className="mt-1 w-full rounded-md border border-slate-300 bg-surface-50 px-3.5 py-2.5 text-sm focus:border-brand-700 focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700">
                  Texto completo del comunicado (separa párrafos con Enter) *
                </label>
                <textarea
                  rows={4}
                  required
                  value={newsBody}
                  onChange={(e) => setNewsBody(e.target.value)}
                  placeholder="Estimada comunidad educativa..."
                  className="mt-1 w-full rounded-md border border-slate-300 bg-surface-50 px-3.5 py-2.5 text-sm focus:border-brand-700 focus:bg-white focus:outline-none"
                />
              </div>

              {/* Bloque guiado para adjuntar PDF vía Google Drive */}
              <div className="rounded-md border border-slate-200 bg-surface-50 p-4 space-y-3">
                <p className="flex items-center gap-2 text-xs font-bold text-stone-800">
                  <HelpCircle className="h-4 w-4 text-brand-700" aria-hidden="true" />
                  <span>Adjuntar PDF (opcional, usando Google Drive del colegio)</span>
                </p>
                <p className="text-xs text-stone-600">
                  <strong>Paso 1:</strong> Sube el PDF a tu Google Drive ·{" "}
                  <strong>Paso 2:</strong> Compartir →{" "}
                  <em>&ldquo;Cualquier persona con el enlace&rdquo;</em> ·{" "}
                  <strong>Paso 3:</strong> Pega el enlace abajo.
                </p>

                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    type="url"
                    value={newsDocUrl}
                    onChange={(e) => setNewsDocUrl(e.target.value)}
                    placeholder="https://drive.google.com/file/d/..."
                    className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm focus:border-brand-700 focus:outline-none"
                  />
                  <input
                    type="text"
                    value={newsDocLabel}
                    onChange={(e) => setNewsDocLabel(e.target.value)}
                    placeholder="Texto del botón (ej. Descargar Circular PDF)"
                    className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm focus:border-brand-700 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="submit"
                  className="rounded-full bg-brand-700 px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-800"
                >
                  {editingNewsId ? "Aplicar cambios" : "Agregar a la lista"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowNewsForm(false)}
                  className="rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-stone-700 hover:bg-slate-50"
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
                    {item.externalDocumentUrl && (
                      <span className="rounded bg-surface-100 px-2 py-0.5 font-semibold text-stone-700">
                        Incluye PDF
                      </span>
                    )}
                  </div>
                  <h3 className="mt-1.5 font-display text-base font-bold text-stone-950">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-stone-600 line-clamp-2">
                    {item.summary}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openEditNewsForm(item)}
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-stone-800 hover:bg-slate-50"
                  >
                    <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Editar</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteNewsItem(item)}
                    className="inline-flex items-center gap-1.5 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-800 hover:bg-red-100"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Eliminar</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: CALENDARIO ESCOLAR */}
      {activeTab === "calendar" && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-xl font-bold text-stone-950">
              Fechas Clave del Año Escolar
            </h2>
            <button
              type="button"
              onClick={openNewCalForm}
              className="inline-flex items-center gap-2 rounded-full bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-800 transition-colors"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Nueva Fecha</span>
            </button>
          </div>

          {showCalForm && (
            <form
              onSubmit={submitCalForm}
              className="rounded-md border-2 border-brand-700/30 bg-white p-6 shadow-sm space-y-4"
            >
              <h3 className="font-display text-lg font-bold text-stone-950">
                {editingCalId ? "Editar Fecha Clave" : "Agregar Fecha al Calendario"}
              </h3>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-bold text-stone-700">
                    Fecha corta (se ve en el recuadro) *
                  </label>
                  <input
                    type="text"
                    required
                    value={calDayLabel}
                    onChange={(e) => setCalDayLabel(e.target.value)}
                    placeholder="Ej. 15 Mar o 14–18 Sep"
                    className="mt-1 w-full rounded-md border border-slate-300 bg-surface-50 px-3.5 py-2.5 text-sm focus:border-brand-700 focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700">
                    Mes *
                  </label>
                  <select
                    value={calMonth}
                    onChange={(e) => setCalMonth(e.target.value)}
                    className="mt-1 w-full rounded-md border border-slate-300 bg-surface-50 px-3.5 py-2.5 text-sm focus:border-brand-700 focus:bg-white focus:outline-none"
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
                    className="mt-1 w-full rounded-md border border-slate-300 bg-surface-50 px-3.5 py-2.5 text-sm focus:border-brand-700 focus:bg-white focus:outline-none"
                  >
                    {CALENDAR_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700">
                  Título de la actividad *
                </label>
                <input
                  type="text"
                  required
                  value={calTitle}
                  onChange={(e) => setCalTitle(e.target.value)}
                  placeholder="Ej. Primera Reunión de Apoderados"
                  className="mt-1 w-full rounded-md border border-slate-300 bg-surface-50 px-3.5 py-2.5 text-sm focus:border-brand-700 focus:bg-white focus:outline-none"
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
                  placeholder="Ej. Convocatoria para Enseñanza Básica y Media a las 18:30 hrs."
                  className="mt-1 w-full rounded-md border border-slate-300 bg-surface-50 px-3.5 py-2.5 text-sm focus:border-brand-700 focus:bg-white focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="submit"
                  className="rounded-full bg-brand-700 px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-800"
                >
                  {editingCalId ? "Aplicar cambios" : "Agregar al calendario"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowCalForm(false)}
                  className="rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-stone-700 hover:bg-slate-50"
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
                <div className="flex gap-3.5">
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
                    className="inline-flex items-center justify-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-stone-800 hover:bg-slate-50"
                  >
                    <Pencil className="h-3 w-3" aria-hidden="true" />
                    <span>Editar</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteCalEvent(ev)}
                    className="inline-flex items-center justify-center gap-1 rounded-md border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-semibold text-red-800 hover:bg-red-100"
                  >
                    <Trash2 className="h-3 w-3" aria-hidden="true" />
                    <span>Borrar</span>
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
