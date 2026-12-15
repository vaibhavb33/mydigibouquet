"use client";

import { useState, type CSSProperties } from "react";
import { Moon, Sun } from "lucide-react";

const FLOATING_HEARTS = [
  { left: "6%", dur: "11s", delay: "-1s", size: 16, sway: "18px", color: "#f472b6" },
  { left: "13%", dur: "13s", delay: "-6s", size: 22, sway: "-20px", color: "#fb7185" },
  { left: "21%", dur: "9.5s", delay: "-3s", size: 14, sway: "14px", color: "#fda4af" },
  { left: "29%", dur: "14s", delay: "-8s", size: 20, sway: "-16px", color: "#f9a8d4" },
  { left: "37%", dur: "10.5s", delay: "-2s", size: 18, sway: "22px", color: "#fb7185" },
  { left: "46%", dur: "12.5s", delay: "-5s", size: 15, sway: "-14px", color: "#fde68a" },
  { left: "54%", dur: "11.5s", delay: "-9s", size: 24, sway: "18px", color: "#f472b6" },
  { left: "63%", dur: "10s", delay: "-4s", size: 14, sway: "-22px", color: "#fda4af" },
  { left: "71%", dur: "13.5s", delay: "-7s", size: 21, sway: "15px", color: "#fb7185" },
  { left: "79%", dur: "9.8s", delay: "-1.5s", size: 17, sway: "-18px", color: "#f9a8d4" },
  { left: "87%", dur: "12s", delay: "-6.5s", size: 22, sway: "14px", color: "#f472b6" },
  { left: "93%", dur: "11s", delay: "-3.5s", size: 15, sway: "-15px", color: "#fda4af" },
  { left: "18%", dur: "15s", delay: "-10s", size: 19, sway: "20px", color: "#fda4af" },
  { left: "50%", dur: "14.5s", delay: "-11s", size: 17, sway: "-16px", color: "#f9a8d4" },
  { left: "75%", dur: "16s", delay: "-12s", size: 18, sway: "19px", color: "#fde68a" },
];

const TWILIGHT_SPARKS = [
  { top: "8%", left: "16%", delay: "0s", size: 4 },
  { top: "14%", left: "78%", delay: "0.7s", size: 5 },
  { top: "22%", left: "38%", delay: "1.3s", size: 3 },
  { top: "28%", left: "88%", delay: "0.4s", size: 4 },
  { top: "34%", left: "10%", delay: "1.1s", size: 3 },
  { top: "48%", left: "92%", delay: "0.8s", size: 4 },
  { top: "64%", left: "7%", delay: "0.3s", size: 5 },
  { top: "74%", left: "84%", delay: "1.5s", size: 4 },
];

const BURST_HEARTS = [
  { x: "-95px", rot: "-18deg", delay: "0ms", size: 20, color: "#fb7185" },
  { x: "-55px", rot: "-10deg", delay: "120ms", size: 24, color: "#f472b6" },
  { x: "-15px", rot: "8deg", delay: "60ms", size: 18, color: "#fda4af" },
  { x: "22px", rot: "-6deg", delay: "160ms", size: 22, color: "#fde68a" },
  { x: "62px", rot: "14deg", delay: "90ms", size: 24, color: "#fb7185" },
  { x: "98px", rot: "20deg", delay: "200ms", size: 18, color: "#f9a8d4" },
];

function HeartGlyph({ size, color }: { size: number; color: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={color}
      aria-hidden="true"
    >
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}

export function ShareRevealStage({
  opened = false,
  children,
}: {
  opened?: boolean;
  children: (props: { isDimmed: boolean }) => React.ReactNode;
}) {
  const [manualLight, setManualLight] = useState<"auto" | "dim" | "warm">("auto");
  const isDimmed =
    manualLight === "dim" ? true : manualLight === "warm" ? false : !opened;

  return (
    <div
      data-reveal-lighting={isDimmed ? "dim" : "warm"}
      className={`relative min-h-[calc(100vh-4rem)] overflow-hidden transition-all duration-1000 ${
        isDimmed
          ? "bg-gradient-to-b from-[#17192b] via-[#241f38] to-[#2e2338] text-[#fff8ef]"
          : "bg-gradient-to-b from-[#fbf1ee] via-[#f6ebe7] to-[#edede9] text-[#1f1a17]"
      }`}
    >
      {/* Central Warm Candlelight / Moonlight Glow Halo */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-28 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full blur-3xl transition-all duration-1000 sm:h-[560px] sm:w-[560px] ${
          isDimmed
            ? "bg-[#fda10d]/18 opacity-90"
            : "bg-[#f9a8d4]/25 opacity-80"
        }`}
      />

      {/* Dreamy Drifting Cloud Layers */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Top-left cloud bank */}
        <div
          className={`animate-cloud-slow absolute -top-10 -left-16 h-48 w-96 rounded-full blur-3xl transition-colors duration-1000 sm:h-64 sm:w-[34rem] ${
            isDimmed ? "bg-[#9d8ec7]/22" : "bg-white/75"
          }`}
        />
        {/* Top-right cloud bank */}
        <div
          className={`animate-cloud-reverse absolute top-8 -right-20 h-52 w-80 rounded-full blur-3xl transition-colors duration-1000 sm:h-64 sm:w-[30rem] ${
            isDimmed ? "bg-[#e8a4b8]/18" : "bg-[#ffe8ef]/80"
          }`}
        />
        {/* Lower horizon misty clouds */}
        <div
          className={`animate-cloud-reverse absolute bottom-8 -left-12 h-44 w-96 rounded-full blur-3xl transition-colors duration-1000 sm:w-[36rem] ${
            isDimmed ? "bg-[#c084fc]/15" : "bg-white/70"
          }`}
        />
        <div
          className={`animate-cloud-slow absolute -bottom-10 -right-12 h-48 w-96 rounded-full blur-3xl transition-colors duration-1000 sm:w-[34rem] ${
            isDimmed ? "bg-[#fb7185]/16" : "bg-[#fde8ee]/80"
          }`}
        />
      </div>

      {/* Twinkling Dim-Light Bokeh Sparks */}
      {isDimmed && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          {TWILIGHT_SPARKS.map((spark, idx) => (
            <span
              key={idx}
              style={{
                top: spark.top,
                left: spark.left,
                width: `${spark.size}px`,
                height: `${spark.size}px`,
                animationDelay: spark.delay,
              }}
              className="absolute animate-pulse rounded-full bg-[#fde68a] shadow-[0_0_12px_#fde68a]"
            />
          ))}
        </div>
      )}

      {/* Full-Screen Gently Rising SVG Hearts */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {FLOATING_HEARTS.map((heart, idx) => (
          <div
            key={idx}
            style={
              {
                left: heart.left,
                bottom: "-36px",
                "--float-dur": heart.dur,
                "--sway-x": heart.sway,
                animationDelay: heart.delay,
              } as CSSProperties
            }
            className="animate-heart-float absolute opacity-80"
          >
            <HeartGlyph size={heart.size} color={heart.color} />
          </div>
        ))}
      </div>

      {/* Extra Celebratory Heart Burst when Envelope Opens */}
      {opened && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[55%] left-1/2 z-20 -translate-x-1/2"
        >
          {BURST_HEARTS.map((b, i) => (
            <div
              key={i}
              style={
                {
                  "--burst-x": b.x,
                  "--burst-rot": b.rot,
                  animationDelay: b.delay,
                } as CSSProperties
              }
              className="animate-heart-burst absolute"
            >
              <HeartGlyph size={b.size} color={b.color} />
            </div>
          ))}
        </div>
      )}

      {/* Ambient Light Toggle Pill */}
      <div className="relative z-20 mx-auto flex max-w-3xl justify-end px-4 pt-4 sm:px-6">
        <button
          type="button"
          onClick={() => setManualLight(isDimmed ? "warm" : "dim")}
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] backdrop-blur-md transition ${
            isDimmed
              ? "border-white/20 bg-white/10 text-[#fde68a] hover:bg-white/20"
              : "border-[#4a3629]/15 bg-white/80 text-[#3a2a1a] hover:bg-white"
          }`}
        >
          {isDimmed ? (
            <>
              <Sun className="h-3.5 w-3.5" aria-hidden="true" />
              Warm Glow
            </>
          ) : (
            <>
              <Moon className="h-3.5 w-3.5" aria-hidden="true" />
              Dim Lights
            </>
          )}
        </button>
      </div>

      {/* Foreground Content */}
      <div className="relative z-10">{children({ isDimmed })}</div>
    </div>
  );
}
