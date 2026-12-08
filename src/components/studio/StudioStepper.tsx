import Link from "next/link";
import { Check } from "lucide-react";
import type { StudioMode } from "@/data/bouquet-data";

export type StudioStepKey = "flowers" | "greenery" | "bouquet" | "card" | "share";

const STEPS: { key: StudioStepKey; label: string; number: number }[] = [
  { key: "flowers", label: "Pick Flowers", number: 1 },
  { key: "greenery", label: "Choose Greenery", number: 2 },
  { key: "bouquet", label: "Bouquet", number: 3 },
  { key: "card", label: "Card", number: 4 },
  { key: "share", label: "Share", number: 5 },
];

export function StudioStepper({
  mode,
  currentStep,
  canJumpToStep,
}: {
  mode: StudioMode;
  currentStep: StudioStepKey;
  canJumpToStep: (step: StudioStepKey) => boolean;
}) {
  const activeIdx = STEPS.findIndex((s) => s.key === currentStep);

  return (
    <nav aria-label="Bouquet Creation Steps" className="mx-auto max-w-2xl px-2 py-6">
      <ol className="flex items-center justify-between gap-1 sm:gap-2">
        {STEPS.map((step, idx) => {
          const isCompleted = idx < activeIdx;
          const isActive = idx === activeIdx;
          const enabled = canJumpToStep(step.key);
          const href = `/create/${mode}/${step.key}`;

          const circleClass = isActive
            ? "bg-[#467444] text-white ring-4 ring-[#467444]/15"
            : isCompleted
            ? "bg-[#5f855d] text-white"
            : "bg-[#c2d5bf] text-[#567653]";

          const labelClass = isActive
            ? "text-[#3d673c] font-bold"
            : isCompleted
            ? "text-[#567653] font-semibold"
            : "text-[#9fb39d] font-medium";

          const content = (
            <div className="flex flex-col items-center gap-1.5 text-center">
              <span
                className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition ${circleClass}`}
              >
                {isCompleted ? <Check className="h-4 w-4" aria-hidden="true" /> : step.number}
              </span>
              <span className={`text-[10px] uppercase tracking-[0.14em] sm:text-[11px] ${labelClass}`}>
                {step.label}
              </span>
            </div>
          );

          return (
            <li key={step.key} className="flex flex-1 items-center">
              <div className="flex-1 flex justify-center">
                {enabled ? (
                  <Link href={href} className="focus:outline-none">
                    {content}
                  </Link>
                ) : (
                  <div className="cursor-not-allowed opacity-90">{content}</div>
                )}
              </div>
              {idx < STEPS.length - 1 && (
                <div
                  aria-hidden="true"
                  className={`-mt-5 h-[2px] flex-1 transition-colors ${
                    idx < activeIdx ? "bg-[#5f855d]" : "bg-[#97b894]/60"
                  }`}
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
