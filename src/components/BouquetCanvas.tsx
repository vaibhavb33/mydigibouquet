"use client";

import Image from "next/image";
import {
  ARRANGEMENT_PRESETS,
  getFlowerById,
  getGreeneryById,
  getWrapById,
  type StudioMode,
} from "@/data/bouquet-data";

export interface BouquetCanvasProps {
  mode: StudioMode;
  bloomIds: string[];
  greeneryId: string;
  wrapId?: string;
  arrangementIndex?: number;
  arrangementSeed?: number;
  showWrap?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

function seededOrder<T>(items: T[], seed: number): T[] {
  const arr = [...items];
  let s = seed + 1;
  for (let i = arr.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = s % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function BouquetCanvas({
  mode,
  bloomIds,
  greeneryId,
  wrapId = "blush",
  arrangementIndex = 0,
  arrangementSeed = 0,
  showWrap = true,
  size = "lg",
  className = "",
}: BouquetCanvasProps) {
  const greenery = getGreeneryById(greeneryId);
  const wrap = getWrapById(wrapId);
  const preset =
    ARRANGEMENT_PRESETS[arrangementIndex % ARRANGEMENT_PRESETS.length];

  const greenerySrc =
    mode === "gold" ? greenery.goldImage : greenery.colorImage;

  const orderedBlooms =
    arrangementSeed > 0 ? seededOrder(bloomIds, arrangementSeed) : bloomIds;

  const sizeClass =
    size === "sm"
      ? "h-[230px] w-[210px]"
      : size === "md"
      ? "h-[280px] w-[260px] sm:h-[320px] sm:w-[300px]"
      : "h-[310px] w-[280px] sm:h-[420px] sm:w-[380px]";

  const flowerSizeClass =
    size === "sm"
      ? "h-[68px] w-[68px]"
      : size === "md"
      ? "h-[82px] w-[82px] sm:h-[96px] sm:w-[96px]"
      : "h-[84px] w-[84px] sm:h-[114px] sm:w-[114px]";

  return (
    <div
      className={`relative mx-auto flex items-center justify-center select-none ${sizeClass} ${className}`}
      aria-label={`Custom ${mode} digital bouquet with ${bloomIds.length} blooms and ${greenery.name} greenery`}
    >
      {/* Paper Wrap Layer */}
      {showWrap && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 top-6 z-0 flex items-center justify-center">
          <Image
            src={wrap.image}
            alt={`${wrap.name} bouquet paper wrap`}
            width={360}
            height={420}
            className="h-[88%] w-[88%] object-contain opacity-95 drop-shadow-md"
          />
        </div>
      )}

      {/* Greenery Bush & Ribbon Bow */}
      <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
        <Image
          src={greenerySrc}
          alt={greenery.alt}
          width={380}
          height={420}
          className="h-[92%] w-[92%] object-contain drop-shadow-sm"
          priority
        />
      </div>

      {/* Layered Blooms */}
      <div className="pointer-events-none absolute inset-0 z-20">
        {orderedBlooms.slice(0, 11).map((bloomId, index) => {
          const flower = getFlowerById(bloomId);
          if (!flower) return null;
          const slot = preset[index % preset.length];
          const src = mode === "gold" ? flower.goldImage : flower.colorImage;
          const jitterX =
            arrangementSeed > 0
              ? (((arrangementSeed * (index + 3)) % 7) - 3) * 1.1
              : 0;
          const jitterRotate =
            arrangementSeed > 0
              ? (((arrangementSeed * (index + 5)) % 11) - 5) * 1.2
              : 0;

          return (
            <div
              key={`${bloomId}-${index}`}
              style={{
                left: `calc(50% + ${slot.x + jitterX}%)`,
                top: `${slot.y}%`,
                zIndex: slot.zIndex,
                transform: `translate(-50%, -50%) rotate(${
                  slot.rotate + jitterRotate
                }deg) scale(${slot.scale})`,
              }}
              className={`absolute transition-all duration-300 ease-out ${flowerSizeClass}`}
            >
              <Image
                src={src}
                alt={flower.alt}
                width={140}
                height={140}
                className="h-full w-full object-contain drop-shadow-[0_6px_10px_rgba(31,26,23,0.16)]"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
