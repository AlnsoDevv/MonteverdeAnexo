import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, FileDown, HelpCircle, Mail } from "lucide-react";
import { FaqAccordion } from "@/components/FaqAccordion";
import { contentRepository, toPdfDownloadUrl } from "@/lib/content/repository";

export const metadata: Metadata = {
  title: "Admisión y Matrículas 2027",
  description:
    "Proceso paso a paso de Admisión y Matrículas 2027 en Colegio Monteverde: documentación requerida, SAE y descarga de circular oficial.",
  openGraph: {
    title: "Admisión y Matrículas 2027 | Colegio Monteverde",
    description:
      "Requisitos SAE, etapas del proceso y descarga oficial de la Circular de Matrículas 2027.",
    images: [{ url: "/images/Entrada.jpeg", width: 1200, height: 630 }],
  },
};

export default function AdmisionPage() {
  const site = contentRepository.getSiteInfo();
  const steps = contentRepository.getAdmissionSteps();
  const requiredDocs = contentRepository.getAdmissionDocumentsRequired();
  const matriculasCircular = contentRepository.getNewsBySlug("matriculas-2027");
  const faqs = contentRepository.getFaqs();

  return (
    <div>
      <section className="bg-brand-950 text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Admisión y Matrículas 2027
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-200">
            Revisa de manera clara las etapas del proceso, los documentos
            físicos requeridos para estudiantes nuevos (SAE) y descarga la
            circular vigente.
          </p>

          {matriculasCircular?.externalDocumentUrl && (
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={toPdfDownloadUrl(matriculasCircular.externalDocumentUrl)}
                target={
                  matriculasCircular.externalDocumentUrl.startsWith("/docs/")
                    ? undefined
                    : "_blank"
                }
                rel={
                  matriculasCircular.externalDocumentUrl.startsWith("/docs/")
                    ? undefined
                    : "noopener noreferrer"
                }
                download={
                  matriculasCircular.externalDocumentUrl.startsWith("/docs/")
                    ? true
                    : undefined
                }
                className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-500 transition-colors"
              >
                <FileDown className="h-4 w-4" aria-hidden="true" />
                <span>Descargar Circular Matrículas 2027 (PDF)</span>
              </a>
              <Link
                href="/contacto"
                className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
              >
                <span>Consultar a Secretaría</span>
              </Link>
            </div>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Paso a paso */}
          <div id="etapas" className="scroll-mt-24 lg:col-span-7">
            <h2 className="font-display text-2xl font-bold text-slate-950">
              Etapas del Proceso
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Guía simple para acompañar a cada familia durante la postulación y
              matrícula.
            </p>

            <ol className="mt-6 space-y-4">
              {steps.map((item) => (
                <li
                  key={item.step}
                  className="flex gap-4 rounded-md border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-brand-700 font-display text-sm font-bold text-white">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-slate-950">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Documentación requerida */}
          <div id="documentacion" className="scroll-mt-24 space-y-6 lg:col-span-5">
            <div className="rounded-md border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
              <h2 className="font-display text-xl font-bold text-slate-950">
                Documentación Requerida (Estudiantes Nuevos SAE)
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Presentar en formato físico el día de la matrícula:
              </p>
              <ul className="mt-5 space-y-3">
                {requiredDocs.map((doc) => (
                  <li
                    key={doc}
                    className="flex items-start gap-2.5 text-sm text-slate-700"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                      aria-hidden="true"
                    />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-md border border-brand-200 bg-brand-50/70 p-6">
              <h3 className="flex items-center gap-2 font-display text-base font-bold text-brand-950">
                <HelpCircle className="h-5 w-5 text-brand-700" aria-hidden="true" />
                <span>Correos de apoyo para familias</span>
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-brand-700 shrink-0" />
                  <a
                    href={`mailto:${site.generalEmail}`}
                    className="font-medium underline hover:text-brand-800 break-all"
                  >
                    {site.generalEmail}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-brand-700 shrink-0" />
                  <a
                    href={`mailto:${site.tuitionEmail}`}
                    className="font-medium underline hover:text-brand-800 break-all"
                  >
                    {site.tuitionEmail}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-brand-700 shrink-0" />
                  <a
                    href={`mailto:${site.scholarshipsEmail}`}
                    className="font-medium underline hover:text-brand-800 break-all"
                  >
                    {site.scholarshipsEmail}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div id="faq" className="scroll-mt-24 mt-16 border-t border-slate-200 pt-14">
          <FaqAccordion items={faqs} />
        </div>
      </section>
    </div>
  );
}
