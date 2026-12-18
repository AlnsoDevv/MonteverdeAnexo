import type { Metadata } from "next";
import { DocumentsExplorer } from "@/components/DocumentsExplorer";
import { SupplyListsSection } from "@/components/SupplyListsSection";
import { contentRepository } from "@/lib/content/repository";

export const metadata: Metadata = {
  title: "Documentos, Reglamentos y Protocolos",
  description:
    "Buscador oficial de Protocolos de Actuación, Reglamento Interno (RICE), Planes Institucionales y Proyecto Educativo (PEI) del Colegio Monteverde.",
};

export default function DocumentosPage() {
  const documents = contentRepository.getDocuments();
  const supplyLists = contentRepository.getSupplyLists();

  return (
    <div>
      <section className="bg-brand-950 text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Documentos, Reglamentos y Protocolos
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-200">
            Encuentra rápidamente cualquier protocolo de actuación, el
            Reglamento Interno, los Planes Institucionales o el PEI usando el
            buscador por palabra clave y los filtros por categoría.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-14">
        <div id="protocolos" className="scroll-mt-24">
          <DocumentsExplorer documents={documents} />
        </div>
        <div id="listas-de-utiles" className="scroll-mt-24">
          <SupplyListsSection items={supplyLists} />
        </div>
      </section>
    </div>
  );
}
