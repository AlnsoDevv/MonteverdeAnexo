import Link from "next/link";
import { Clock, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { SchoolCrest } from "@/components/SchoolCrest";
import { contentRepository } from "@/lib/content/repository";

export function Footer() {
  const site = contentRepository.getSiteInfo();
  const campuses = contentRepository.getCampuses();

  return (
    <footer className="bg-stone-950 text-stone-300 border-t-2 border-brand-800">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Identidad */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <SchoolCrest
                alt="Escudo oficial Colegio Monteverde"
                className="h-14 w-auto shrink-0 drop-shadow-md"
              />
              <div>
                <p className="font-display text-lg font-bold text-white">
                  {site.name}
                </p>
                <p className="text-xs text-stone-400">{site.foundation}</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-stone-400">
              {site.tagline}
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-stone-700 bg-stone-900 px-3 py-2 text-xs font-semibold text-white hover:border-brand-500 hover:bg-brand-950 transition-colors"
              >
                <Instagram className="h-4 w-4 text-brand-400" aria-hidden="true" />
                <span>{site.instagramHandle}</span>
              </a>
              <a
                href={site.fullCollegeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-full bg-brand-700 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-600 transition-colors"
              >
                <span>FullCollege</span>
              </a>
            </div>
          </div>

          {/* Navegación */}
          <div>
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Navegación
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/colegio" className="hover:text-white transition-colors">
                  Nuestro Colegio y Sedes
                </Link>
              </li>
              <li>
                <Link href="/comunidad" className="hover:text-white transition-colors">
                  Comunidad Escolar y Profesores
                </Link>
              </li>
              <li>
                <Link href="/admision" className="hover:text-white transition-colors">
                  Admisión y Matrículas 2027
                </Link>
              </li>
              <li>
                <Link href="/documentos" className="hover:text-white transition-colors">
                  Reglamentos y Protocolos
                </Link>
              </li>
              <li>
                <Link href="/noticias" className="hover:text-white transition-colors">
                  Circulares y Noticias
                </Link>
              </li>
              <li>
                <Link href="/contacto" className="hover:text-white transition-colors">
                  Contacto y Pago de Mensualidades
                </Link>
              </li>
            </ul>
          </div>

          {/* Sedes */}
          <div>
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Nuestras Sedes
            </h2>
            <div className="mt-4 space-y-4 text-sm">
              {campuses.map((campus) => (
                <div key={campus.id} className="space-y-1">
                  <p className="font-semibold text-white">{campus.name}</p>
                  <p className="flex items-start gap-2 text-xs text-stone-400">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-400" aria-hidden="true" />
                    <span>{campus.address}</span>
                  </p>
                  <p className="flex items-center gap-2 text-xs text-stone-400">
                    <Phone className="h-3.5 w-3.5 shrink-0 text-brand-400" aria-hidden="true" />
                    <a
                      href={campus.phones[0].href}
                      className="hover:text-white transition-colors"
                    >
                      {campus.phones[0].display}
                    </a>
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Horario y correo */}
          <div>
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Atención a Familias
            </h2>
            <div className="mt-4 space-y-3 text-sm text-stone-400">
              <p className="flex items-start gap-2">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" aria-hidden="true" />
                <span>
                  Lunes a Viernes
                  <br />
                  08:00 – 12:30 hrs y 14:00 – 17:30 hrs
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-brand-400" aria-hidden="true" />
                <a
                  href={`mailto:${site.generalEmail}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {site.generalEmail}
                </a>
              </p>
              <p className="text-xs text-stone-500">
                Sábados y domingos: cerrado.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-stone-800 pt-8 text-xs text-stone-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name} · {site.foundation}. Todos los derechos reservados.
          </p>
          <p className="text-stone-500">
            Peñalolén, Región Metropolitana, Chile
          </p>
        </div>
      </div>
    </footer>
  );
}
