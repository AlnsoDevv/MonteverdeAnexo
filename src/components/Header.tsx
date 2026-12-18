"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { SchoolCrest } from "@/components/SchoolCrest";
import { SITE_INFO } from "@/lib/content/data";

interface SubNavItem {
  href: string;
  label: string;
  description: string;
}

interface NavItem {
  href: string;
  label: string;
  children?: SubNavItem[];
}

const NAV_LINKS: NavItem[] = [
  { href: "/", label: "Inicio" },
  {
    href: "/colegio",
    label: "Nuestro Colegio",
    children: [
      {
        href: "/colegio#proyecto",
        label: "Proyecto Educativo",
        description: "Visión, comunidad y Cuenta Pública",
      },
      {
        href: "/colegio#sellos",
        label: "Sellos Formativos",
        description: "Pilares académicos y de convivencia",
      },
      {
        href: "/colegio#directivos",
        label: "Equipo Directivo",
        description: "Dirección, Subdirección, UTP e Inspectoría",
      },
      {
        href: "/colegio#sedes",
        label: "Nuestras Sedes",
        description: "Sede Tagua Tagua y Sede Caburga",
      },
    ],
  },
  {
    href: "/comunidad",
    label: "Comunidad",
    children: [
      {
        href: "/comunidad?seccion=profesores",
        label: "Profesores",
        description: "Profesores jefes y de asignatura",
      },
      {
        href: "/comunidad?seccion=psicosocial",
        label: "Equipo Psicosocial",
        description: "Apoyo psicosocial y Convivencia Escolar",
      },
      {
        href: "/comunidad?seccion=asistentes",
        label: "Asistentes de la Educación",
        description: "Administrativos, Párvulos, Inspectores y Auxiliares",
      },
      {
        href: "/comunidad?seccion=coordinacion",
        label: "Coordinación",
        description: "Coordinación de ciclos académicos",
      },
      {
        href: "/comunidad?seccion=centro-padres",
        label: "Centro de Padres",
        description: "CPA Monteverde",
      },
      {
        href: "/comunidad?seccion=centro-alumnos",
        label: "Centro de Alumnos",
        description: "Representantes estudiantiles",
      },
    ],
  },
  {
    href: "/admision",
    label: "Admisión",
    children: [
      {
        href: "/admision#etapas",
        label: "Etapas del Proceso SAE",
        description: "Paso a paso de postulación y matrícula",
      },
      {
        href: "/admision#documentacion",
        label: "Documentación Requerida",
        description: "Antecedentes físicos para estudiantes nuevos",
      },
      {
        href: "/admision#faq",
        label: "Preguntas Frecuentes",
        description: "Dudas sobre SAE, becas y horarios",
      },
    ],
  },
  {
    href: "/documentos",
    label: "Reglamentos",
    children: [
      {
        href: "/documentos#protocolos",
        label: "Buscador de Protocolos y RICE",
        description: "18 protocolos vigentes, Planes y PEI",
      },
      {
        href: "/documentos#listas-de-utiles",
        label: "Listas de Útiles y Plan Lector",
        description: "Kínder, Enseñanza Básica y Media",
      },
    ],
  },
  {
    href: "/noticias",
    label: "Noticias",
    children: [
      {
        href: "/noticias",
        label: "Todas las Circulares y Noticias",
        description: "Historial completo filtrable",
      },
      {
        href: "/noticias/matriculas-2027",
        label: "Circular Matrículas 2027",
        description: "Instrucciones y enlace oficial",
      },
      {
        href: "/noticias/comunicado-gratuidad-2026",
        label: "Comunicado Gratuidad 2026",
        description: "Información oficial para apoderados",
      },
      {
        href: "/noticias/cuenta-publica-2025",
        label: "Cuenta Pública 2025",
        description: "Gestión académica y financiera",
      },
    ],
  },
  {
    href: "/contacto",
    label: "Contacto",
    children: [
      {
        href: "/contacto#sedes",
        label: "Sedes y Teléfonos",
        description: "Horarios y números clicables",
      },
      {
        href: "/contacto#directivos",
        label: "Contactos de Directivos",
        description: "Correos oficiales del Equipo Directivo",
      },
      {
        href: "/contacto#formulario",
        label: "Formulario de Contacto",
        description: "Enviar consulta a Secretaría",
      },
      {
        href: "/contacto#mapa",
        label: "Mapa de Ubicación",
        description: "Sede Tagua Tagua, Peñalolén",
      },
      {
        href: "/contacto#mensualidades",
        label: "Pago de Mensualidades",
        description: "Datos bancarios copiables en 1 clic",
      },
      {
        href: "/contacto#faq",
        label: "Preguntas Frecuentes",
        description: "Respuestas rápidas para familias",
      },
    ],
  },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 rounded-md"
          onClick={() => setMobileOpen(false)}
        >
          <SchoolCrest
            alt="Escudo oficial Colegio Monteverde"
            className="h-12 w-auto shrink-0 drop-shadow-sm"
          />
          <div className="leading-tight">
            <span className="block font-display text-lg font-bold tracking-tight text-slate-950">
              {SITE_INFO.name}
            </span>
            <span className="block text-xs font-medium text-slate-500">
              {SITE_INFO.commune}
            </span>
          </div>
        </Link>

        {/* Navegación escritorio con menú desplegable al pasar el mouse */}
        <nav
          aria-label="Navegación principal"
          className="hidden lg:flex items-center gap-1"
        >
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            const hasChildren = Boolean(link.children && link.children.length > 0);
            const isWide = Boolean(link.children && link.children.length >= 6);
            const isOpen = openMenu === link.href;

            return (
              <div
                key={link.href}
                className="relative flex justify-center"
                onMouseEnter={() => hasChildren && setOpenMenu(link.href)}
                onMouseLeave={() =>
                  setOpenMenu((prev) => (prev === link.href ? null : prev))
                }
              >
                <Link
                  href={link.href}
                  prefetch={true}
                  onClick={() => setOpenMenu(null)}
                  className={`inline-flex items-center rounded-md px-3 py-2 text-sm font-semibold transition-colors duration-150 ${
                    active
                      ? "bg-brand-50 text-brand-800"
                      : "text-slate-700 hover:bg-slate-100 hover:text-slate-950"
                  }`}
                >
                  {link.label}
                </Link>

                {hasChildren && link.children && (
                  <div
                    className={`absolute left-1/2 top-full z-50 -translate-x-1/2 origin-top pt-2.5 transition-all duration-200 ease-out ${
                      isOpen
                        ? "pointer-events-auto visible opacity-100 translate-y-0 scale-100"
                        : "pointer-events-none invisible opacity-0 translate-y-2 scale-[0.98]"
                    } ${isWide ? "w-[440px]" : "w-64"}`}
                  >
                    <div
                      className={`rounded-md border border-slate-200 border-t-2 border-t-brand-700 bg-white p-2 shadow-xl ${
                        isWide ? "grid grid-cols-2 gap-1" : "space-y-0.5"
                      }`}
                    >
                      {link.children.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          prefetch={true}
                          onClick={(e) => {
                            setOpenMenu(null);
                            e.currentTarget.blur();
                          }}
                          className="block rounded-md px-3 py-2.5 transition-colors duration-150 hover:bg-brand-50/80"
                        >
                          <span className="block text-sm font-semibold text-stone-900">
                            {sub.label}
                          </span>
                          <span className="mt-0.5 block text-xs text-stone-500">
                            {sub.description}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* CTA FullCollege + botón móvil */}
        <div className="flex items-center gap-3">
          <a
            href={SITE_INFO.fullCollegeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center rounded-full bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-brand-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 focus-visible:ring-offset-2 transition-colors"
          >
            <span>FullCollege</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú de navegación"}
            className="inline-flex lg:hidden items-center justify-center rounded-md border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 hover:text-slate-950"
          >
            {mobileOpen ? (
              <X className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Menú móvil con subsecciones directas */}
      {mobileOpen && (
        <div className="max-h-[80vh] overflow-y-auto lg:hidden border-t border-slate-200 bg-white px-4 pb-6 pt-3 shadow-lg">
          <nav aria-label="Navegación móvil" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <div key={link.href} className="space-y-1">
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block rounded-md px-3.5 py-2.5 text-base font-semibold transition-colors ${
                      active
                        ? "bg-brand-50 text-brand-800"
                        : "text-slate-800 hover:bg-slate-100 hover:text-slate-950"
                    }`}
                  >
                    {link.label}
                  </Link>
                  {link.children && (
                    <div className="ml-3 border-l-2 border-slate-200 pl-3 pb-1 space-y-0.5">
                      {link.children.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={() => setMobileOpen(false)}
                          className="block rounded-md px-2.5 py-1.5 text-sm text-slate-600 hover:bg-brand-50/70 hover:text-brand-800"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
            <a
              href={SITE_INFO.fullCollegeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center justify-center rounded-full bg-brand-700 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-800"
            >
              <span>Ingresar a FullCollege</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
