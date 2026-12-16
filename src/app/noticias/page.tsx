import type { Metadata } from "next";
import { NewsExplorer } from "@/components/NewsExplorer";
import { contentRepository } from "@/lib/content/repository";

export const metadata: Metadata = {
  title: "Circulares y Noticias",
  description:
    "Comunicados oficiales, circulares informativas y novedades recientes de la comunidad del Colegio Monteverde.",
};

export default function NoticiasPage() {
  const news = contentRepository.getNews();

  return (
    <div>
      <section className="bg-brand-950 text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Circulares y Noticias
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-200">
            Consulta los comunicados vigentes ordenados por fecha y categoría,
            sin publicaciones obsoletas ni enlaces rotos.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <NewsExplorer items={news} />
      </section>
    </div>
  );
}
