import Link from "next/link";
import {
  Calendar,
  FileSearch,
  Instagram,
  MapPin,
  Phone,
} from "lucide-react";
import { BankAccountCard } from "@/components/BankAccountCard";
import { CampusBuildingIcon } from "@/components/BrandIcons";
import { CampusImage } from "@/components/CampusImage";
import { PhotoGallery } from "@/components/PhotoGallery";
import { SchoolCalendar } from "@/components/SchoolCalendar";
import { SchoolCrest } from "@/components/SchoolCrest";
import { getSchoolPhotos } from "@/lib/content/gallery";
import { contentRepository, formatChileanDate } from "@/lib/content/repository";

export default function HomePage() {
  const site = contentRepository.getSiteInfo();
  const featuredNews = contentRepository.getFeaturedNews(3);
  const campuses = contentRepository.getCampuses();
  const bankAccount = contentRepository.getBankAccount();
  const calendarEvents = contentRepository.getCalendarEvents();
  const schoolPhotos = getSchoolPhotos();
  const heroPhoto = schoolPhotos[0]?.src ?? "/images/hero-campus.jpg";
  const heroAlt =
    schoolPhotos[0]?.alt ?? "Campus principal del Colegio Monteverde en Peñalolén";

  return (
    <div>
      {/* Hero institucional limpio y de alto contraste */}
      <section className="relative overflow-hidden bg-stone-950 text-white">
        <div className="absolute inset-0">
          <CampusImage
            src={heroPhoto}
            alt={heroAlt}
            className="h-full w-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-stone-950/92 via-stone-950/72 to-brand-950/55" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="grid items-center gap-10 md:grid-cols-12">
            <div className="max-w-2xl space-y-6 md:col-span-8">
              <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Educación cercana, rigurosa y comprometida con cada familia.
              </h1>

              <p className="text-base leading-relaxed text-slate-200 sm:text-lg">
                {site.tagline} Accede de forma rápida a Admisión 2027, circulares
                oficiales, protocolos actualizados y plataforma FullCollege en
                nuestras sedes Tagua Tagua y Caburga.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/admision"
                  className="inline-flex items-center rounded-full bg-brand-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-950/40 hover:bg-brand-500 transition-colors"
                >
                  <span>Proceso de Admisión 2027</span>
                </Link>
                <Link
                  href="/documentos"
                  className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/20 transition-colors"
                >
                  <FileSearch className="h-4 w-4" aria-hidden="true" />
                  <span>Buscar Protocolos</span>
                </Link>
                <a
                  href={site.fullCollegeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-md border border-white/25 bg-stone-900/75 px-5 py-3.5 text-sm font-semibold text-white hover:bg-stone-900 transition-colors"
                >
                  <span>Ir a FullCollege</span>
                </a>
              </div>
            </div>

            <div className="flex md:col-span-4 items-center justify-center">
              <div className="relative flex items-center justify-center">
                <div
                  aria-hidden="true"
                  className="absolute h-48 w-48 rounded-full bg-brand-700/35 blur-3xl sm:h-56 sm:w-56"
                />
                <SchoolCrest
                  alt="Escudo oficial Colegio Monteverde"
                  className="relative h-40 w-auto sm:h-48 lg:h-56 drop-shadow-[0_18px_35px_rgba(0,0,0,0.55)]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Circulares y Noticias recientes */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="font-display text-3xl font-bold tracking-tight text-slate-950">
            Circulares y Noticias Recientes
          </h2>
          <Link
            href="/noticias"
            className="inline-flex items-center text-sm font-semibold text-brand-700 hover:text-brand-900"
          >
            <span>Ver todo el historial</span>
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {featuredNews.map((item) => (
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
                <h3 className="mt-4 font-display text-lg font-bold leading-snug text-slate-950">
                  <Link
                    href={`/noticias/${item.slug}`}
                    className="hover:text-brand-700 transition-colors"
                  >
                    {item.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.summary}
                </p>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-4">
                <Link
                  href={`/noticias/${item.slug}`}
                  className="inline-flex items-center text-sm font-semibold text-brand-700 hover:text-brand-900"
                >
                  <span>Leer más</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Nuestras Sedes */}
      <section className="border-y border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-slate-950">
              Dos sedes al servicio de nuestra comunidad
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Atención de lunes a viernes de 08:00 a 12:30 hrs y de 14:00 a
              17:30 hrs.
            </p>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {campuses.map((campus) => (
              <div
                key={campus.id}
                className="rounded-md border border-slate-200 bg-surface-50 p-6 sm:p-8"
              >
                <div className="flex items-start justify-between gap-4">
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
                  <span className="rounded bg-white px-3 py-1 text-xs font-semibold text-slate-600 border border-slate-200">
                    Peñalolén
                  </span>
                </div>

                <p className="mt-4 flex items-start gap-2 text-sm text-slate-700">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-700"
                    aria-hidden="true"
                  />
                  <span>{campus.address}</span>
                </p>

                <div className="mt-5 grid gap-2 sm:grid-cols-2">
                  {campus.phones.map((phone) => (
                    <a
                      key={phone.href}
                      href={phone.href}
                      className="flex items-center gap-2 rounded-md border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-800 hover:border-brand-300 hover:text-brand-700 transition-colors"
                    >
                      <Phone
                        className="h-4 w-4 shrink-0 text-brand-700"
                        aria-hidden="true"
                      />
                      <span className="truncate">
                        <span className="block text-[11px] font-medium text-slate-500">
                          {phone.label}
                        </span>
                        {phone.display}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Calendario de Fechas Clave */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SchoolCalendar events={calendarEvents} />
      </section>

      {/* Galería Monteverde Anexo */}
      <section className="border-t border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="font-display text-3xl font-bold tracking-tight text-slate-950">
              Galería Monteverde Anexo
            </h2>
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 hover:border-brand-400 hover:text-brand-700 transition-colors"
            >
              <Instagram className="h-4 w-4 text-brand-700" aria-hidden="true" />
              <span>Seguir a {site.instagramHandle}</span>
            </a>
          </div>

          <PhotoGallery photos={schoolPhotos} />
        </div>
      </section>

      {/* Bloque rápido de Mensualidades y Contacto */}
      <section className="border-t border-slate-200 bg-surface-100 py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="space-y-4 lg:col-span-5">
            <h2 className="font-display text-3xl font-bold tracking-tight text-slate-950">
              Información clara para tus trámites diarios
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              Copia los datos bancarios oficiales en un clic o revisa nuestras
              sedes, horarios y formulario de contacto directo.
            </p>
            <div className="pt-2">
              <Link
                href="/contacto"
                className="inline-flex items-center rounded-full bg-brand-700 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-800 transition-colors"
              >
                <span>Ir a Contacto y Mapa</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <BankAccountCard bankAccount={bankAccount} />
          </div>
        </div>
      </section>
    </div>
  );
}
