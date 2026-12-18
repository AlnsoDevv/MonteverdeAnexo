import { Suspense } from "react";
import type { Metadata } from "next";
import { CommunityDirectory } from "@/components/CommunityDirectory";

export const metadata: Metadata = {
  title: "Comunidad Escolar",
  description:
    "Directorio oficial de Profesores, Equipo Psicosocial, Asistentes de la Educación, Coordinación de Ciclos, Centro de Padres y Centro de Alumnos del Colegio Monteverde.",
};

export default function ComunidadPage() {
  return (
    <div>
      <section className="bg-brand-950 text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Comunidad Escolar
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-200">
            Encuentra los contactos oficiales de Profesores, Equipo Psicosocial,
            Asistentes de la Educación, Coordinación de Ciclos, Centro de Padres
            y Centro de Alumnos.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <Suspense
          fallback={
            <div className="rounded-md border border-slate-200 bg-white p-8 text-sm text-stone-600">
              Cargando comunidad escolar...
            </div>
          }
        >
          <CommunityDirectory />
        </Suspense>
      </section>
    </div>
  );
}
