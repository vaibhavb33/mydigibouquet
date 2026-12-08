"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function HeroInteractiveStage() {
  const [stage, setStage] = useState<"flowers" | "bush">("flowers");

  return (
    <div className="surface-card rounded-[2rem] p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#4a3629]/10 pb-4">
        <div className="flex items-center gap-2" role="tablist" aria-label="Bouquet preview steps">
          <button
            type="button"
            role="tab"
            aria-selected={stage === "flowers"}
            onClick={() => setStage("flowers")}
            className={`rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] transition ${
              stage === "flowers"
                ? "bg-[#467444] text-white shadow-xs"
                : "bg-[#edede9] text-[#3a2a1a] hover:bg-[#e1ded6]"
            }`}
          >
            01 Pick flowers
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={stage === "bush"}
            onClick={() => setStage("bush")}
            className={`rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] transition ${
              stage === "bush"
                ? "bg-[#467444] text-white shadow-xs"
                : "bg-[#edede9] text-[#3a2a1a] hover:bg-[#e1ded6]"
            }`}
          >
            02 Choose bush
          </button>
        </div>

        <Link
          href="/create/color/flowers"
          className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#467444] hover:underline"
        >
          Continue
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      <div className="relative mt-4 flex h-[230px] items-center justify-center overflow-hidden rounded-2xl bg-[#f7f4ec] p-3 sm:h-[340px] sm:p-4">
        {stage === "flowers" ? (
          <Image
            src="/hero/hero-pick-flowers.webp"
            alt="Interactive bouquet builder step 1: picking illustrated flowers"
            width={420}
            height={340}
            priority
            className="h-full w-auto object-contain"
          />
        ) : (
          <Image
            src="/hero/hero-share-bouquet.webp"
            alt="Interactive bouquet builder step 2: completed greenery and bouquet share preview"
            width={420}
            height={340}
            className="h-full w-auto object-contain"
          />
        )}
      </div>

      <div className="mt-4 flex items-center justify-between text-xs text-[#4a3629]/75">
        <span>
          {stage === "flowers"
            ? "Pick 6 to 11 stems from 12 illustrated blooms"
            : "Frame your blooms with greenery, wrap & envelope"}
        </span>
        <Link
          href="/create/color/flowers"
          className="btn-pill btn-pill-compact btn-pill-primary"
        >
          Next
        </Link>
      </div>
    </div>
  );
}
