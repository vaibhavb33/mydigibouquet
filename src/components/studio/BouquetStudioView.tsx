"use client";

import { useMemo, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import QRCode from "qrcode";
import {
  Check,
  Copy,
  Download,
  ImagePlus,
  Lock,
  Mic,
  Minus,
  QrCode,
  RefreshCw,
  RotateCcw,
  Share2,
  Sparkles,
  Square,
  Trash2,
  X,
} from "lucide-react";
import {
  ARRANGEMENT_PRESETS,
  ENVELOPE_OPTIONS,
  FLOWERS,
  getFlowerById,
  getGreeneryById,
  getWrapById,
  GREENERY_OPTIONS,
  MUSIC_TRACKS,
  type StudioMode,
  WRAP_OPTIONS,
} from "@/data/bouquet-data";
import {
  clearDraft,
  loadDraft,
  saveDraft,
  type BouquetDraft,
} from "@/lib/studio-draft";
import { BouquetCanvas } from "@/components/BouquetCanvas";
import { EnvelopeCardViewer } from "@/components/EnvelopeCardViewer";
import { MusicPlayer } from "@/components/MusicPlayer";
import { StudioStepper, type StudioStepKey } from "./StudioStepper";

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

function loadHtmlImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load ${src}`));
    img.src = src;
  });
}

const emptySubscribe = () => () => {};

export function BouquetStudioView({
  mode,
  step,
}: {
  mode: StudioMode;
  step: StudioStepKey;
}) {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const searchParams = useSearchParams();
  const templateSlug = searchParams.get("template");

  if (!isClient) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 text-center text-sm text-[#4a3629]/70">
        Preparing your bouquet studio...
      </div>
    );
  }

  return (
    <BouquetStudioInner
      key={`${mode}-${templateSlug ?? ""}`}
      mode={mode}
      step={step}
      templateSlug={templateSlug}
    />
  );
}

function BouquetStudioInner({
  mode,
  step,
  templateSlug,
}: {
  mode: StudioMode;
  step: StudioStepKey;
  templateSlug: string | null;
}) {
  const router = useRouter();
  const [draft, setDraft] = useState<BouquetDraft>(() =>
    loadDraft(mode, templateSlug)
  );

  // Share step state
  const [optionalPin, setOptionalPin] = useState("");
  const [creatingLink, setCreatingLink] = useState(false);
  const [shareUrl, setShareUrl] = useState("");
  const [shareError, setShareError] = useState("");
  const [copiedLink, setCopiedLink] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState("");
  const [exportingPng, setExportingPng] = useState(false);

  // Voice recording state
  const [recording, setRecording] = useState(false);
  const [voiceError, setVoiceError] = useState("");
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const updateDraft = (updater: (prev: BouquetDraft) => BouquetDraft) => {
    setDraft((prev) => {
      const next = updater(prev);
      saveDraft(next);
      return next;
    });
  };

  const bloomCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const id of draft.bloomIds) {
      map[id] = (map[id] ?? 0) + 1;
    }
    return map;
  }, [draft.bloomIds]);

  const canJumpToStep = (target: StudioStepKey): boolean => {
    if (target === "flowers") return true;
    if (draft.bloomIds.length < 6) return false;
    return true;
  };

  const addBloom = (id: string) => {
    if (draft.bloomIds.length >= 11) return;
    updateDraft((prev) => ({
      ...prev,
      bloomIds: [...prev.bloomIds, id],
    }));
  };

  const removeBloom = (id: string) => {
    updateDraft((prev) => {
      const idx = prev.bloomIds.lastIndexOf(id);
      if (idx === -1) return prev;
      const copy = [...prev.bloomIds];
      copy.splice(idx, 1);
      return { ...prev, bloomIds: copy };
    });
  };

  const cycleGreenery = () => {
    const currentIdx = GREENERY_OPTIONS.findIndex((g) => g.id === draft.greeneryId);
    const next = GREENERY_OPTIONS[(currentIdx + 1) % GREENERY_OPTIONS.length];
    updateDraft((prev) => ({ ...prev, greeneryId: next.id }));
  };

  const shuffleArrangement = () => {
    updateDraft((prev) => ({
      ...prev,
      arrangementIndex: (prev.arrangementIndex + 1) % ARRANGEMENT_PRESETS.length,
      arrangementSeed: prev.arrangementSeed + 1,
    }));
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
        // Skip invalid images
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
    if (recording && mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      setRecording(false);
      return;
    }

    if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      setVoiceError("Voice recording is not supported in this browser.");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];
      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        const reader = new FileReader();
        reader.onload = () => {
          updateDraft((prev) => ({
            ...prev,
            voiceNoteDataUrl: String(reader.result || ""),
          }));
        };
        reader.readAsDataURL(blob);
        stream.getTracks().forEach((t) => t.stop());
      };
      mediaRecorderRef.current = recorder;
      recorder.start();
      setRecording(true);
    } catch {
      setVoiceError("Microphone permission was denied or unavailable.");
    }
  };

  const handleCreateLink = async () => {
    setShareError("");
    setCreatingLink(true);
    try {
      const res = await fetch("/api/creations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "bouquet",
          mode: draft.mode,
          bloomIds: draft.bloomIds,
          greeneryId: draft.greeneryId,
          arrangementIndex: draft.arrangementIndex,
          arrangementSeed: draft.arrangementSeed,
          wrapId: draft.wrapId,
          envelopeId: draft.envelopeId,
          recipient: draft.recipient || "Beloved,",
          message:
            draft.message ||
            "Sending you these everlasting digital blooms and warm wishes.",
          sender: draft.sender || "Secret Admirer",
          musicId: draft.musicId,
          youtubeUrl: draft.youtubeUrl || undefined,
          photos: draft.photos,
          voiceNoteDataUrl: draft.voiceNoteDataUrl || undefined,
          pin: optionalPin.trim() || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setShareError(data.error || "Could not create share link.");
      } else {
        setShareUrl(data.url);
        const qr = await QRCode.toDataURL(data.url, {
          width: 400,
          margin: 2,
          color: { dark: "#1f1a17", light: "#fffaf2" },
        });
        setQrDataUrl(qr);
      }
    } catch {
      setShareError("Network error while creating share link.");
    } finally {
      setCreatingLink(false);
    }
  };

  const handleExportBouquet = async () => {
    setExportingPng(true);
    try {
      const canvas = document.createElement("canvas");
      canvas.width = 900;
      canvas.height = 1050;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.fillStyle = "#edede9";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const wrap = getWrapById(draft.wrapId);
      const greenery = getGreeneryById(draft.greeneryId);

      try {
        const wrapImg = await loadHtmlImage(wrap.image);
        ctx.drawImage(wrapImg, 130, 120, 640, 740);
      } catch {
        // Ignore if wrap fails
      }

      try {
        const bushSrc =
          mode === "gold" ? greenery.goldImage : greenery.colorImage;
        const bushImg = await loadHtmlImage(bushSrc);
        ctx.drawImage(bushImg, 120, 70, 660, 760);
      } catch {
        // Ignore
      }

      const preset =
        ARRANGEMENT_PRESETS[draft.arrangementIndex % ARRANGEMENT_PRESETS.length];
      for (let i = 0; i < draft.bloomIds.length; i++) {
        const flower = getFlowerById(draft.bloomIds[i]);
        if (!flower) continue;
        const slot = preset[i % preset.length];
        const src = mode === "gold" ? flower.goldImage : flower.colorImage;
        try {
          const flImg = await loadHtmlImage(src);
          ctx.save();
          const cx = 450 + slot.x * 6.5;
          const cy = 80 + slot.y * 7.8;
          ctx.translate(cx, cy);
          ctx.rotate((slot.rotate * Math.PI) / 180);
          const sz = 210 * slot.scale;
          ctx.drawImage(flImg, -sz / 2, -sz / 2, sz, sz);
          ctx.restore();
        } catch {
          // Ignore individual bloom fail
        }
      }

      ctx.fillStyle = "#3a2a1a";
      ctx.font = "italic 34px Georgia, serif";
      ctx.textAlign = "center";
      ctx.fillText(
        `For ${draft.recipient || "Someone Special"} — from ${
          draft.sender || "Digital Bouquet"
        }`,
        450,
        960
      );

      const url = canvas.toDataURL("image/png");
      const a = document.createElement("a");
      a.href = url;
      a.download = `digital-bouquet-${mode}.png`;
      a.click();
    } finally {
      setExportingPng(false);
    }
  };

  const lineCount = (draft.message || "").split("\n").length;
  const activeGreenery = getGreeneryById(draft.greeneryId);

  return (
    <div className="mx-auto max-w-5xl px-4 pb-16 sm:px-6">
      <StudioStepper
        mode={mode}
        currentStep={step}
        canJumpToStep={canJumpToStep}
      />

      {/* STEP 1: PICK FLOWERS */}
      {step === "flowers" && (
        <section className="surface-card rounded-3xl p-6 sm:p-10">
          <div className="text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#6d8164]">
              {mode === "gold" ? "Gold Monochrome Studio" : "Color Bouquet Studio"} &middot; Step 1 of 5
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold text-[#1f1a17] sm:text-4xl">
              Pick 6 to 11 blooms
            </h1>
            <p className="mx-auto mt-2 max-w-xl text-sm text-[#4a3629]/80">
              You can repeat the same bloom to build the bouquet shape you want.{" "}
              <span className="font-semibold text-[#467444]">
                {draft.bloomIds.length}/11 selected
              </span>
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
            {FLOWERS.map((flower) => {
              const count = bloomCounts[flower.id] ?? 0;
              const imgSrc =
                mode === "gold" ? flower.goldImage : flower.colorImage;

              return (
                <div
                  key={flower.id}
                  className={`group relative flex flex-col items-center rounded-2xl border p-4 transition ${
                    count > 0
                      ? "border-[#467444] bg-[#f4f8f2] shadow-sm"
                      : "border-[#4a3629]/12 bg-[#fffcf6] hover:border-[#467444]/50"
                  }`}
                >
                  {count > 0 && (
                    <span className="absolute top-3 left-3 flex h-6 min-w-6 items-center justify-center rounded-full bg-[#467444] px-1.5 text-xs font-bold text-white">
                      {count}
                    </span>
                  )}

                  {count > 0 && (
                    <button
                      type="button"
                      onClick={() => removeBloom(flower.id)}
                      aria-label={`Remove one ${flower.name}`}
                      className="absolute top-3 right-3 flex h-6 w-6 items-center justify-center rounded-full border border-[#4a3629]/20 bg-white text-[#3a2a1a] hover:border-[#c74f3a] hover:text-[#c74f3a]"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => addBloom(flower.id)}
                    disabled={draft.bloomIds.length >= 11}
                    aria-label={`Add ${flower.name} to bouquet`}
                    className="flex w-full flex-col items-center focus:outline-none disabled:cursor-not-allowed"
                  >
                    <Image
                      src={imgSrc}
                      alt={flower.alt}
                      width={130}
                      height={130}
                      className="h-28 w-28 object-contain transition-transform duration-200 group-hover:scale-105"
                    />
                    <span className="mt-2 font-display text-xl font-semibold text-[#1f1a17]">
                      {flower.name}
                    </span>
                    <span className="mt-0.5 text-center text-[11px] leading-snug text-[#4a3629]/70 line-clamp-2">
                      {flower.meaning}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#4a3629]/10 pt-6">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  updateDraft((prev) => ({ ...prev, bloomIds: [] }))
                }
                disabled={draft.bloomIds.length === 0}
                className="btn-pill btn-pill-compact btn-pill-outline"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Clear selection
              </button>
              <Link
                href="/create"
                className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6d8164] hover:text-[#467444]"
              >
                Switch mode
              </Link>
            </div>

            <button
              type="button"
              disabled={draft.bloomIds.length < 6}
              onClick={() => router.push(`/create/${mode}/greenery`)}
              className={`btn-pill btn-pill-roomy ${
                mode === "gold" ? "btn-pill-primary-gold" : "btn-pill-primary"
              }`}
            >
              Next: Choose Greenery ({draft.bloomIds.length}/6 min)
            </button>
          </div>
        </section>
      )}

      {/* STEP 2: CHOOSE GREENERY */}
      {step === "greenery" && (
        <section className="surface-card rounded-3xl p-6 sm:p-10">
          <div className="text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#6d8164]">
              Step 2 of 5
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold text-[#1f1a17] sm:text-4xl">
              Choose your foliage
            </h1>
            <p className="mx-auto mt-2 max-w-xl text-sm text-[#4a3629]/80">
              Choose the foliage style first. You can still change it later while
              shaping the bouquet.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {GREENERY_OPTIONS.map((item) => {
              const selected = draft.greeneryId === item.id;
              const src = mode === "gold" ? item.goldImage : item.colorImage;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    updateDraft((prev) => ({ ...prev, greeneryId: item.id }))
                  }
                  className={`relative flex flex-col items-center rounded-2xl border p-5 text-center transition ${
                    selected
                      ? "border-[#467444] bg-[#f4f8f2] ring-2 ring-[#467444]/20"
                      : "border-[#4a3629]/12 bg-[#fffcf6] hover:border-[#467444]/50"
                  }`}
                >
                  {selected && (
                    <span className="absolute top-3 right-3 flex h-6 w-6 items-center justify-center rounded-full bg-[#467444] text-white">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  )}
                  <Image
                    src={src}
                    alt={item.alt}
                    width={170}
                    height={190}
                    className="h-44 w-40 object-contain"
                  />
                  <span className="mt-3 font-display text-2xl font-semibold text-[#1f1a17]">
                    {item.name}
                  </span>
                  <span className="mt-1 text-xs leading-relaxed text-[#4a3629]/75">
                    {item.description}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-8 flex items-center justify-between border-t border-[#4a3629]/10 pt-6">
            <button
              type="button"
              onClick={() => router.push(`/create/${mode}/flowers`)}
              className="btn-pill btn-pill-roomy btn-pill-outline"
            >
              Back
            </button>
            <button
              type="button"
              disabled={draft.bloomIds.length < 6}
              onClick={() => router.push(`/create/${mode}/bouquet`)}
              className={`btn-pill btn-pill-roomy ${
                mode === "gold" ? "btn-pill-primary-gold" : "btn-pill-primary"
              }`}
            >
              Next: Shape Bouquet
            </button>
          </div>
        </section>
      )}

      {/* STEP 3: ARRANGE BOUQUET */}
      {step === "bouquet" && (
        <section className="surface-card rounded-3xl p-6 sm:p-10">
          <div className="text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#6d8164]">
              Step 3 of 5 &middot; Active Foliage: {activeGreenery.name}
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold text-[#1f1a17] sm:text-4xl">
              Shape your bouquet
            </h1>
            <p className="mx-auto mt-2 max-w-xl text-sm text-[#4a3629]/80">
              Try different stem placements or swap greenery bases until the
              bouquet looks balanced.
            </p>
          </div>

          <div className="mt-6 flex flex-col items-center">
            <BouquetCanvas
              mode={mode}
              bloomIds={draft.bloomIds}
              greeneryId={draft.greeneryId}
              arrangementIndex={draft.arrangementIndex}
              arrangementSeed={draft.arrangementSeed}
              showWrap={false}
              size="lg"
            />

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={shuffleArrangement}
                className="btn-pill btn-pill-compact btn-pill-outline"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                Try a new arrangement
              </button>
              <button
                type="button"
                onClick={cycleGreenery}
                className="btn-pill btn-pill-compact btn-pill-outline"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Change greenery ({activeGreenery.name})
              </button>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between border-t border-[#4a3629]/10 pt-6">
            <button
              type="button"
              onClick={() => router.push(`/create/${mode}/greenery`)}
              className="btn-pill btn-pill-roomy btn-pill-outline"
            >
              Back
            </button>
            <button
              type="button"
              disabled={draft.bloomIds.length < 6}
              onClick={() => router.push(`/create/${mode}/card`)}
              className={`btn-pill btn-pill-roomy ${
                mode === "gold" ? "btn-pill-primary-gold" : "btn-pill-primary"
              }`}
            >
              Next: Finish the Card
            </button>
          </div>
        </section>
      )}

      {/* STEP 4: CARD & MEDIA */}
      {step === "card" && (
        <section className="surface-card rounded-3xl p-6 sm:p-10">
          <div className="text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#6d8164]">
              Step 4 of 5
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold text-[#1f1a17] sm:text-4xl">
              Finish the card
            </h1>
            <p className="mx-auto mt-2 max-w-xl text-sm text-[#4a3629]/80">
              Set the atmosphere, choose your wrap and envelope paper, and write
              your personal message.
            </p>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            {/* Left Column: Wrap, Envelope, Music, Media */}
            <div className="space-y-6">
              {/* Wrap style */}
              <div>
                <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#6d8164]">
                  1. Paper Wrap Style
                </h2>
                <div className="mt-3 grid grid-cols-5 gap-2.5">
                  {WRAP_OPTIONS.map((w) => {
                    const active = draft.wrapId === w.id;
                    return (
                      <button
                        key={w.id}
                        type="button"
                        onClick={() =>
                          updateDraft((prev) => ({ ...prev, wrapId: w.id }))
                        }
                        className={`flex flex-col items-center rounded-xl border p-2 transition ${
                          active
                            ? "border-[#467444] bg-[#f4f8f2] ring-2 ring-[#467444]/20"
                            : "border-[#4a3629]/12 bg-[#fffcf6]"
                        }`}
                      >
                        <Image
                          src={w.image}
                          alt={`${w.name} wrap`}
                          width={56}
                          height={64}
                          className="h-14 w-12 object-contain"
                        />
                        <span className="mt-1 text-[11px] font-semibold text-[#3a2a1a]">
                          {w.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Envelope style */}
              <div>
                <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#6d8164]">
                  2. Envelope Style
                </h2>
                <div className="mt-3 grid grid-cols-3 gap-2.5">
                  {ENVELOPE_OPTIONS.map((env) => {
                    const active = draft.envelopeId === env.id;
                    return (
                      <button
                        key={env.id}
                        type="button"
                        onClick={() =>
                          updateDraft((prev) => ({
                            ...prev,
                            envelopeId: env.id,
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

              {/* Background music */}
              <div>
                <div className="flex items-center justify-between">
                  <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#6d8164]">
                    3. Background Music
                  </h2>
                  <MusicPlayer trackId={draft.musicId} compact />
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2.5">
                  {MUSIC_TRACKS.map((track) => {
                    const active = draft.musicId === track.id;
                    return (
                      <button
                        key={track.id}
                        type="button"
                        onClick={() =>
                          updateDraft((prev) => ({ ...prev, musicId: track.id }))
                        }
                        className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left transition ${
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
                  <div className="flex items-center justify-between">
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
                    <div className="mt-3 grid grid-cols-5 gap-2">
                      {draft.photos.map((src, idx) => (
                        <div key={idx} className="relative group">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={src}
                            alt={`Memory ${idx + 1}`}
                            className="h-14 w-full rounded-lg object-cover border border-[#4a3629]/15"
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
                            className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#c74f3a] text-white text-[10px]"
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
                    htmlFor="youtube-url"
                    className="block text-xs font-bold uppercase tracking-[0.16em] text-[#6d8164]"
                  >
                    YouTube Video (Free)
                  </label>
                  <p className="mt-0.5 text-xs text-[#4a3629]/70">
                    One YouTube video can appear as the last page of the letter.
                  </p>
                  <input
                    id="youtube-url"
                    type="url"
                    value={draft.youtubeUrl}
                    onChange={(e) =>
                      updateDraft((prev) => ({
                        ...prev,
                        youtubeUrl: e.target.value,
                      }))
                    }
                    placeholder="Paste a YouTube link (e.g. https://youtu.be/...)"
                    className="mt-2 w-full rounded-xl border border-[#4a3629]/20 bg-white px-3.5 py-2 text-sm text-[#1f1a17] focus:border-[#467444] focus:outline-none"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between gap-2">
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
                          className="rounded-full border border-[#4a3629]/20 p-2 text-[#c74f3a] hover:bg-[#c74f3a]/10"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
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
                      src={draft.voiceNoteDataUrl}
                      className="mt-2 w-full"
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Right Column: Letter Form + Live Lined Paper Preview */}
            <div className="space-y-5">
              <div>
                <label
                  htmlFor="card-recipient"
                  className="block text-xs font-bold uppercase tracking-[0.18em] text-[#6d8164]"
                >
                  Recipient
                </label>
                <input
                  id="card-recipient"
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
                  className="mt-1.5 w-full rounded-xl border border-[#4a3629]/20 bg-white px-3.5 py-2.5 text-sm text-[#1f1a17] focus:border-[#467444] focus:outline-none"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="card-message"
                    className="block text-xs font-bold uppercase tracking-[0.18em] text-[#6d8164]"
                  >
                    Message
                  </label>
                  <span className="text-xs text-[#4a3629]/70">
                    {lineCount}/10 lines used
                  </span>
                </div>
                <textarea
                  id="card-message"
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
                  className="mt-1.5 w-full rounded-xl border border-[#4a3629]/20 bg-white px-3.5 py-2.5 text-sm text-[#1f1a17] focus:border-[#467444] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="card-sender"
                  className="block text-xs font-bold uppercase tracking-[0.18em] text-[#6d8164]"
                >
                  Sender
                </label>
                <input
                  id="card-sender"
                  type="text"
                  maxLength={80}
                  value={draft.sender}
                  onChange={(e) =>
                    updateDraft((prev) => ({ ...prev, sender: e.target.value }))
                  }
                  placeholder="Secret Admirer"
                  className="mt-1.5 w-full rounded-xl border border-[#4a3629]/20 bg-white px-3.5 py-2.5 text-sm text-[#1f1a17] focus:border-[#467444] focus:outline-none"
                />
              </div>

              {/* Live Lined Paper Preview */}
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#6d8164]">
                  Live Card Preview
                </p>
                <div
                  className="mt-2 min-h-[210px] rounded-2xl border border-[#4a3629]/15 bg-[#fffcf6] p-6 shadow-inner"
                  style={{
                    backgroundImage: "url(/paper/paper.svg)",
                    backgroundSize: "cover",
                  }}
                >
                  <p className="font-handwriting text-2xl font-semibold text-[#3a2a1a]">
                    {draft.recipient || "Beloved,"}
                  </p>
                  <p className="mt-3 whitespace-pre-line font-handwriting text-xl leading-relaxed text-[#4a3629]">
                    {draft.message ||
                      "Write something short, warm, and card-sized..."}
                  </p>
                  <p className="mt-5 text-right font-handwriting text-2xl font-semibold text-[#467444]">
                    {draft.sender || "Secret Admirer"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between border-t border-[#4a3629]/10 pt-6">
            <button
              type="button"
              onClick={() => router.push(`/create/${mode}/bouquet`)}
              className="btn-pill btn-pill-roomy btn-pill-outline"
            >
              Back
            </button>
            <button
              type="button"
              disabled={!draft.message.trim() && !draft.recipient.trim()}
              onClick={() => router.push(`/create/${mode}/share`)}
              className={`btn-pill btn-pill-roomy ${
                mode === "gold" ? "btn-pill-primary-gold" : "btn-pill-primary"
              }`}
            >
              Generate Bouquet &amp; Card
            </button>
          </div>
        </section>
      )}

      {/* STEP 5: SHARE */}
      {step === "share" && (
        <section className="surface-card rounded-3xl p-6 sm:p-10">
          <div className="text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#6d8164]">
              Step 5 of 5
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold text-[#1f1a17] sm:text-4xl">
              Your bouquet is ready to share
            </h1>
            <p className="mx-auto mt-2 max-w-xl text-sm text-[#4a3629]/80">
              Preview the envelope opening experience below, optionally add a
              privacy PIN, and generate your instant shareable link or QR code.
            </p>
          </div>

          <div className="mt-6 flex flex-col items-center">
            <BouquetCanvas
              mode={mode}
              bloomIds={draft.bloomIds}
              greeneryId={draft.greeneryId}
              wrapId={draft.wrapId}
              arrangementIndex={draft.arrangementIndex}
              arrangementSeed={draft.arrangementSeed}
              showWrap
              size="lg"
            />

            <EnvelopeCardViewer
              envelopeId={draft.envelopeId}
              recipient={draft.recipient || "Beloved,"}
              message={
                draft.message ||
                "Sending you these everlasting digital blooms and warm wishes."
              }
              sender={draft.sender || "Secret Admirer"}
              musicId={draft.musicId}
              youtubeUrl={draft.youtubeUrl}
              photos={draft.photos}
              voiceNoteDataUrl={draft.voiceNoteDataUrl}
            />
          </div>

          {/* Share Controls */}
          <div className="mx-auto mt-8 max-w-xl rounded-2xl border border-[#4a3629]/12 bg-[#fffcf6] p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
              <div className="flex-1">
                <label
                  htmlFor="optional-pin"
                  className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#6d8164]"
                >
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  Optional Privacy PIN
                </label>
                <input
                  id="optional-pin"
                  type="password"
                  maxLength={12}
                  value={optionalPin}
                  onChange={(e) => setOptionalPin(e.target.value)}
                  placeholder="Leave blank for public link"
                  className="mt-1.5 w-full rounded-xl border border-[#4a3629]/20 bg-white px-3.5 py-2 text-sm text-[#1f1a17] focus:border-[#467444] focus:outline-none"
                />
              </div>

              <button
                type="button"
                onClick={handleCreateLink}
                disabled={creatingLink || draft.bloomIds.length < 6}
                className={`btn-pill btn-pill-roomy ${
                  mode === "gold" ? "btn-pill-primary-gold" : "btn-pill-primary"
                }`}
              >
                <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                {creatingLink ? "Creating..." : "Create Link"}
              </button>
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
                    aria-label="Shareable bouquet URL"
                    className="flex-1 rounded-xl border border-[#4a3629]/20 bg-white px-3.5 py-2 text-sm text-[#1f1a17]"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      void navigator.clipboard.writeText(shareUrl);
                      setCopiedLink(true);
                      window.setTimeout(() => setCopiedLink(false), 2000);
                    }}
                    className="btn-pill btn-pill-compact btn-pill-primary"
                  >
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    {copiedLink ? "Copied!" : "Copy"}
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
                <div className="flex justify-end">
                  <Link
                    href={shareUrl.replace(/^https?:\/\/[^/]+/, "")}
                    className="text-xs font-semibold uppercase tracking-[0.16em] text-[#467444] underline underline-offset-4"
                  >
                    Open recipient view &rarr;
                  </Link>
                </div>
              </div>
            )}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#4a3629]/10 pt-6">
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => router.push(`/create/${mode}/card`)}
                className="btn-pill btn-pill-compact btn-pill-outline"
              >
                Edit Card
              </button>
              <button
                type="button"
                onClick={() => {
                  clearDraft(mode);
                  router.push(`/create/${mode}/flowers`);
                }}
                className="btn-pill btn-pill-compact btn-pill-outline"
              >
                Create New
              </button>
            </div>

            <button
              type="button"
              onClick={handleExportBouquet}
              disabled={exportingPng}
              className="btn-pill btn-pill-compact btn-pill-outline"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              {exportingPng ? "Exporting..." : "Export PNG Keepsake"}
            </button>
          </div>
        </section>
      )}

      {/* QR Code Modal */}
      {qrOpen && qrDataUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="qr-modal-title"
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
            <h2
              id="qr-modal-title"
              className="font-display text-2xl font-semibold text-[#1f1a17]"
            >
              Share QR Code
            </h2>
            <p className="mt-1 text-xs text-[#4a3629]/75">
              Scan with any phone camera to open your Digibouquet.
            </p>
            <div className="mt-4 inline-block rounded-2xl border border-[#4a3629]/15 bg-white p-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={qrDataUrl}
                alt="QR code for your digital bouquet"
                className="h-52 w-52"
              />
            </div>
            <div className="mt-5 flex justify-center gap-3">
              <a
                href={qrDataUrl}
                download="digital-bouquet-qr.png"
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
