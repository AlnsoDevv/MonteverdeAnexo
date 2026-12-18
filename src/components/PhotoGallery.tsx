"use client";

import { useEffect, useState } from "react";
import { Maximize2, X } from "lucide-react";
import { CampusImage } from "@/components/CampusImage";
import type { GalleryPhoto } from "@/lib/content/gallery";

interface PhotoGalleryProps {
  photos: GalleryPhoto[];
}

export function PhotoGallery({ photos }: PhotoGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveIndex(null);
      } else if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % photos.length
        );
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + photos.length) % photos.length
        );
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, photos.length]);

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {photos.map((photo, index) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`Ampliar imagen: ${photo.alt}`}
            className="group relative block w-full overflow-hidden rounded-md border border-slate-200 bg-slate-100 text-left shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <CampusImage
                src={photo.src}
                alt={photo.alt}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="pointer-events-none absolute inset-0 flex items-end justify-end bg-stone-950/0 p-3 transition-colors group-hover:bg-stone-950/20">
              <span className="inline-flex items-center gap-1.5 rounded-md bg-stone-950/80 px-2.5 py-1 text-xs font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100">
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Ver</span>
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox modal */}
      {activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.alt}
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/90 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-md border border-white/15 bg-stone-950 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3 text-white">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-white">
                  {activePhoto.title}
                </p>
                <p className="text-xs text-slate-400">
                  Foto {activeIndex + 1} de {photos.length}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Cerrar visor de fotos"
                className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/20 transition-colors"
              >
                <X className="h-4 w-4" aria-hidden="true" />
                <span>Cerrar</span>
              </button>
            </div>

            <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-black p-2 sm:p-4">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[70vh] w-auto max-w-full rounded-sm object-contain"
              />
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-white/10 px-4 py-3">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (activeIndex - 1 + photos.length) % photos.length
                  )
                }
                className="rounded-md border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/20 transition-colors"
              >
                Anterior
              </button>
              <span className="hidden text-xs text-slate-400 sm:inline">
                Usa las teclas izquierda/derecha o Esc para salir
              </span>
              <button
                type="button"
                onClick={() => setActiveIndex((activeIndex + 1) % photos.length)}
                className="rounded-full bg-brand-600 px-5 py-2 text-xs font-semibold text-white hover:bg-brand-500 transition-colors"
              >
                Siguiente
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
