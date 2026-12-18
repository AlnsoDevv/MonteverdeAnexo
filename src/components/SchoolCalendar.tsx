"use client";

import { useMemo, useState } from "react";
import type { CalendarCategory, CalendarEvent } from "@/lib/content/types";

interface SchoolCalendarProps {
  events: CalendarEvent[];
}

const CATEGORIES: Array<"Todas" | CalendarCategory> = [
  "Todas",
  "Académico",
  "Admisión",
  "Vacaciones",
  "Comunidad",
];

export function SchoolCalendar({ events }: SchoolCalendarProps) {
  const [selected, setSelected] = useState<"Todas" | CalendarCategory>("Todas");

  const filtered = useMemo(() => {
    if (selected === "Todas") return events;
    return events.filter((ev) => ev.category === selected);
  }, [events, selected]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-slate-950">
            Fechas Clave del Año Escolar
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">
            Hitos principales para organizar el año académico en familia.
          </p>
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtrar fechas clave">
          {CATEGORIES.map((cat) => {
            const active = selected === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelected(cat)}
                className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-brand-700 text-white"
                    : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((ev) => (
          <article
            key={ev.id}
            className="flex gap-4 rounded-md border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex h-14 w-16 shrink-0 flex-col items-center justify-center rounded-md bg-brand-950 px-2 text-center text-white">
              <span className="text-xs font-bold leading-tight">
                {ev.dayLabel}
              </span>
            </div>

            <div className="min-w-0 flex-1">
              <span className="inline-block rounded border border-slate-200 bg-surface-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700">
                {ev.category}
              </span>
              <h3 className="mt-2 font-display text-base font-bold leading-snug text-slate-950">
                {ev.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {ev.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
