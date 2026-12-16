"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import QRCode from "qrcode";
import {
  Copy,
  Download,
  ImagePlus,
  Lock,
  Mic,
  Minus,
  Plus,
  QrCode,
  RotateCcw,
  Share2,
  Square,
  Trash2,
  X,
} from "lucide-react";
import {
  CANDLE_COLORS,
  CANDLE_STYLES,
  ENVELOPE_OPTIONS,
  MUSIC_TRACKS,
  VIRTUAL_CAKES,
} from "@/data/bouquet-data";
import {
  clearCakeDraft,
  loadCakeDraft,
  saveCakeDraft,
  type CakeDraft,
} from "@/lib/cake-draft";
import { startAudioRecorder } from "@/lib/audio-recorder";
import { CakeStepper, type CakeStepKey } from "@/components/cake/CakeStepper";
import { ThreeCakeCanvas } from "@/components/cake/ThreeCakeCanvas";
import { CakeWishStage } from "@/components/cake/CakeWishStage";
import { EnvelopeCardViewer } from "@/components/EnvelopeCardViewer";
import { MusicPlayer } from "@/components/MusicPlayer";

function resizeImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Read error"));
    reader.onload = () => {
      const img = new window.Image();
      img.onload = () => {
        const maxDim = 720;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        if (!ctx) return reject(new Error("Canvas unavailable"));
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.8));
      };
      img.onerror = () => reject(new Error("Invalid image"));
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

const emptySubscribe = () => () => {};

export function VirtualCakeStudio({ step }: { step: CakeStepKey }) {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const searchParams = useSearchParams();
  const cakeParam = searchParams.get("cake");

  const ssrHeadings: Record<CakeStepKey, { h1: string; sub: string }> = {
    cake: {
      h1: "Choose Your Virtual Birthday Cake",
      sub: "Pick from five interactive 3D birthday cake flavors—Strawberry Cream, Midnight Cocoa, Matcha, Honey Gold, and Romance Rose.",
    },
    candles: {
      h1: "Customize Your Cake Candles",
      sub: "Style classic striped, polka-dot, two-tone, or 0–99 number candles in eight vibrant colors.",
    },
    preview: {
      h1: "Preview Your 3D Birthday Cake and Make a Wish",
      sub: "Drag to rotate your 3D cake and tap the star wand to make a wish under the stars.",
    },
    card: {
      h1: "Finish the card",
      sub: "Choose an envelope style, write your birthday note, and add photos, background music, or a voice note.",
    },
    share: {
      h1: "Your Virtual Cake is ready to share",
      sub: "Generate a free shareable link, downloadable QR code, or PNG keepsake for your 3D virtual birthday cake.",
    },
  };

  if (!isClient) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-14 text-center">
        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#6d8164]">
          3D Virtual Cake Studio
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-[#1f1a17] sm:text-4xl">
          {ssrHeadings[step].h1}
        </h1>
        <p className="mx-auto mt-2 max-w-xl text-sm text-[#4a3629]/80">
          {ssrHeadings[step].sub}
        </p>
      </div>
    );
  }

  return (
    <VirtualCakeStudioInner
      key={cakeParam ?? "default"}
      step={step}
      cakeParam={cakeParam}
    />
  );
}

function VirtualCakeStudioInner({
  step,
  cakeParam,
}: {
  step: CakeStepKey;
  cakeParam: string | null;
}) {
  const router = useRouter();
  const [draft, setDraft] = useState<CakeDraft>(() => loadCakeDraft(cakeParam));

  // Share step state
  const [optionalPin, setOptionalPin] = useState("");
  const [creating, setCreating] = useState(false);
  const [shareUrl, setShareUrl] = useState("");
  const [networkShareUrl, setNetworkShareUrl] = useState("");
  const [sharePath, setSharePath] = useState("");
  const [shareError, setShareError] = useState("");
  const [qrDataUrl, setQrDataUrl] = useState("");
  const [qrOpen, setQrOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copiedLan, setCopiedLan] = useState(false);

  // Voice recording state
  const [recording, setRecording] = useState(false);
  const [voiceError, setVoiceError] = useState("");
  const recorderStopRef = useRef<(() => void) | null>(null);
  const shareBoxRef = useRef<HTMLDivElement | null>(null);

  const updateDraft = (updater: (prev: CakeDraft) => CakeDraft) => {
    setDraft((prev) => {
      const next = updater(prev);
      saveCakeDraft(next);
      return next;
    });
  };

  const activeCakeId = draft.cakeId || "strawberry-cream";
  const activeCake =
    VIRTUAL_CAKES.find((c) => c.id === activeCakeId) ?? VIRTUAL_CAKES[0];

  const canJumpToStep = (target: CakeStepKey): boolean => {
    if (target === "cake") return true;
    if (!draft.cakeId) return false;
    if (
      (target === "preview" || target === "card" || target === "share") &&
      draft.candleType === "number" &&
      draft.candleDigits.length === 0
    ) {
      return false;
    }
    return true;
  };

  const handleDigitTap = (digit: string) => {
    updateDraft((prev) => {
      if (prev.candleDigits.length >= 2) return prev;
      if (prev.candleDigits === "0") return prev;
      return { ...prev, candleDigits: prev.candleDigits + digit };
    });
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (!files.length) return;
    const remaining = 5 - draft.photos.length;
    const picked = files.slice(0, remaining);
    const encoded: string[] = [];
    for (const file of picked) {
      try {
        encoded.push(await resizeImageFile(file));
      } catch {
        // Ignore invalid files
      }
    }
    if (encoded.length > 0) {
      updateDraft((prev) => ({
        ...prev,
        photos: [...prev.photos, ...encoded].slice(0, 5),
      }));
    }
    e.target.value = "";
  };

  const toggleVoiceRecord = async () => {
    setVoiceError("");
    if (recording && recorderStopRef.current) {
      recorderStopRef.current();
      recorderStopRef.current = null;
      setRecording(false);
      return;
    }
    const session = await startAudioRecorder({
      onRecorded: (dataUrl) => {
        updateDraft((prev) => ({
          ...prev,
          voiceNoteDataUrl: dataUrl,
        }));
      },
      onError: (msg) => {
        setVoiceError(msg);
        setRecording(false);
        recorderStopRef.current = null;
      },
    });
    if (session) {
      recorderStopRef.current = session.stop;
      setRecording(true);
    }
  };

  const handleCreateCakeLink = async () => {
    setShareError("");
    setCreating(true);
    try {
      const res = await fetch("/api/creations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "cake",
          cakeId: activeCakeId,
          candleType: draft.candleType,
          candleStyle: draft.candleStyle,
          candleColor: draft.candleColor,
          candleCount: draft.candleCount,
          candleDigits:
            draft.candleType === "number" ? draft.candleDigits : undefined,
          envelopeId: draft.envelopeId,
          musicId: draft.musicId,
          recipient: draft.recipient.trim(),
          message: draft.message.trim(),
          sender: draft.sender.trim(),
          youtubeUrl: draft.youtubeUrl || undefined,
          photos: draft.photos,
          voiceNoteDataUrl: draft.voiceNoteDataUrl || undefined,
          pin: optionalPin.trim() || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setShareError(data.error || "Could not create cake share link.");
      } else {
        const resolvedUrl =
          typeof window !== "undefined" && data.sharePath
            ? `${window.location.origin}${data.sharePath}`
            : data.url;
        setShareUrl(resolvedUrl);
        setSharePath(data.sharePath || `/share/${data.slug}`);
        setNetworkShareUrl(
          typeof data.networkUrl === "string" ? data.networkUrl : ""
        );
        try {
          const qrTarget =
            typeof data.networkUrl === "string" && data.networkUrl
              ? data.networkUrl
              : resolvedUrl;
          const qr = await QRCode.toDataURL(qrTarget, {
            width: 360,
            margin: 2,
            color: { dark: "#1f1a17", light: "#fffaf2" },
          });
          setQrDataUrl(qr);
        } catch {
          // Link still succeeded
        }
        window.setTimeout(() => {
          shareBoxRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "nearest",
          });
        }, 80);
      }
    } catch {
      setShareError("Network error while creating cake link.");
    } finally {
      setCreating(false);
    }
  };

  const handleExportCakePng = () => {
    const webglCanvas = document.querySelector("canvas");
    if (webglCanvas) {
      const out = document.createElement("canvas");
      out.width = 900;
      out.height = 980;
      const ctx = out.getContext("2d");
      if (ctx) {
        ctx.fillStyle = "#edede9";
        ctx.fillRect(0, 0, out.width, out.height);
        ctx.drawImage(webglCanvas, 90, 40, 720, 720);
        ctx.fillStyle = "#3a2a1a";
        ctx.font = "italic 34px Georgia, serif";
        ctx.textAlign = "center";
        ctx.fillText(
          `For ${draft.recipient || "Someone Special"} — from ${
            draft.sender || "MyDigibouquet"
          }`,
          450,
          870
        );
        const a = document.createElement("a");
        a.href = out.toDataURL("image/png");
        a.download = `mydigibouquet-cake-${activeCakeId}.png`;
        a.click();
      }
    }
  };

  const lineCount = (draft.message || "").split("\n").length;

  return (
    <div className="mx-auto max-w-6xl px-3 pb-10 sm:px-6 sm:pb-16">
      <CakeStepper currentStep={step} canJumpToStep={canJumpToStep} />

      {/* STEP 1: CHOOSE CAKE */}
      {step === "cake" && (
        <section className="surface-card rounded-3xl p-4 sm:p-8">
          <div className="text-center">
            <h1 className="sr-only">Choose Your Virtual Birthday Cake</h1>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#6d8164]">
              Step 1 of 5 &middot; Pick a 3D Cake
            </p>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:mt-6 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
            {VIRTUAL_CAKES.map((cake, index) => {
              const selected = draft.cakeId === cake.id;
              const isLastMobileOdd = index === VIRTUAL_CAKES.length - 1;
              return (
                <button
                  key={cake.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() =>
                    updateDraft((prev) => ({ ...prev, cakeId: cake.id }))
                  }
                  className={`flex min-w-0 flex-col items-center justify-between overflow-hidden rounded-2xl p-3 text-center transition sm:p-4 ${
                    isLastMobileOdd
                      ? "col-span-2 mx-auto w-[calc(50%-0.375rem)] sm:col-span-1 sm:w-full"
                      : ""
                  } ${
                    selected
                      ? "bg-[#e8eddf] ring-1 ring-[#5f6f5955] shadow-xs"
                      : "border border-[#4a3629]/10 bg-[#fffcf6] hover:border-[#467444]/40"
                  }`}
                >
                  <div className="flex w-full items-center justify-center">
                    <ThreeCakeCanvas
                      cakeId={cake.id}
                      interactive={false}
                      size="card"
                    />
                  </div>
                  <div className="mt-2 flex min-h-[44px] flex-col items-center justify-start">
                    <span className="font-display text-lg leading-tight font-semibold text-[#1f1a17] sm:text-xl">
                      {cake.name}
                    </span>
                    <span
                      className={`mt-1 text-[10px] font-bold uppercase tracking-[0.18em] ${
                        selected ? "text-[#467444]" : "opacity-0"
                      }`}
                      aria-hidden={!selected}
                    >
                      Selected
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="sticky bottom-0 z-20 -mx-4 mt-6 flex items-center justify-between gap-3 rounded-b-3xl border-t border-[#4a3629]/12 bg-[#fffaf2]/95 px-4 py-3 backdrop-blur-md sm:static sm:mx-0 sm:mt-8 sm:rounded-none sm:bg-transparent sm:p-0 sm:pt-6 sm:backdrop-blur-none">
            <button
              type="button"
              disabled
              className="btn-pill btn-pill-roomy btn-pill-outline"
            >
              Back
            </button>
            <button
              type="button"
              disabled={!draft.cakeId}
              onClick={() => router.push("/virtual-cake/create/candles")}
              className="btn-pill btn-pill-roomy btn-pill-primary flex-1 sm:flex-initial"
            >
              Next
            </button>
          </div>
        </section>
      )}

      {/* STEP 2: CANDLES */}
      {step === "candles" && (
        <section className="surface-card rounded-3xl p-4 sm:p-8">
          <h1 className="sr-only">Customize Your Cake Candles</h1>

          <div className="grid items-center gap-6 lg:grid-cols-12">
            {/* Live 3D Cake Preview */}
            <div className="flex min-w-0 flex-col items-center overflow-hidden rounded-3xl bg-[#f7f4ec] p-4 sm:p-6 lg:col-span-6">
              <ThreeCakeCanvas
                cakeId={activeCakeId}
                candleType={draft.candleType}
                candleStyle={draft.candleStyle}
                candleColor={draft.candleColor}
                candleCount={draft.candleCount}
                candleDigits={draft.candleDigits}
                size="md"
              />
              <p className="mt-2 text-xs text-[#4a3629]/70">
                {activeCake.name} &middot; Drag cake to rotate
              </p>
            </div>

            {/* Candle Controls */}
            <div className="space-y-6 lg:col-span-6">
              {/* Candle Type */}
              <div>
                <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#6d8164]">
                  Candle Type
                </h2>
                <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    aria-pressed={draft.candleType === "classic"}
                    onClick={() =>
                      updateDraft((prev) => ({ ...prev, candleType: "classic" }))
                    }
                    className={`min-h-[44px] rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] transition ${
                      draft.candleType === "classic"
                        ? "border-[#467444] bg-[#467444] text-white"
                        : "border-[#4a3629]/15 bg-[#fffcf6] text-[#3a2a1a]"
                    }`}
                  >
                    Classic Candles
                  </button>
                  <button
                    type="button"
                    aria-pressed={draft.candleType === "number"}
                    onClick={() =>
                      updateDraft((prev) => ({ ...prev, candleType: "number" }))
                    }
                    className={`min-h-[44px] rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] transition ${
                      draft.candleType === "number"
                        ? "border-[#467444] bg-[#467444] text-white"
                        : "border-[#4a3629]/15 bg-[#fffcf6] text-[#3a2a1a]"
                    }`}
                  >
                    Number Candles
                  </button>
                </div>
              </div>

              {/* Classic Options */}
              {draft.candleType === "classic" && (
                <>
                  <div>
                    <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#6d8164]">
                      Candle Style
                    </h2>
                    <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {CANDLE_STYLES.map((st) => {
                        const active = draft.candleStyle === st.id;
                        return (
                          <button
                            key={st.id}
                            type="button"
                            aria-pressed={active}
                            onClick={() =>
                              updateDraft((prev) => ({
                                ...prev,
                                candleStyle: st.id,
                              }))
                            }
                            className={`min-h-[40px] rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                              active
                                ? "border-[#467444] bg-[#e8eddf] text-[#3d673c]"
                                : "border-[#4a3629]/15 bg-[#fffcf6] text-[#3a2a1a]"
                            }`}
                          >
                            {st.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#6d8164]">
                      Quantity
                    </h2>
                    <div className="mt-2.5 flex items-center gap-4">
                      <button
                        type="button"
                        aria-label="Fewer candles"
                        disabled={draft.candleCount <= 1}
                        onClick={() =>
                          updateDraft((prev) => ({
                            ...prev,
                            candleCount: Math.max(1, prev.candleCount - 1),
                          }))
                        }
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-[#4a3629]/20 bg-[#fffcf6] text-[#3a2a1a] disabled:opacity-40"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span
                        aria-label="Number of candles"
                        className="min-w-[2.5rem] text-center font-display text-3xl font-semibold text-[#1f1a17]"
                      >
                        {draft.candleCount}
                      </span>
                      <button
                        type="button"
                        aria-label="More candles"
                        disabled={draft.candleCount >= 12}
                        onClick={() =>
                          updateDraft((prev) => ({
                            ...prev,
                            candleCount: Math.min(12, prev.candleCount + 1),
                          }))
                        }
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-[#4a3629]/20 bg-[#fffcf6] text-[#3a2a1a] disabled:opacity-40"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                      <span className="text-xs text-[#4a3629]/70">
                        1 to 12 candles
                      </span>
                    </div>
                  </div>
                </>
              )}

              {/* Number Candle Options */}
              {draft.candleType === "number" && (
                <div>
                  <div className="flex items-center justify-between">
                    <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#6d8164]">
                      Your Number
                    </h2>
                    <button
                      type="button"
                      disabled={draft.candleDigits.length === 0}
                      onClick={() =>
                        updateDraft((prev) => ({ ...prev, candleDigits: "" }))
                      }
                      className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#467444] disabled:opacity-40"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      Clear
                    </button>
                  </div>

                  <div className="mt-2.5 flex items-center gap-3">
                    {[0, 1].map((slot) => (
                      <div
                        key={slot}
                        className="flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-dashed border-[#467444]/40 bg-[#fffcf6] font-display text-3xl font-semibold text-[#1f1a17]"
                      >
                        {draft.candleDigits[slot] ?? (
                          <span className="text-xs font-sans text-[#4a3629]/35">
                            {slot + 1}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>

                  <p className="mt-2 text-xs leading-relaxed text-[#4a3629]/75">
                    Tap in order to build your number, up to 2 candles. A single
                    0 is fine, but a two-digit number can&apos;t start with 0.
                  </p>

                  <div className="mt-3 grid grid-cols-5 gap-2">
                    {["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"].map(
                      (digit) => {
                        const disabled =
                          draft.candleDigits.length >= 2 ||
                          draft.candleDigits === "0";
                        return (
                          <button
                            key={digit}
                            type="button"
                            disabled={disabled}
                            aria-label={`Add number ${digit}`}
                            onClick={() => handleDigitTap(digit)}
                            className="h-11 rounded-xl border border-[#4a3629]/15 bg-[#fffcf6] font-display text-2xl font-semibold text-[#1f1a17] transition hover:border-[#467444] hover:bg-[#e8eddf] disabled:opacity-40"
                          >
                            {digit}
                          </button>
                        );
                      }
                    )}
                  </div>
                </div>
              )}

              {/* Candle Color (8 swatches) */}
              <div>
                <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#6d8164]">
                  Candle Color
                </h2>
                <div className="mt-2.5 flex flex-wrap gap-3">
                  {CANDLE_COLORS.map((c) => {
                    const active = draft.candleColor === c.id;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        aria-label={c.name}
                        aria-pressed={active}
                        title={c.name}
                        onClick={() =>
                          updateDraft((prev) => ({ ...prev, candleColor: c.id }))
                        }
                        style={{ backgroundColor: c.hex }}
                        className={`h-10 w-10 rounded-full border transition ${
                          active
                            ? "border-[#1f1a17] ring-2 ring-[#467444] ring-offset-2"
                            : "border-[#4a3629]/25 hover:scale-105"
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="sticky bottom-0 z-20 -mx-4 mt-6 flex items-center justify-between gap-3 rounded-b-3xl border-t border-[#4a3629]/12 bg-[#fffaf2]/95 px-4 py-3 backdrop-blur-md sm:static sm:mx-0 sm:mt-8 sm:rounded-none sm:bg-transparent sm:p-0 sm:pt-6 sm:backdrop-blur-none">
            <button
              type="button"
              onClick={() => router.push("/virtual-cake/create/cake")}
              className="btn-pill btn-pill-roomy btn-pill-outline"
            >
              Back
            </button>
            <button
              type="button"
              disabled={
                draft.candleType === "number" &&
                draft.candleDigits.length === 0
              }
              onClick={() => router.push("/virtual-cake/create/preview")}
              className="btn-pill btn-pill-roomy btn-pill-primary flex-1 sm:flex-initial"
            >
              Next
            </button>
          </div>
        </section>
      )}

      {/* STEP 3: PREVIEW (3D Stage + Make a Wish Wand) */}
      {step === "preview" && (
        <section className="surface-card rounded-3xl p-4 sm:p-8">
          <h1 className="sr-only">Preview Your 3D Birthday Cake and Make a Wish</h1>

          <CakeWishStage
            cakeId={activeCakeId}
            candleType={draft.candleType}
            candleStyle={draft.candleStyle}
            candleColor={draft.candleColor}
            candleCount={draft.candleCount}
            candleDigits={draft.candleDigits}
            size="lg"
          />

          <div className="sticky bottom-0 z-20 -mx-4 mt-6 flex items-center justify-between gap-3 rounded-b-3xl border-t border-[#4a3629]/12 bg-[#fffaf2]/95 px-4 py-3 backdrop-blur-md sm:static sm:mx-0 sm:mt-8 sm:rounded-none sm:bg-transparent sm:p-0 sm:pt-6 sm:backdrop-blur-none">
            <button
              type="button"
              onClick={() => router.push("/virtual-cake/create/candles")}
              className="btn-pill btn-pill-roomy btn-pill-outline"
            >
              Back
            </button>
            <button
              type="button"
              onClick={() => router.push("/virtual-cake/create/card")}
              className="btn-pill btn-pill-roomy btn-pill-primary flex-1 sm:flex-initial"
            >
              Next
            </button>
          </div>
        </section>
      )}

      {/* STEP 4: CARD */}
      {step === "card" && (
        <section className="surface-card rounded-3xl p-4 sm:p-10">
          <div className="text-center">
            <h1 className="font-display text-3xl font-semibold text-[#1f1a17] sm:text-4xl">
              Finish the card
            </h1>
            <p className="mx-auto mt-1.5 max-w-xl text-xs text-[#4a3629]/80 sm:mt-2 sm:text-sm">
              Set the atmosphere, choose the paper, and write the message.
            </p>
          </div>

          <div className="mt-6 grid gap-6 sm:mt-8 sm:gap-8 lg:grid-cols-2">
            {/* Left Column: Envelope, Music, Media */}
            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between">
                  <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#6d8164]">
                    Envelope Style (Optional)
                  </h2>
                  {draft.envelopeId && (
                    <button
                      type="button"
                      onClick={() =>
                        updateDraft((prev) => ({ ...prev, envelopeId: "" }))
                      }
                      className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#467444] underline"
                    >
                      No envelope
                    </button>
                  )}
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {ENVELOPE_OPTIONS.map((env) => {
                    const active = draft.envelopeId === env.id;
                    return (
                      <button
                        key={env.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() =>
                          updateDraft((prev) => ({
                            ...prev,
                            envelopeId: prev.envelopeId === env.id ? "" : env.id,
                          }))
                        }
                        className={`flex flex-col items-center rounded-xl border p-2.5 transition ${
                          active
                            ? "border-[#467444] bg-[#f4f8f2] ring-2 ring-[#467444]/20"
                            : "border-[#4a3629]/12 bg-[#fffcf6]"
                        }`}
                      >
                        <Image
                          src={env.closedSvg}
                          alt={`${env.name} envelope`}
                          width={64}
                          height={48}
                          className="h-11 w-14 object-contain"
                        />
                        <span className="mt-1.5 text-[11px] font-semibold text-[#3a2a1a]">
                          {env.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#6d8164]">
                    Background Music (Optional)
                  </h2>
                  <div className="flex items-center gap-2">
                    {draft.musicId && <MusicPlayer trackId={draft.musicId} compact />}
                    {draft.musicId && (
                      <button
                        type="button"
                        onClick={() =>
                          updateDraft((prev) => ({ ...prev, musicId: "" }))
                        }
                        className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#467444] underline"
                      >
                        None
                      </button>
                    )}
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {MUSIC_TRACKS.map((track) => {
                    const active = draft.musicId === track.id;
                    return (
                      <button
                        key={track.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() =>
                          updateDraft((prev) => ({
                            ...prev,
                            musicId: prev.musicId === track.id ? "" : track.id,
                          }))
                        }
                        className={`flex min-h-[44px] items-center gap-2 rounded-xl border px-3 py-2 text-left transition ${
                          active
                            ? "border-[#467444] bg-[#f4f8f2] text-[#467444]"
                            : "border-[#4a3629]/12 bg-[#fffcf6] text-[#3a2a1a]"
                        }`}
                      >
                        <Image
                          src={track.iconSvg}
                          alt=""
                          width={18}
                          height={18}
                          className="h-4 w-4 shrink-0"
                        />
                        <span className="text-xs font-semibold truncate">
                          {track.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Photos, YouTube & Voice Note */}
              <div className="space-y-4 rounded-2xl border border-[#4a3629]/12 bg-[#fffcf6] p-4">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#6d8164]">
                      Photo Memories ({draft.photos.length}/5)
                    </span>
                    <label className="btn-pill btn-pill-compact btn-pill-outline cursor-pointer">
                      <ImagePlus className="h-3.5 w-3.5" aria-hidden="true" />
                      Add Photos
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handlePhotoUpload}
                        className="sr-only"
                      />
                    </label>
                  </div>
                  {draft.photos.length > 0 && (
                    <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-5">
                      {draft.photos.map((src, idx) => (
                        <div key={idx} className="relative">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={src}
                            alt={`Memory ${idx + 1}`}
                            className="h-16 w-full rounded-lg border border-[#4a3629]/15 object-cover sm:h-14"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              updateDraft((prev) => ({
                                ...prev,
                                photos: prev.photos.filter((_, i) => i !== idx),
                              }))
                            }
                            aria-label={`Remove photo ${idx + 1}`}
                            className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#c74f3a] text-white text-[10px]"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="cake-youtube-url"
                    className="block text-xs font-bold uppercase tracking-[0.16em] text-[#6d8164]"
                  >
                    YouTube Video (Free)
                  </label>
                  <p className="mt-0.5 text-xs text-[#4a3629]/70">
                    One YouTube video can appear as the last page of the letter.
                  </p>
                  <input
                    id="cake-youtube-url"
                    type="url"
                    value={draft.youtubeUrl}
                    onChange={(e) =>
                      updateDraft((prev) => ({
                        ...prev,
                        youtubeUrl: e.target.value,
                      }))
                    }
                    placeholder="Paste a YouTube link"
                    className="mt-2 w-full rounded-xl border border-[#4a3629]/20 bg-white px-3.5 py-2.5 text-base text-[#1f1a17] focus:border-[#467444] focus:outline-none sm:text-sm"
                  />
                </div>

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#6d8164]">
                      Personal Voice Note
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={toggleVoiceRecord}
                        className={`btn-pill btn-pill-compact ${
                          recording ? "bg-[#c74f3a] text-white" : "btn-pill-outline"
                        }`}
                      >
                        {recording ? (
                          <>
                            <Square className="h-3.5 w-3.5" aria-hidden="true" />
                            Stop
                          </>
                        ) : (
                          <>
                            <Mic className="h-3.5 w-3.5" aria-hidden="true" />
                            {draft.voiceNoteDataUrl ? "Re-record" : "Record"}
                          </>
                        )}
                      </button>
                      {draft.voiceNoteDataUrl && (
                        <button
                          type="button"
                          onClick={() =>
                            updateDraft((prev) => ({
                              ...prev,
                              voiceNoteDataUrl: "",
                            }))
                          }
                          aria-label="Delete voice note"
                          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#4a3629]/20 text-[#c74f3a]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>
                  {voiceError && (
                    <p className="mt-1.5 text-xs text-[#c74f3a]">{voiceError}</p>
                  )}
                  {draft.voiceNoteDataUrl && (
                    <audio
                      controls
                      preload="metadata"
                      playsInline
                      src={draft.voiceNoteDataUrl}
                      className="mt-2 w-full"
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Right Column: Inputs + Live Lined Paper Preview */}
            <div className="space-y-5">
              <div>
                <label
                  htmlFor="cake-recipient"
                  className="block text-xs font-bold uppercase tracking-[0.18em] text-[#6d8164]"
                >
                  Recipient
                </label>
                <input
                  id="cake-recipient"
                  type="text"
                  maxLength={80}
                  value={draft.recipient}
                  onChange={(e) =>
                    updateDraft((prev) => ({
                      ...prev,
                      recipient: e.target.value,
                    }))
                  }
                  placeholder="Beloved,"
                  className="mt-1.5 w-full rounded-xl border border-[#4a3629]/20 bg-white px-3.5 py-2.5 text-base sm:text-sm"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="cake-message"
                    className="block text-xs font-bold uppercase tracking-[0.18em] text-[#6d8164]"
                  >
                    Message
                  </label>
                  <span className="text-xs text-[#4a3629]/70">
                    {lineCount} / 10 lines used.
                  </span>
                </div>
                <textarea
                  id="cake-message"
                  rows={5}
                  maxLength={1200}
                  value={draft.message}
                  onChange={(e) =>
                    updateDraft((prev) => ({
                      ...prev,
                      message: e.target.value,
                    }))
                  }
                  placeholder="Keep it short, warm, and card-sized."
                  className="mt-1.5 w-full rounded-xl border border-[#4a3629]/20 bg-white px-3.5 py-2.5 text-base sm:text-sm"
                />
              </div>

              <div>
                <label
                  htmlFor="cake-sender"
                  className="block text-xs font-bold uppercase tracking-[0.18em] text-[#6d8164]"
                >
                  Sender
                </label>
                <input
                  id="cake-sender"
                  type="text"
                  maxLength={80}
                  value={draft.sender}
                  onChange={(e) =>
                    updateDraft((prev) => ({ ...prev, sender: e.target.value }))
                  }
                  placeholder="Secret Admirer"
                  className="mt-1.5 w-full rounded-xl border border-[#4a3629]/20 bg-white px-3.5 py-2.5 text-base sm:text-sm"
                />
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#6d8164]">
                  Live Preview
                </p>
                <div
                  className="mt-2 min-h-[190px] rounded-2xl border border-[#4a3629]/15 bg-[#fffcf6] p-5 shadow-inner sm:min-h-[210px] sm:p-6"
                  style={{
                    backgroundImage: "url(/paper/paper.svg)",
                    backgroundSize: "cover",
                  }}
                >
                  <p className="font-handwriting text-2xl font-semibold text-[#3a2a1a]">
                    {draft.recipient || "To Someone special,"}
                  </p>
                  <p className="mt-3 whitespace-pre-line font-handwriting text-xl leading-relaxed text-[#4a3629]">
                    {draft.message || "Your message will appear here."}
                  </p>
                  <p className="mt-5 text-right font-handwriting text-2xl font-semibold text-[#467444]">
                    {draft.sender || "With love"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="sticky bottom-0 z-20 -mx-4 mt-6 flex items-center justify-between gap-3 rounded-b-3xl border-t border-[#4a3629]/12 bg-[#fffaf2]/95 px-4 py-3 backdrop-blur-md sm:static sm:mx-0 sm:mt-8 sm:rounded-none sm:bg-transparent sm:p-0 sm:pt-6 sm:backdrop-blur-none">
            <button
              type="button"
              onClick={() => router.push("/virtual-cake/create/preview")}
              className="btn-pill btn-pill-roomy btn-pill-outline"
            >
              Back
            </button>
            <button
              type="button"
              onClick={() => router.push("/virtual-cake/create/share")}
              className="btn-pill btn-pill-roomy btn-pill-primary flex-1 sm:flex-initial"
            >
              Generate
            </button>
          </div>
        </section>
      )}

      {/* STEP 5: SHARE */}
      {step === "share" && (
        <section className="surface-card rounded-3xl p-4 sm:p-10">
          <div className="text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#6d8164]">
              Step 5 of 5
            </p>
            <h1 className="mt-1.5 font-display text-3xl font-semibold text-[#1f1a17] sm:mt-2 sm:text-4xl">
              Your Virtual Cake is ready to share
            </h1>
          </div>

          <div className="mt-6">
            <CakeWishStage
              cakeId={activeCakeId}
              candleType={draft.candleType}
              candleStyle={draft.candleStyle}
              candleColor={draft.candleColor}
              candleCount={draft.candleCount}
              candleDigits={draft.candleDigits}
              size="md"
            />
          </div>

          <div className="mt-4">
            <EnvelopeCardViewer
              envelopeId={draft.envelopeId}
              recipient={draft.recipient}
              message={draft.message}
              sender={draft.sender}
              musicId={draft.musicId}
              youtubeUrl={draft.youtubeUrl}
              photos={draft.photos}
              voiceNoteDataUrl={draft.voiceNoteDataUrl}
            />
          </div>

          {/* Share Controls */}
          <div
            ref={shareBoxRef}
            className="mx-auto mt-6 max-w-xl rounded-2xl border border-[#4a3629]/12 bg-[#fffcf6] p-4 sm:mt-8 sm:p-5"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:gap-4">
              <div className="flex-1">
                <label
                  htmlFor="cake-optional-pin"
                  className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#6d8164]"
                >
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  Optional Privacy PIN
                </label>
                <input
                  id="cake-optional-pin"
                  type="password"
                  maxLength={12}
                  value={optionalPin}
                  onChange={(e) => setOptionalPin(e.target.value)}
                  placeholder="Leave blank for public link"
                  className="mt-1.5 w-full rounded-xl border border-[#4a3629]/20 bg-white px-3.5 py-2.5 text-base text-[#1f1a17] focus:border-[#467444] focus:outline-none sm:text-sm"
                />
              </div>

              <div className="hidden sm:block">
                <button
                  type="button"
                  onClick={handleCreateCakeLink}
                  disabled={creating}
                  className="btn-pill btn-pill-roomy btn-pill-primary"
                >
                  <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {creating ? "Generating..." : "Create Link"}
                </button>
              </div>
            </div>

            {shareError && (
              <p className="mt-3 text-xs font-medium text-[#c74f3a]">
                {shareError}
              </p>
            )}

            {shareUrl && (
              <div className="mt-4 space-y-3 border-t border-[#4a3629]/10 pt-4">
                <div className="flex flex-col gap-2 sm:flex-row">
                  <input
                    type="text"
                    readOnly
                    value={shareUrl}
                    aria-label="Share link"
                    className="flex-1 rounded-xl border border-[#4a3629]/20 bg-white px-3.5 py-2.5 text-base sm:text-sm"
                  />
                  <div className="grid grid-cols-2 gap-2 sm:flex">
                    <button
                      type="button"
                      onClick={() => {
                        void navigator.clipboard.writeText(shareUrl);
                        setCopied(true);
                        window.setTimeout(() => setCopied(false), 2000);
                      }}
                      className="btn-pill btn-pill-compact btn-pill-primary"
                    >
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      {copied ? "Copied!" : "Copy"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setQrOpen(true)}
                      className="btn-pill btn-pill-compact btn-pill-outline"
                    >
                      <QrCode className="h-3.5 w-3.5" aria-hidden="true" />
                      Show QR
                    </button>
                  </div>
                </div>

                <div className="flex justify-center sm:justify-end">
                  <Link
                    href={sharePath || shareUrl.replace(/^https?:\/\/[^/]+/, "")}
                    className="inline-flex min-h-[36px] items-center text-xs font-semibold uppercase tracking-[0.16em] text-[#467444] underline underline-offset-4"
                  >
                    Open recipient view &rarr;
                  </Link>
                </div>

                {networkShareUrl && (
                  <div className="rounded-xl border border-[#c8a96e]/40 bg-[#fff8ea] p-3 text-left text-xs text-[#4a3629]">
                    <p className="font-semibold text-[#3a2a1a]">
                      Sharing from localhost to another device?
                    </p>
                    <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                      <input
                        type="text"
                        readOnly
                        value={networkShareUrl}
                        className="flex-1 rounded-lg border border-[#4a3629]/20 bg-white px-3 py-1.5 text-xs"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          void navigator.clipboard.writeText(networkShareUrl);
                          setCopiedLan(true);
                          window.setTimeout(() => setCopiedLan(false), 2000);
                        }}
                        className="btn-pill btn-pill-compact btn-pill-primary-gold"
                      >
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        {copiedLan ? "LAN Copied!" : "Copy LAN Link"}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="mt-6 flex flex-col gap-3 border-t border-[#4a3629]/10 pt-5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:pt-6">
            <div className="grid grid-cols-2 gap-2.5 sm:flex">
              <button
                type="button"
                onClick={() => router.push("/virtual-cake/create/card")}
                className="btn-pill btn-pill-compact btn-pill-outline"
              >
                Edit Card
              </button>
              <button
                type="button"
                onClick={() => {
                  clearCakeDraft();
                  router.push("/virtual-cake/create/cake");
                }}
                className="btn-pill btn-pill-compact btn-pill-outline"
              >
                Create New
              </button>
            </div>

            <button
              type="button"
              onClick={handleExportCakePng}
              className="btn-pill btn-pill-compact btn-pill-outline w-full sm:w-auto"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Export PNG Keepsake
            </button>
          </div>

          {/* Sticky Mobile Generate / Share Bar */}
          <div className="sticky bottom-0 z-30 -mx-4 mt-6 rounded-b-3xl border-t border-[#4a3629]/12 bg-[#fffaf2]/95 px-4 py-3 backdrop-blur-md sm:hidden">
            {!shareUrl ? (
              <button
                type="button"
                onClick={handleCreateCakeLink}
                disabled={creating}
                className="btn-pill btn-pill-roomy btn-pill-primary w-full"
              >
                <Share2 className="h-4 w-4" aria-hidden="true" />
                {creating ? "Generating Link..." : "Create Link"}
              </button>
            ) : (
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    void navigator.clipboard.writeText(shareUrl);
                    setCopied(true);
                    window.setTimeout(() => setCopied(false), 2000);
                  }}
                  className="btn-pill btn-pill-roomy btn-pill-primary"
                >
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  {copied ? "Copied!" : "Copy Link"}
                </button>
                <button
                  type="button"
                  onClick={() => setQrOpen(true)}
                  className="btn-pill btn-pill-roomy btn-pill-outline"
                >
                  <QrCode className="h-4 w-4" aria-hidden="true" />
                  Show QR
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      {qrOpen && qrDataUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cake-qr-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
        >
          <div className="relative w-full max-w-sm rounded-3xl border border-[#4a3629]/20 bg-[#fffaf2] p-6 text-center shadow-2xl">
            <button
              type="button"
              onClick={() => setQrOpen(false)}
              aria-label="Close QR modal"
              className="absolute top-4 right-4 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#4a3629]/15 bg-white text-[#3a2a1a]"
            >
              <X className="h-4 w-4" />
            </button>
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#6d8164]">
              SHARE CODE
            </p>
            <h2
              id="cake-qr-title"
              className="mt-1 font-display text-2xl font-semibold text-[#1f1a17]"
            >
              Share QR
            </h2>
            <p className="mt-1 text-xs text-[#4a3629]/75">
              Scan or save this code to open the MyDigibouquet link.
            </p>
            <div className="mt-4 inline-block rounded-2xl border border-[#4a3629]/15 bg-white p-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={qrDataUrl}
                alt="Virtual cake QR code"
                className="h-48 w-48"
              />
            </div>
            <div className="mt-5 flex justify-center gap-3">
              <a
                href={qrDataUrl}
                download="mydigibouquet-cake-qr.png"
                className="btn-pill btn-pill-compact btn-pill-primary"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Download QR
              </a>
              <button
                type="button"
                onClick={() => setQrOpen(false)}
                className="btn-pill btn-pill-compact btn-pill-outline"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
