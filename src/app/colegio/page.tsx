import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import {
  AcademicBookIcon,
  CampusBuildingIcon,
  FamilyAllianceIcon,
  InclusionHeartIcon,
  IntegralGrowthIcon,
} from "@/components/BrandIcons";
import { CampusImage } from "@/components/CampusImage";
import { LeadershipDirectory } from "@/components/LeadershipDirectory";
import { getSchoolPhotos } from "@/lib/content/gallery";
import { contentRepository } from "@/lib/content/repository";

export const metadata: Metadata = {
  title: "Nuestro Colegio",
  description:
    "Conoce el proyecto educativo, sellos formativos y sedes Tagua Tagua y Caburga del Colegio Monteverde en Peñalolén.",
};

const PILLARS = [
  {
    icon: AcademicBookIcon,
    title: "Formación Académica Sólida",
    description:
      "Acompañamiento pedagógico desde Educación Parvularia hasta Enseñanza Media, promoviendo hábitos de estudio y pensamiento crítico.",
  },
  {
    icon: InclusionHeartIcon,
    title: "Convivencia e Inclusión",
    description:
      "Espacios seguros, protocolos claros y equipos psicosociales orientados al respeto, la inclusión y el bienestar socioemocional.",
  },
  {
    icon: FamilyAllianceIcon,
    title: "Alianza con las Familias",
    description:
      "Comunicación transparente mediante FullCollege, Centro General de Padres y canales directos de atención en ambas sedes.",
  },
  {
    icon: IntegralGrowthIcon,
    title: "Desarrollo Integral",
    description:
      "Salidas pedagógicas, talleres, deporte y participación estudiantil que fortalecen la vida comunitaria en Peñalolén.",
  },
];

export default function ColegioPage() {
  const campuses = contentRepository.getCampuses();
  const directivos = contentRepository.getDirectivos();
  const schoolPhotos = getSchoolPhotos();
  const featuredPhoto = schoolPhotos[1] ?? schoolPhotos[0];

  return (
    <div>
      {/* Encabezado de página */}
      <section className="bg-brand-950 text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Nuestro Colegio
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-200">
            Una comunidad educativa arraigada en Peñalolén, comprometida con el
            aprendizaje, la convivencia respetuosa y la transparencia con las
            familias.
          </p>
        </div>
      </section>

      {/* Presentación + imagen */}
      <section
        id="proyecto"
        className="scroll-mt-24 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="space-y-5 lg:col-span-6">
            <h2 className="font-display text-2xl font-bold text-slate-950 sm:text-3xl">
              Proyecto Educativo y Comunidad
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              En Colegio Monteverde trabajamos cada día para ofrecer un entorno
              cercano, ordenado y exigente, donde cada estudiante pueda
              desarrollar su potencial académico y personal desde Kínder hasta
              4° Medio.
            </p>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Nuestra gestión se respalda en documentos públicos y actualizados
              —como el Proyecto Educativo Institucional (PEI), el Reglamento
              Interno y la Cuenta Pública anual— disponibles para toda la
              comunidad.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/documentos"
                className="inline-flex items-center rounded-full bg-brand-700 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-800 transition-colors"
              >
                <span>Ver PEI y Reglamentos</span>
              </Link>
              <Link
                href="/noticias/cuenta-publica-2025"
                className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 hover:border-brand-400 hover:text-brand-700 transition-colors"
              >
                <span>Cuenta Pública 2025</span>
              </Link>
            </div>
          </div>

          <div className="overflow-hidden rounded-md border border-slate-200 shadow-md lg:col-span-6">
            <div className="aspect-[4/3]">
              <CampusImage
                src={featuredPhoto?.src ?? "/images/comunidad-aula.jpg"}
                alt={featuredPhoto?.alt ?? "Instalaciones del Colegio Monteverde"}
              />
            </div>
          </div>
        </div>

        {/* Sellos */}
        <div
          id="sellos"
          className="scroll-mt-24 mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-md border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-md bg-gradient-to-br from-brand-50 to-amber-50/70 ring-1 ring-brand-200/70">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="mt-4 font-display text-base font-bold text-slate-950">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Equipo Directivo */}
      <section
        id="directivos"
        className="scroll-mt-24 border-t border-slate-200 bg-surface-50 py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <LeadershipDirectory items={directivos} />
        </div>
      </section>

      {/* Sedes */}
      <section
        id="sedes"
        className="scroll-mt-24 border-t border-slate-200 bg-white py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-slate-950 sm:text-3xl">
            Nuestras Sedes en Peñalolén
          </h2>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {campuses.map((campus) => (
              <div
                key={campus.id}
                className="rounded-md border border-slate-200 bg-surface-50 p-6 sm:p-8"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-white ring-1 ring-brand-200/80 shadow-sm">
                    <CampusBuildingIcon className="h-7 w-7" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-950">
                      {campus.name}
                    </h3>
                    <p className="text-sm font-medium text-brand-700">
                      {campus.subtitle}
                    </p>
                  </div>
                </div>
                <p className="mt-4 flex items-start gap-2 text-sm text-slate-700">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-700"
                    aria-hidden="true"
                  />
                  <span>{campus.address}</span>
                </p>
                {campus.addressNote && (
                  <p className="mt-1 text-xs text-slate-500">
                    * {campus.addressNote}
                  </p>
                )}
                <div className="mt-4 flex flex-wrap gap-2">
                  {campus.phones.map((phone) => (
                    <a
                      key={phone.href}
                      href={phone.href}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:border-brand-300 hover:text-brand-700"
                    >
                      <Phone className="h-3.5 w-3.5 text-brand-700" />
                      <span>
                        {phone.label}: {phone.display}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
