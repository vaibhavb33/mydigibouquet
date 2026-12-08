"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { GalleryStyle } from "@/data/gallery-data";

const CATEGORIES = [
  "All",
  "Photo memories",
  "Romantic",
  "Warmth",
  "Occasion",
  "Repair",
] as const;

export function GalleryFilterGrid({ styles }: { styles: GalleryStyle[] }) {
  const [activeCategory, setActiveCategory] =
    useState<(typeof CATEGORIES)[number]>("All");

  const filtered =
    activeCategory === "All"
      ? styles
      : styles.filter((s) => s.category === activeCategory);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter bouquet gallery by mood"
        className="no-scrollbar -mx-4 flex items-center gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0"
      >
        {CATEGORIES.map((category) => {
          const active = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveCategory(category)}
              className={`shrink-0 rounded-full px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] transition ${
                active
                  ? "bg-[#467444] text-white shadow-xs"
                  : "border border-[#4a3629]/15 bg-[#fffaf2] text-[#3a2a1a] hover:border-[#467444] hover:text-[#467444]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((style) => (
          <article
            key={style.slug}
            className="surface-card flex flex-col justify-between rounded-3xl p-5 transition hover:-translate-y-1"
          >
            <div>
              <Link
                href={`/gallery/${style.slug}`}
                className="flex h-56 items-center justify-center rounded-2xl bg-[#f7f4ec] p-4"
              >
                <Image
                  src={style.image}
                  alt={style.imageAlt}
                  width={240}
                  height={240}
                  className="h-48 w-auto object-contain"
                />
              </Link>
              <div className="mt-4 flex items-center justify-between gap-2">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#6d8164]">
                  {style.eyebrow}
                </span>
                <span className="rounded-full bg-[#edede9] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#3a2a1a]">
                  {style.category}
                </span>
              </div>
              <h2 className="mt-1.5 font-display text-2xl font-semibold text-[#1f1a17]">
                <Link href={`/gallery/${style.slug}`} className="hover:text-[#467444]">
                  {style.name}
                </Link>
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4a3629]/80">
                {style.summary}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#4a3629]/10 pt-4">
              <Link
                href={`/gallery/${style.slug}`}
                className="text-xs font-bold uppercase tracking-[0.16em] text-[#467444] hover:underline"
              >
                View pairing
              </Link>
              <Link
                href={`/create/color/flowers?template=${style.slug}`}
                className="btn-pill btn-pill-compact btn-pill-primary"
              >
                Use Style
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
