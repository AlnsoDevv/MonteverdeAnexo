"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Mail, Search, Users, X } from "lucide-react";
import {
  COORDINATION_TEAM,
  EDUCATION_ASSISTANTS,
  PARENTS_CENTER_INFO,
  PSYCHOSOCIAL_INFO,
  PSYCHOSOCIAL_TEAM,
  STUDENT_CENTER_INFO,
  TEACHERS,
  type StaffMember,
} from "@/lib/content/community-data";
import { SITE_INFO } from "@/lib/content/data";

type CommunityTab =
  | "profesores"
  | "psicosocial"
  | "asistentes"
  | "coordinacion"
  | "centro-padres"
  | "centro-alumnos";

const TABS: Array<{ id: CommunityTab; label: string }> = [
  { id: "profesores", label: "Profesores" },
  { id: "psicosocial", label: "Equipo Psicosocial" },
  { id: "asistentes", label: "Asistentes de la Educación" },
  { id: "coordinacion", label: "Coordinación" },
  { id: "centro-padres", label: "Centro de Padres" },
  { id: "centro-alumnos", label: "Centro de Alumnos" },
];

function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function groupMembers(members: StaffMember[]): Record<string, StaffMember[]> {
  return members.reduce<Record<string, StaffMember[]>>((acc, member) => {
    if (!acc[member.group]) acc[member.group] = [];
    acc[member.group].push(member);
    return acc;
  }, {});
}

export function CommunityDirectory() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<CommunityTab>("profesores");
  const [query, setQuery] = useState("");

  useEffect(() => {
    const param = searchParams.get("seccion") as CommunityTab | null;
    if (param && TABS.some((t) => t.id === param)) {
      setActiveTab(param);
      setQuery("");
      return;
    }
    const hash = window.location.hash.replace("#", "") as CommunityTab;
    if (TABS.some((t) => t.id === hash)) {
      setActiveTab(hash);
      setQuery("");
    }
  }, [searchParams]);

  const currentMembers = useMemo(() => {
    const list =
      activeTab === "profesores"
        ? TEACHERS
        : activeTab === "psicosocial"
        ? PSYCHOSOCIAL_TEAM
        : activeTab === "asistentes"
        ? EDUCATION_ASSISTANTS
        : activeTab === "coordinacion"
        ? COORDINATION_TEAM
        : [];

    const q = normalize(query.trim());
    if (!q) return list;

    return list.filter((m) =>
      normalize(`${m.name} ${m.role} ${m.group} ${m.email}`).includes(q)
    );
  }, [activeTab, query]);

  const grouped = useMemo(() => groupMembers(currentMembers), [currentMembers]);
  const showSearch =
    activeTab === "profesores" ||
    activeTab === "asistentes" ||
    activeTab === "psicosocial" ||
    activeTab === "coordinacion";

  return (
    <div className="space-y-8">
      {/* Pestañas de secciones de Comunidad */}
      <div className="rounded-md border border-slate-200 bg-white p-5 shadow-sm space-y-4">
        <div
          role="tablist"
          aria-label="Secciones de la Comunidad Escolar"
          className="flex flex-wrap gap-2"
        >
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveTab(tab.id);
                  setQuery("");
                  router.replace(`/comunidad?seccion=${tab.id}`, {
                    scroll: false,
                  });
                }}
                className={`rounded-md px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? "bg-brand-700 text-white"
                    : "bg-slate-100 text-stone-700 hover:bg-slate-200"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {showSearch && (
          <div className="relative max-w-xl">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar por nombre, curso o cargo (ej. 3° Básico, Matemáticas, Secretaria)..."
              aria-label="Buscar integrante de la comunidad"
              className="w-full rounded-md border border-slate-300 bg-surface-50 py-2.5 pl-10 pr-10 text-sm text-stone-900 placeholder:text-stone-500 focus:border-brand-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-700/20"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Limpiar búsqueda"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-stone-400 hover:text-stone-700"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        )}
      </div>

      {/* Información explicativa del Equipo Psicosocial */}
      {activeTab === "psicosocial" && (
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-md border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="font-display text-base font-bold text-stone-950">
              ¿Qué es el Equipo Psicosocial?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">
              {PSYCHOSOCIAL_INFO.whatIs}
            </p>
          </div>
          <div className="rounded-md border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="font-display text-base font-bold text-stone-950">
              ¿A quiénes apoya?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">
              {PSYCHOSOCIAL_INFO.whoSupports}
            </p>
          </div>
          <div className="rounded-md border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="font-display text-base font-bold text-stone-950">
              ¿Cómo solicitar apoyo?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">
              {PSYCHOSOCIAL_INFO.howToAccess}
            </p>
          </div>
        </div>
      )}

      {/* Listado de integrantes agrupados */}
      {showSearch && (
        <div className="space-y-10">
          {Object.keys(grouped).length === 0 ? (
            <div className="rounded-md border border-dashed border-slate-300 bg-white p-10 text-center">
              <p className="font-display text-base font-bold text-stone-900">
                No encontramos resultados para &ldquo;{query}&rdquo;
              </p>
              <button
                type="button"
                onClick={() => setQuery("")}
                className="mt-4 rounded-full bg-brand-700 px-5 py-2 text-xs font-semibold text-white hover:bg-brand-800"
              >
                Ver listado completo
              </button>
            </div>
          ) : (
            Object.entries(grouped).map(([groupName, members]) => (
              <div key={groupName} className="space-y-4">
                <h2 className="font-display text-xl font-bold text-stone-950 border-b border-slate-200 pb-2">
                  {groupName}
                </h2>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {members.map((person, idx) => (
                    <article
                      key={`${person.email}-${person.role}-${idx}`}
                      className="flex flex-col justify-between rounded-md border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-brand-300"
                    >
                      <div className="flex items-start gap-3">
                        <div
                          aria-hidden="true"
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-brand-700 font-display text-xs font-bold text-white"
                        >
                          {getInitials(person.name)}
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-display text-sm font-bold leading-snug text-stone-950">
                            {person.name}
                          </h3>
                          <p className="mt-0.5 text-xs font-semibold text-brand-700">
                            {person.role}
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 border-t border-slate-100 pt-3">
                        <a
                          href={`mailto:${person.email}`}
                          className="inline-flex items-center gap-2 text-xs font-semibold text-stone-700 hover:text-brand-700 break-all"
                        >
                          <Mail
                            className="h-3.5 w-3.5 shrink-0 text-brand-700"
                            aria-hidden="true"
                          />
                          <span>{person.email}</span>
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Centro de Padres */}
      {activeTab === "centro-padres" && (
        <div className="rounded-md border border-slate-200 bg-white p-6 shadow-sm sm:p-8 space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-md bg-brand-700 text-white">
              <Users className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="font-display text-2xl font-bold text-stone-950">
              {PARENTS_CENTER_INFO.title}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-stone-700 sm:text-base">
            {PARENTS_CENTER_INFO.description}
          </p>
          <div className="rounded-md border border-slate-200 bg-surface-50 p-4 text-xs text-stone-600">
            {PARENTS_CENTER_INFO.note} Para consultas generales puedes escribir
            a{" "}
            <a
              href={`mailto:${SITE_INFO.generalEmail}`}
              className="font-semibold text-brand-700 underline"
            >
              {SITE_INFO.generalEmail}
            </a>
            .
          </div>
        </div>
      )}

      {/* Centro de Alumnos */}
      {activeTab === "centro-alumnos" && (
        <div className="rounded-md border border-slate-200 bg-white p-6 shadow-sm sm:p-8 space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-md bg-brand-700 text-white">
              <Users className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="font-display text-2xl font-bold text-stone-950">
              {STUDENT_CENTER_INFO.title}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-stone-700 sm:text-base">
            {STUDENT_CENTER_INFO.description}
          </p>
          <div className="rounded-md border border-slate-200 bg-surface-50 p-4 text-xs text-stone-600">
            {STUDENT_CENTER_INFO.note}
          </div>
        </div>
      )}
    </div>
  );
}
