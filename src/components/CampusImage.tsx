"use client";

import { useState } from "react";
import { SchoolCrest } from "@/components/SchoolCrest";

interface CampusImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function CampusImage({
  src,
  alt,
  className = "h-full w-full object-cover",
  fallbackLabel = "Colegio Monteverde · Peñalolén",
}: CampusImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-gradient-to-br from-brand-900 via-brand-800 to-slate-900 p-6 text-center text-white ${className}`}
      >
        <div className="space-y-2 opacity-90">
          <SchoolCrest alt="" className="mx-auto h-14 w-auto drop-shadow-md" />
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-200">
            {fallbackLabel}
          </p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
