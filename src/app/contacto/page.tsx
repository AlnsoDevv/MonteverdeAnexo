import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { BankAccountCard } from "@/components/BankAccountCard";
import { CampusBuildingIcon } from "@/components/BrandIcons";
import { ContactForm } from "@/components/ContactForm";
import { FaqAccordion } from "@/components/FaqAccordion";
import { LeadershipDirectory } from "@/components/LeadershipDirectory";
import { contentRepository } from "@/lib/content/repository";

export const metadata: Metadata = {
  title: "Contacto y Sedes",
  description:
    "Teléfonos, horarios de atención, mapa de Sede Tagua Tagua, Sede Caburga, formulario de contacto y datos bancarios de Colegio Monteverde.",
};

export default function ContactoPage() {
  const site = contentRepository.getSiteInfo();
  const campuses = contentRepository.getCampuses();
  const bankAccount = contentRepository.getBankAccount();
  const faqs = contentRepository.getFaqs();
  const directivos = contentRepository.getDirectivos();
  const mainCampus = campuses[0];

  return (
    <div>
      <section className="bg-brand-950 text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Contacto, Sedes y Pagos
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-200">
            Comunícate directamente con Sede Tagua Tagua o Sede Caburga,
            envíanos una consulta o copia los datos oficiales para el pago de
            mensualidades.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
        {/* Tarjetas de sedes */}
        <div id="sedes" className="scroll-mt-24 grid gap-6 lg:grid-cols-2">
          {campuses.map((campus) => (
            <div
              key={campus.id}
              className="rounded-md border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-brand-50 to-amber-50/70 ring-1 ring-brand-200/70">
                  <CampusBuildingIcon className="h-7 w-7" />
                </div>
                <div>
                  <h2 className="font-display text-xl font-bold text-slate-950">
                    {campus.name}
                  </h2>
                  <p className="text-sm font-medium text-brand-700">
                    {campus.subtitle}
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-3 text-sm text-slate-700">
                <p className="flex items-start gap-2.5">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-700"
                    aria-hidden="true"
                  />
                  <span>{campus.address}</span>
                </p>
                <p className="flex items-start gap-2.5">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-700"
                    aria-hidden="true"
                  />
                  <span>{campus.schedule}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail
                    className="h-4 w-4 shrink-0 text-brand-700"
                    aria-hidden="true"
                  />
                  <a
                    href={`mailto:${site.generalEmail}`}
                    className="font-medium underline hover:text-brand-800"
                  >
                    {site.generalEmail}
                  </a>
                </p>
              </div>

              <div className="mt-5 grid gap-2 sm:grid-cols-2">
                {campus.phones.map((phone) => (
                  <a
                    key={phone.href}
                    href={phone.href}
                    className="flex items-center gap-2 rounded-md border border-slate-200 bg-surface-50 px-3.5 py-2.5 text-sm font-semibold text-slate-800 hover:border-brand-300 hover:text-brand-700 transition-colors"
                  >
                    <Phone
                      className="h-4 w-4 shrink-0 text-brand-700"
                      aria-hidden="true"
                    />
                    <span>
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

        {/* Equipo Directivo */}
        <div id="directivos" className="scroll-mt-24 border-t border-slate-200 pt-12">
          <LeadershipDirectory items={directivos} />
        </div>

        {/* Formulario + Mapa */}
        <div className="grid gap-8 lg:grid-cols-12">
          <div id="formulario" className="scroll-mt-24 lg:col-span-7">
            <ContactForm />
          </div>

          <div
            id="mapa"
            className="scroll-mt-24 overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm lg:col-span-5 flex flex-col"
          >
            <div className="border-b border-slate-100 p-5">
              <h2 className="font-display text-lg font-bold text-slate-950">
                Ubicación Sede Tagua Tagua
              </h2>
              <p className="text-xs text-slate-600">{mainCampus.address}</p>
            </div>
            <div className="flex-1 min-h-[340px]">
              <iframe
                title="Mapa de ubicación Colegio Monteverde Sede Tagua Tagua, Peñalolén"
                src={mainCampus.mapEmbedUrl}
                className="h-full w-full min-h-[340px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>

        {/* Datos bancarios */}
        <div id="mensualidades" className="scroll-mt-24">
          <BankAccountCard bankAccount={bankAccount} />
        </div>

        {/* Preguntas Frecuentes */}
        <div id="faq" className="scroll-mt-24 border-t border-slate-200 pt-12">
          <FaqAccordion items={faqs} />
        </div>
      </section>
    </div>
  );
}
