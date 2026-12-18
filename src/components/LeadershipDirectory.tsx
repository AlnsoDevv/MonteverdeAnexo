import { Mail } from "lucide-react";
import { SITE_INFO } from "@/lib/content/data";
import type { DirectorContact } from "@/lib/content/types";

interface LeadershipDirectoryProps {
  items: DirectorContact[];
  title?: string;
  description?: string;
}

export function LeadershipDirectory({
  items,
  title = "Equipo Directivo",
  description = "Contactos oficiales de Dirección, Subdirección, UTP, Inspectoría General y Convivencia Escolar.",
}: LeadershipDirectoryProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
          {title}
        </h2>
        <p className="mt-1.5 text-sm text-slate-600">{description}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((person) => (
          <article
            key={person.id}
            className="flex flex-col justify-between rounded-md border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-brand-300"
          >
            <div className="flex items-start gap-3.5">
              <div
                aria-hidden="true"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-brand-700 font-display text-sm font-bold text-white"
              >
                {person.initials}
              </div>
              <div className="min-w-0">
                <h3 className="font-display text-base font-bold leading-snug text-slate-950">
                  {person.name}
                </h3>
                <p className="mt-0.5 text-xs font-semibold text-brand-700">
                  {person.role}
                </p>
              </div>
            </div>

            <div className="mt-4 border-t border-slate-100 pt-3">
              {person.email ? (
                <a
                  href={`mailto:${person.email}`}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 hover:text-brand-700 transition-colors break-all"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-brand-700" aria-hidden="true" />
                  <span>{person.email}</span>
                </a>
              ) : (
                <a
                  href={`mailto:${SITE_INFO.generalEmail}`}
                  className="inline-flex items-center gap-2 text-xs font-medium text-slate-500 hover:text-brand-700 transition-colors"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                  <span>Contacto vía Secretaría ({SITE_INFO.generalEmail})</span>
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
