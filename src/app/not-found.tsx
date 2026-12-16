import Link from "next/link";
import { FileSearch } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
      <h1 className="font-display text-3xl font-extrabold text-slate-950 sm:text-4xl">
        Página no encontrada
      </h1>
      <p className="mt-3 text-sm text-slate-600 sm:text-base">
        El enlace que buscaste no existe o fue movido. Puedes volver al inicio o
        buscar directamente en nuestros documentos y protocolos.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center rounded-full bg-brand-700 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-800"
        >
          <span>Volver al Inicio</span>
        </Link>
        <Link
          href="/documentos"
          className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 hover:border-brand-400"
        >
          <FileSearch className="h-4 w-4" aria-hidden="true" />
          <span>Buscar Documentos</span>
        </Link>
      </div>
    </section>
  );
}
