import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, CheckCircle2, FileDown } from "lucide-react";
import {
  contentRepository,
  formatChileanDate,
  toPdfDownloadUrl,
} from "@/lib/content/repository";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return contentRepository.getNews().map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = contentRepository.getNewsBySlug(slug);
  if (!item) {
    return { title: "Comunicado no encontrado" };
  }
  return {
    title: item.title,
    description: item.summary,
    openGraph: {
      type: "article",
      locale: "es_CL",
      title: item.title,
      description: item.summary,
      publishedTime: item.publishedAt,
      images: [
        {
          url: "/images/Entrada.jpeg",
          width: 1200,
          height: 630,
          alt: item.title,
        },
      ],
    },
  };
}

export default async function NoticiaDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const item = contentRepository.getNewsBySlug(slug);

  if (!item) {
    notFound();
  }

  return (
    <article>
      <section className="bg-brand-950 text-white">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
          <Link
            href="/noticias"
            className="inline-flex items-center text-sm font-medium text-amber-200 hover:text-white transition-colors"
          >
            <span>Volver a Circulares y Noticias</span>
          </Link>

          <div className="mt-5 flex flex-wrap items-center gap-3 text-xs">
            <span className="rounded-full bg-brand-700 px-3 py-1 font-bold uppercase tracking-wider text-white">
              {item.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-300">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              {formatChileanDate(item.publishedAt)}
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            {item.title}
          </h1>
          <p className="mt-3 text-base text-slate-200">{item.summary}</p>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-md border border-slate-200 bg-white p-6 shadow-sm sm:p-10 space-y-6">
          <div className="space-y-4 text-base leading-relaxed text-slate-700">
            {item.content.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {item.highlights && item.highlights.length > 0 && (
            <div className="rounded-md border border-slate-200 bg-surface-50 p-5">
              <h2 className="font-display text-base font-bold text-slate-950">
                Puntos clave de este comunicado
              </h2>
              <ul className="mt-3 space-y-2">
                {item.highlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-slate-700"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-700"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {item.externalDocumentUrl && (
            <div className="pt-2">
              <a
                href={toPdfDownloadUrl(item.externalDocumentUrl)}
                target={
                  item.externalDocumentUrl.startsWith("/docs/")
                    ? undefined
                    : "_blank"
                }
                rel={
                  item.externalDocumentUrl.startsWith("/docs/")
                    ? undefined
                    : "noopener noreferrer"
                }
                download={
                  item.externalDocumentUrl.startsWith("/docs/")
                    ? true
                    : undefined
                }
                className="inline-flex items-center gap-2 rounded-full bg-brand-700 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-800 transition-colors"
              >
                <FileDown className="h-4 w-4" aria-hidden="true" />
                <span>
                  {item.externalDocumentLabel ?? "Descargar documento PDF"}
                </span>
              </a>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
