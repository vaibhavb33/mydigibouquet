"use client";

import { useEffect, useRef, useState } from "react";
import { Flame, Sparkles } from "lucide-react";
import {
  VIRTUAL_CAKES,
  type CandleStyle,
  type CandleType,
} from "@/data/bouquet-data";
import { ThreeCakeCanvas } from "./ThreeCakeCanvas";

export type WishPhase = "idle" | "wishing" | "lit";

const STAR_POSITIONS = [
  { top: "10%", left: "14%", size: 4, delay: "0s" },
  { top: "18%", left: "82%", size: 5, delay: "0.4s" },
  { top: "24%", left: "28%", size: 3, delay: "0.8s" },
  { top: "14%", left: "58%", size: 4, delay: "0.2s" },
  { top: "36%", left: "12%", size: 3, delay: "1.1s" },
  { top: "32%", left: "88%", size: 4, delay: "0.6s" },
  { top: "50%", left: "8%", size: 3, delay: "0.9s" },
  { top: "48%", left: "90%", size: 5, delay: "0.3s" },
  { top: "20%", left: "44%", size: 3, delay: "1.2s" },
  { top: "42%", left: "76%", size: 3, delay: "0.5s" },
];

export function CakeWishStage({
  cakeId,
  candleType = "classic",
  candleStyle = "plain",
  candleColor = "pink",
  candleCount = 5,
  candleDigits = "",
  size = "lg",
}: {
  cakeId: string;
  candleType?: CandleType;
  candleStyle?: CandleStyle;
  candleColor?: string;
  candleCount?: number;
  candleDigits?: string;
  size?: "md" | "lg";
}) {
  const [phase, setPhase] = useState<WishPhase>("idle");
  const [countdown, setCountdown] = useState(5);
  const timerRef = useRef<number | null>(null);

  const cake =
    VIRTUAL_CAKES.find((c) => c.id === cakeId) ?? VIRTUAL_CAKES[0];

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
      }
    };
  }, []);

  const startWish = () => {
    if (phase === "wishing") return;
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
    }

    setPhase("wishing");
    setCountdown(5);
    let current = 5;

    timerRef.current = window.setInterval(() => {
      current -= 1;
      if (current <= 0) {
        if (timerRef.current !== null) {
          window.clearInterval(timerRef.current);
          timerRef.current = null;
        }
        setPhase("lit");
      } else {
        setCountdown(current);
      }
    }, 1000);
  };

  const blowOut = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setPhase("idle");
  };

  const bgClass =
    phase === "lit"
      ? "bg-gradient-to-b from-[#0f172a] via-[#1b2541] to-[#26324d] text-white"
      : phase === "wishing"
      ? "bg-gradient-to-b from-[#232b42] via-[#343c56] to-[#4a4e69] text-white"
      : "bg-gradient-to-b from-[#f8f5ec] to-[#f1ede2] text-[#1f1a17]";

  return (
    <div
      data-cake-wish-phase={phase}
      data-candles-lit={phase === "lit" ? "true" : "false"}
      className={`relative mx-auto w-full max-w-xl overflow-hidden rounded-[2rem] border border-[#4a3629]/12 px-4 pt-6 pb-8 transition-colors duration-700 ${bgClass}`}
    >
      {/* Twinkling Night Stars when Wishing or Lit */}
      {(phase === "wishing" || phase === "lit") && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {STAR_POSITIONS.map((star, i) => (
            <span
              key={i}
              style={{
                top: star.top,
                left: star.left,
                width: `${star.size}px`,
                height: `${star.size}px`,
                animationDelay: star.delay,
              }}
              className="absolute rounded-full bg-[#fde68a] opacity-85 animate-pulse shadow-[0_0_8px_#fde68a]"
            />
          ))}
        </div>
      )}

      {/* Make a wish / Wish again Magic Star Wand */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 px-1 sm:px-2">
        <p
          className={`text-[11px] font-bold uppercase tracking-[0.18em] ${
            phase === "idle" ? "text-[#6d8164]" : "text-[#fde68a]"
          }`}
        >
          {cake.name} &middot; Drag to rotate
        </p>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={startWish}
            disabled={phase === "wishing"}
            aria-busy={phase === "wishing"}
            aria-label={phase === "lit" ? "Make another wish" : "Make a wish"}
            title={
              phase === "lit"
                ? "Make another wish under the stars"
                : "Make a wish. Your candles will light after five seconds."
            }
            className={`group inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-bold uppercase tracking-[0.14em] transition ${
              phase === "idle"
                ? "border-[#c8a96e]/50 bg-[#fffaf2] text-[#3a2a1a] hover:border-[#c8a96e] shadow-xs"
                : "border-[#fde68a]/40 bg-white/10 text-[#fde68a] hover:bg-white/20"
            } disabled:opacity-60`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/cakes/star-wand.svg"
              alt=""
              className="h-5 w-5 object-contain transition-transform group-hover:rotate-12"
            />
            <span>{phase === "lit" ? "Wish again" : "Make a wish"}</span>
          </button>

          {phase === "lit" && (
            <button
              type="button"
              onClick={blowOut}
              className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-white/10 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-white hover:bg-white/20"
            >
              <Flame className="h-3.5 w-3.5" aria-hidden="true" />
              Blow out
            </button>
          )}
        </div>
      </div>

      {/* 5-Second Wishing Countdown Overlay */}
      {phase === "wishing" && (
        <div
          role="status"
          aria-live="polite"
          className="relative z-20 mx-auto mt-3 flex max-w-xs items-center justify-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-xs font-semibold text-[#fde68a] backdrop-blur-sm"
        >
          <Sparkles className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
          <span>Close your eyes &amp; make a wish... {countdown}</span>
        </div>
      )}

      {/* 3D WebGL Cake */}
      <div className="relative z-10 mt-2">
        <ThreeCakeCanvas
          cakeId={cakeId}
          candleType={candleType}
          candleStyle={candleStyle}
          candleColor={candleColor}
          candleCount={candleCount}
          candleDigits={candleDigits}
          lit={phase === "lit"}
          size={size}
        />
      </div>
    </div>
  );
}
