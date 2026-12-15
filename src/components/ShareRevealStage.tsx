"use client";

import { useState, type CSSProperties } from "react";
import { Moon, Sun } from "lucide-react";

const FLOATING_HEARTS = [
  { left: "5%", dur: "11s", delay: "-1s", size: 18, sway: "18px", color: "#f472b6" },
  { left: "12%", dur: "13s", delay: "-6s", size: 24, sway: "-20px", color: "#e11d48" },
  { left: "19%", dur: "9.5s", delay: "-3s", size: 15, sway: "14px", color: "#fb7185" },
  { left: "27%", dur: "14s", delay: "-8s", size: 21, sway: "-16px", color: "#f43f5e" },
  { left: "34%", dur: "10.5s", delay: "-2s", size: 18, sway: "22px", color: "#f472b6" },
  { left: "43%", dur: "12.5s", delay: "-5s", size: 16, sway: "-14px", color: "#e8a87c" },
  { left: "51%", dur: "11.5s", delay: "-9s", size: 24, sway: "18px", color: "#f472b6" },
  { left: "60%", dur: "10s", delay: "-4s", size: 15, sway: "-22px", color: "#fb7185" },
  { left: "68%", dur: "13.5s", delay: "-7s", size: 22, sway: "15px", color: "#e11d48" },
  { left: "77%", dur: "9.8s", delay: "-1.5s", size: 18, sway: "-18px", color: "#f472b6" },
  { left: "85%", dur: "12s", delay: "-6.5s", size: 22, sway: "14px", color: "#fb7185" },
  { left: "92%", dur: "11s", delay: "-3.5s", size: 16, sway: "-15px", color: "#f43f5e" },
  { left: "16%", dur: "15s", delay: "-10s", size: 20, sway: "20px", color: "#fb7185" },
  { left: "47%", dur: "14.5s", delay: "-11s", size: 18, sway: "-16px", color: "#f472b6" },
  { left: "73%", dur: "16s", delay: "-12s", size: 19, sway: "19px", color: "#e8a87c" },
  { left: "89%", dur: "13s", delay: "-4.5s", size: 17, sway: "-14px", color: "#f472b6" },
];

const TWINKLE_SPARKS = [
  { top: "8%", left: "16%", delay: "0s", size: 5 },
  { top: "14%", left: "78%", delay: "0.7s", size: 6 },
  { top: "22%", left: "38%", delay: "1.3s", size: 4 },
  { top: "28%", left: "88%", delay: "0.4s", size: 5 },
  { top: "34%", left: "10%", delay: "1.1s", size: 4 },
  { top: "48%", left: "92%", delay: "0.8s", size: 5 },
  { top: "64%", left: "7%", delay: "0.3s", size: 6 },
  { top: "74%", left: "84%", delay: "1.5s", size: 5 },
];

const BURST_HEARTS = [
  { x: "-105px", rot: "-18deg", delay: "0ms", size: 22, color: "#e11d48" },
  { x: "-60px", rot: "-10deg", delay: "100ms", size: 26, color: "#f472b6" },
  { x: "-16px", rot: "8deg", delay: "50ms", size: 20, color: "#fb7185" },
  { x: "24px", rot: "-6deg", delay: "140ms", size: 24, color: "#e8a87c" },
  { x: "66px", rot: "14deg", delay: "80ms", size: 25, color: "#fb7185" },
  { x: "106px", rot: "20deg", delay: "180ms", size: 20, color: "#f472b6" },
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
  children: (props: { isNight: boolean; isDimmed: boolean }) => React.ReactNode;
}) {
  const [nightMode, setNightMode] = useState(false);
  const isSoftDim = !nightMode && !opened;

  return (
    <div
      data-reveal-lighting={nightMode ? "night" : opened ? "warm" : "soft-dim"}
      className={`relative min-h-[calc(100vh-4rem)] overflow-hidden transition-all duration-1000 ${
        nightMode
          ? "bg-gradient-to-b from-[#1e1d2e] via-[#2b243b] to-[#34263b] text-[#fff8ef]"
          : opened
          ? "bg-gradient-to-b from-[#fdf3f0] via-[#faf0ed] to-[#f1ece7] text-[#1f1a17]"
          : "bg-gradient-to-b from-[#e4dce0] via-[#ece4e4] to-[#e5dfd8] text-[#1f1a17]"
      }`}
    >
      {/* Gentle Dim Haze Veil before opening (brightens smoothly when opened!) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-1000 ${
          isSoftDim ? "bg-[#3c2d35]/8 opacity-100" : "opacity-0"
        }`}
      />

      {/* Central Warm Spotlight / Halo */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-24 left-1/2 h-[440px] w-[440px] -translate-x-1/2 rounded-full blur-3xl transition-all duration-1000 sm:h-[600px] sm:w-[600px] ${
          nightMode
            ? "bg-[#fda10d]/18 opacity-90"
            : opened
            ? "bg-[#fff6ec]/95 opacity-100"
            : "bg-[#fff9f2]/85 opacity-95"
        }`}
      />

      {/* Dreamy Drifting Cloud Layers */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className={`animate-cloud-slow absolute -top-12 -left-16 h-52 w-96 rounded-full blur-3xl transition-colors duration-1000 sm:h-72 sm:w-[38rem] ${
            nightMode ? "bg-[#9d8ec7]/22" : "bg-white/85"
          }`}
        />
        <div
          className={`animate-cloud-reverse absolute top-6 -right-16 h-52 w-96 rounded-full blur-3xl transition-colors duration-1000 sm:h-72 sm:w-[34rem] ${
            nightMode ? "bg-[#e8a4b8]/18" : "bg-[#fff2f5]/90"
          }`}
        />
        <div
          className={`animate-cloud-slow absolute top-1/3 left-1/4 h-44 w-80 rounded-full blur-3xl transition-colors duration-1000 sm:h-60 sm:w-[30rem] ${
            nightMode ? "bg-[#c084fc]/14" : "bg-white/75"
          }`}
        />
        <div
          className={`animate-cloud-reverse absolute bottom-6 -left-12 h-48 w-96 rounded-full blur-3xl transition-colors duration-1000 sm:h-64 sm:w-[36rem] ${
            nightMode ? "bg-[#c084fc]/15" : "bg-white/85"
          }`}
        />
        <div
          className={`animate-cloud-slow absolute -bottom-12 -right-10 h-48 w-96 rounded-full blur-3xl transition-colors duration-1000 sm:h-64 sm:w-[34rem] ${
            nightMode ? "bg-[#fb7185]/16" : "bg-[#ffe9f0]/85"
          }`}
        />
      </div>

      {/* Subtle Warm Twinkling Sparks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {TWINKLE_SPARKS.map((spark, idx) => (
          <span
            key={idx}
            style={{
              top: spark.top,
              left: spark.left,
              width: `${spark.size}px`,
              height: `${spark.size}px`,
              animationDelay: spark.delay,
            }}
            className={`absolute animate-pulse rounded-full transition-colors duration-1000 ${
              nightMode
                ? "bg-[#fde68a] shadow-[0_0_12px_#fde68a]"
                : "bg-[#f9a8d4]/75 shadow-[0_0_10px_#fda4af]"
            }`}
          />
        ))}
      </div>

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
            className="animate-heart-float absolute opacity-75"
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

      {/* Optional Soft/Night Mood Toggle */}
      <div className="relative z-20 mx-auto flex max-w-3xl justify-end px-4 pt-4 sm:px-6">
        <button
          type="button"
          onClick={() => setNightMode((prev) => !prev)}
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] backdrop-blur-md transition ${
            nightMode
              ? "border-white/20 bg-white/10 text-[#fde68a] hover:bg-white/20"
              : "border-[#4a3629]/15 bg-white/75 text-[#3a2a1a] hover:bg-white"
          }`}
        >
          {nightMode ? (
            <>
              <Sun className="h-3.5 w-3.5" aria-hidden="true" />
              Soft Day
            </>
          ) : (
            <>
              <Moon className="h-3.5 w-3.5" aria-hidden="true" />
              Dim Night
            </>
          )}
        </button>
      </div>

      {/* Foreground Content */}
      <div className="relative z-10">
        {children({ isNight: nightMode, isDimmed: nightMode })}
      </div>
    </div>
  );
}
