import { useId } from "react";

interface SchoolCrestProps {
  className?: string;
  alt?: string;
}

/**
 * Escudo oficial HD del Colegio Monteverde recortado al contorno exacto
 * del escudo dorado para tener fondo 100% transparente sobre cualquier color
 * (header blanco, footer azul oscuro, etc.) manteniendo la proporción real 3:4.
 */
export function SchoolCrest({
  className = "h-12 w-auto shrink-0",
  alt = "Escudo oficial Colegio Monteverde",
}: SchoolCrestProps) {
  const clipId = useId();

  return (
    <svg
      viewBox="24 83 702 855"
      className={className}
      role={alt ? "img" : undefined}
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
    >
      <defs>
        <clipPath id={clipId}>
          <path d="M 27 86 H 723 V 792 C 723 850 696 878 645 880 H 453 C 415 880 392 893 375 933 C 358 893 335 880 297 880 H 105 C 54 878 27 850 27 792 Z" />
        </clipPath>
      </defs>
      <image
        href="/images/escudo-monteverde.jpg"
        x="0"
        y="0"
        width="750"
        height="1000"
        preserveAspectRatio="xMidYMid meet"
        clipPath={`url(#${clipId})`}
      />
    </svg>
  );
}
