"use client";

import { useMemo, useState } from "react";
import { FileDown, FileText, Search, X } from "lucide-react";
import { OfficialDocIcon } from "@/components/BrandIcons";
import { toPdfDownloadUrl } from "@/lib/content/repository";
import type { DocumentCategory, InstitutionalDocument } from "@/lib/content/types";

interface DocumentsExplorerProps {
  documents: InstitutionalDocument[];
}

const CATEGORIES: Array<"Todos" | DocumentCategory> = [
  "Todos",
  "Protocolos",
  "Reglamento Interno",
  "Planes Institucionales",
  "Proyecto Educativo (PEI)",
];

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function DocumentsExplorer({ documents }: DocumentsExplorerProps) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    "Todos" | DocumentCategory
  >("Todos");

  const filtered = useMemo(() => {
    const normalizedQuery = normalizeText(query.trim());
    return documents.filter((doc) => {
      const matchesCategory =
        selectedCategory === "Todos" || doc.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;

      const haystack = normalizeText(
        `${doc.code} ${doc.title} ${doc.description} ${doc.category} ${doc.tags.join(" ")}`
      );
      return haystack.includes(normalizedQuery);
    });
  }, [documents, query, selectedCategory]);

  return (
    <div className="space-y-8">
      {/* Barra de búsqueda y filtros */}
      <div className="rounded-md border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar por tema, palabra clave o anexo (ej. TEA, celular, accidente, acoso, PEI)..."
              aria-label="Buscar documentos y protocolos"
              className="w-full rounded-md border border-slate-300 bg-surface-50 py-3 pl-11 pr-10 text-sm text-slate-900 placeholder:text-slate-500 focus:border-brand-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-700/20"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Limpiar búsqueda"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="text-sm font-medium text-slate-600 md:text-right shrink-0">
            Mostrando{" "}
            <span className="font-bold text-slate-950">{filtered.length}</span>{" "}
            de {documents.length} documentos
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Filtrar por categoría de documento"
          className="mt-4 flex flex-wrap gap-2"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            const count =
              category === "Todos"
                ? documents.length
                : documents.filter((d) => d.category === category).length;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-brand-700 text-white shadow-sm"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                <span>{category}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                    active
                      ? "bg-white/20 text-white"
                      : "bg-white text-slate-600"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Resultados */}
      {filtered.length === 0 ? (
        <div className="rounded-md border border-dashed border-slate-300 bg-white p-12 text-center">
          <FileText
            className="mx-auto h-10 w-10 text-slate-400"
            aria-hidden="true"
          />
          <h3 className="mt-3 font-display text-lg font-bold text-slate-900">
            No encontramos documentos para &ldquo;{query}&rdquo;
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Prueba buscando con otro término (por ejemplo: convivencia, TEA,
            accidente, salidas o reglamento).
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("Todos");
            }}
            className="mt-4 inline-flex items-center rounded-full bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-800"
          >
            Ver todos los documentos
          </button>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((doc) => (
            <article
              key={doc.id}
              className="group flex flex-col justify-between rounded-md border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-brand-300 hover:shadow-md"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded bg-brand-50 px-2.5 py-1 text-xs font-bold text-brand-800 ring-1 ring-brand-200/60">
                    <OfficialDocIcon className="h-4 w-4" />
                    {doc.code}
                  </span>
                  <span className="text-xs font-medium text-slate-500">
                    {doc.category} · Vigente {doc.updatedYear}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-base font-bold leading-snug text-slate-950 group-hover:text-brand-800 transition-colors">
                  {doc.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {doc.description}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {doc.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-surface-100 px-2 py-0.5 text-[11px] font-medium text-slate-600"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 border-t border-slate-100 pt-4">
                <a
                  href={toPdfDownloadUrl(doc.url)}
                  target={doc.url.startsWith("/docs/") ? undefined : "_blank"}
                  rel={
                    doc.url.startsWith("/docs/")
                      ? undefined
                      : "noopener noreferrer"
                  }
                  download={doc.url.startsWith("/docs/") ? true : undefined}
                  aria-label={`Descargar PDF: ${doc.title}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-900"
                >
                  <FileDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Descargar PDF</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
