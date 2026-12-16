"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Calendar, Search } from "lucide-react";
import { formatChileanDate } from "@/lib/content/repository";
import type { NewsCategory, NewsItem } from "@/lib/content/types";

interface NewsExplorerProps {
  items: NewsItem[];
}

const CATEGORIES: Array<"Todas" | NewsCategory> = [
  "Todas",
  "Admisión",
  "Circular",
  "Noticia",
  "Comunidad",
];

export function NewsExplorer({ items }: NewsExplorerProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"Todas" | NewsCategory>("Todas");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      const okCat = category === "Todas" || item.category === category;
      if (!okCat) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q)
      );
    });
  }, [items, query, category]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 rounded-md border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filtrar circulares y noticias..."
            aria-label="Filtrar circulares y noticias"
            className="w-full rounded-md border border-slate-300 bg-surface-50 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-500 focus:border-brand-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-700/20"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-brand-700 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <article
            key={item.id}
            className="flex flex-col justify-between rounded-md border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="rounded bg-brand-50 px-2.5 py-1 font-bold text-brand-800">
                  {item.category}
                </span>
                <span className="inline-flex items-center gap-1 text-slate-500">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  {formatChileanDate(item.publishedAt)}
                </span>
              </div>

              <h2 className="mt-4 font-display text-lg font-bold leading-snug text-slate-950">
                <Link
                  href={`/noticias/${item.slug}`}
                  className="hover:text-brand-700 transition-colors"
                >
                  {item.title}
                </Link>
              </h2>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                {item.summary}
              </p>
            </div>

            <div className="mt-6 border-t border-slate-100 pt-4">
              <Link
                href={`/noticias/${item.slug}`}
                className="inline-flex items-center text-sm font-semibold text-brand-700 hover:text-brand-900"
              >
                <span>Leer comunicado completo</span>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
