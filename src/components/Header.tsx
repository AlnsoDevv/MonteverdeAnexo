"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { SchoolCrest } from "@/components/SchoolCrest";
import { SITE_INFO } from "@/lib/content/data";

const NAV_LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/colegio", label: "Nuestro Colegio" },
  { href: "/admision", label: "Admisión" },
  { href: "/documentos", label: "Documentos" },
  { href: "/noticias", label: "Noticias" },
  { href: "/contacto", label: "Contacto" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 rounded-lg"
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

        {/* Navegación escritorio */}
        <nav
          aria-label="Navegación principal"
          className="hidden lg:flex items-center gap-1"
        >
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-md px-3.5 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-brand-50 text-brand-800"
                    : "text-slate-700 hover:bg-slate-100 hover:text-slate-950"
                }`}
              >
                {link.label}
              </Link>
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

      {/* Menú móvil */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 pb-6 pt-3 shadow-lg">
          <nav aria-label="Navegación móvil" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3.5 py-2.5 text-base font-semibold transition-colors ${
                    active
                      ? "bg-brand-50 text-brand-800"
                      : "text-slate-700 hover:bg-slate-100 hover:text-slate-950"
                  }`}
                >
                  {link.label}
                </Link>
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
