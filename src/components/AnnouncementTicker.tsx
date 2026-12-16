"use client";

import { useState } from "react";
import Link from "next/link";
import { Pause, Play } from "lucide-react";
import type { AnnouncementItem } from "@/lib/content/types";

interface AnnouncementTickerProps {
  items: AnnouncementItem[];
}

export function AnnouncementTicker({ items }: AnnouncementTickerProps) {
  const [paused, setPaused] = useState(false);

  if (items.length === 0) return null;

  const badgeStyle = (variant: AnnouncementItem["variant"]) => {
    switch (variant) {
      case "urgent":
        return "bg-amber-400 text-slate-950";
      case "event":
        return "bg-white/15 text-white";
      default:
        return "bg-brand-500/40 text-white border border-white/20";
    }
  };

  const renderGroup = (groupKey: string, ariaHidden = false) => (
    <div
      key={groupKey}
      aria-hidden={ariaHidden}
      className="flex shrink-0 items-center gap-8 pr-8"
    >
      {items.map((item) => {
        const inner = (
          <span className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-medium text-white/95 hover:text-amber-200 transition-colors">
            <span
              className={`rounded-full px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide ${badgeStyle(
                item.variant
              )}`}
            >
              {item.label}
            </span>
            <span>{item.text}</span>
          </span>
        );

        return item.external ? (
          <a
            key={`${groupKey}-${item.id}`}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={ariaHidden ? -1 : 0}
            className="inline-flex items-center whitespace-nowrap"
          >
            {inner}
          </a>
        ) : (
          <Link
            key={`${groupKey}-${item.id}`}
            href={item.href}
            tabIndex={ariaHidden ? -1 : 0}
            className="inline-flex items-center whitespace-nowrap"
          >
            {inner}
          </Link>
        );
      })}
    </div>
  );

  return (
    <div
      role="region"
      aria-label="Anuncios importantes del colegio"
      className="bg-brand-950 text-white border-b border-brand-800/80"
    >
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2 sm:px-6 lg:px-8">
        <div className="ticker-container relative flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_24px,black_calc(100%-24px),transparent)]">
          <div
            className="ticker-track"
            style={{ animationPlayState: paused ? "paused" : undefined }}
          >
            {renderGroup("g1", false)}
            {renderGroup("g2", true)}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setPaused((prev) => !prev)}
          aria-label={paused ? "Reanudar pista de anuncios" : "Pausar pista de anuncios"}
          title={paused ? "Reanudar anuncios" : "Pausar anuncios"}
          className="shrink-0 inline-flex items-center justify-center rounded-md border border-white/15 bg-white/5 p-1.5 text-white/85 hover:bg-white/15 hover:text-white transition-colors"
        >
          {paused ? (
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <Pause className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </button>
      </div>
    </div>
  );
}
