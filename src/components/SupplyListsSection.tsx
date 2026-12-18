"use client";

import { useMemo, useState } from "react";
import { BookOpen, FileDown } from "lucide-react";
import { toPdfDownloadUrl } from "@/lib/content/repository";
import type { SchoolLevel, SupplyListItem } from "@/lib/content/types";

interface SupplyListsSectionProps {
  items: SupplyListItem[];
}

const LEVELS: SchoolLevel[] = [
  "Educación Parvularia",
  "Enseñanza Básica",
  "Enseñanza Media",
];

export function SupplyListsSection({ items }: SupplyListsSectionProps) {
  const [activeLevel, setActiveLevel] = useState<SchoolLevel>("Enseñanza Básica");

  const visibleItems = useMemo(
    () => items.filter((item) => item.level === activeLevel),
    [items, activeLevel]
  );

  return (
    <div className="space-y-6 rounded-md border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 lg:flex-row lg:items-end">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950">
            Listas de Útiles y Plan Lector
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Selecciona el nivel educativo para consultar los materiales y
            lecturas complementarias de cada curso.
          </p>
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Seleccionar nivel educativo">
          {LEVELS.map((level) => {
            const active = activeLevel === level;
            return (
              <button
                key={level}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveLevel(level)}
                className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-brand-700 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {level}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {visibleItems.map((item) => (
          <div
            key={item.id}
            className="flex flex-col justify-between rounded-md border border-slate-200 bg-surface-50 p-4 transition-colors hover:border-brand-300"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-base font-bold text-slate-950">
                  {item.grade}
                </h3>
                <span className="rounded bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-600 border border-slate-200">
                  {item.year}
                </span>
              </div>

              {item.includesReadingPlan && (
                <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-brand-800">
                  <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Incluye Plan Lector</span>
                </p>
              )}
            </div>

            <a
              href={toPdfDownloadUrl(item.url)}
              target={item.url.startsWith("/docs/") ? undefined : "_blank"}
              rel={
                item.url.startsWith("/docs/")
                  ? undefined
                  : "noopener noreferrer"
              }
              download={item.url.startsWith("/docs/") ? true : undefined}
              className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-full bg-brand-700 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-800 transition-colors"
            >
              <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Descargar PDF</span>
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
