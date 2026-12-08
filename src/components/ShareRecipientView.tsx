"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Check, Copy, Flame, Lock, Sparkles } from "lucide-react";
import { BouquetCanvas } from "@/components/BouquetCanvas";
import { EnvelopeCardViewer } from "@/components/EnvelopeCardViewer";
import { VIRTUAL_CAKES } from "@/data/bouquet-data";
import type { SavedBouquet, SavedCake, SharedCreation } from "@/lib/bouquet-store";

export function ShareRecipientView({
  slug,
  shareToken,
  initialLocked,
  initialSender,
  initialRecipient,
  initialCreation,
}: {
  slug: string;
  shareToken?: string;
  initialLocked: boolean;
  initialSender: string;
  initialRecipient: string;
  initialCreation: SharedCreation | null;
}) {
  const [locked, setLocked] = useState(initialLocked);
  const [creation, setCreation] = useState<SharedCreation | null>(initialCreation);
  const [pinInput, setPinInput] = useState("");
  const [pinError, setPinError] = useState("");
  const [unlocking, setUnlocking] = useState(false);
  const [copied, setCopied] = useState(false);
  const [candlesLit, setCandlesLit] = useState(true);

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    setPinError("");
    setUnlocking(true);
    try {
      const res = await fetch(`/api/creations/${slug}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: pinInput, d: shareToken }),
      });
      const data = await res.json();
      if (!res.ok) {
        setPinError(data.error || "Incorrect PIN.");
      } else {
        setCreation(data.item);
        setLocked(false);
      }
    } catch {
      setPinError("Unable to verify PIN right now.");
    } finally {
      setUnlocking(false);
    }
  };

  const handleCopy = () => {
    const url = window.location.href;
    void navigator.clipboard.writeText(url);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  if (locked) {
    return (
      <div className="mx-auto max-w-md px-4 py-16 text-center">
        <div className="surface-card rounded-3xl p-8">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#467444]/10 text-[#467444]">
            <Lock className="h-5 w-5" aria-hidden="true" />
          </div>
          <h1 className="mt-4 font-display text-3xl font-semibold text-[#1f1a17]">
            Private Digibouquet
          </h1>
          <p className="mt-2 text-sm text-[#4a3629]/80">
            <strong>{initialSender}</strong> sent a protected bouquet to{" "}
            <strong>{initialRecipient}</strong>. Enter the PIN to reveal it.
          </p>

          <form onSubmit={handleUnlock} className="mt-6 space-y-3">
            <input
              type="password"
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder="Enter PIN"
              aria-label="Bouquet privacy PIN"
              className="w-full rounded-xl border border-[#4a3629]/20 bg-white px-4 py-2.5 text-center text-sm tracking-widest text-[#1f1a17] focus:border-[#467444] focus:outline-none"
            />
            {pinError && <p className="text-xs text-[#c74f3a]">{pinError}</p>}
            <button
              type="submit"
              disabled={unlocking || !pinInput.trim()}
              className="btn-pill btn-pill-roomy btn-pill-primary w-full"
            >
              {unlocking ? "Unlocking..." : "Unlock Bouquet"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  if (!creation) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <div className="surface-card rounded-3xl p-8">
          <h1 className="font-display text-3xl font-semibold text-[#1f1a17]">
            This bouquet link could not be found
          </h1>
          <p className="mt-2 text-sm text-[#4a3629]/80">
            It may have been removed or mistyped. You can create a fresh digital
            bouquet in under three minutes.
          </p>
          <Link
            href="/create/color/flowers"
            className="mt-6 btn-pill btn-pill-roomy btn-pill-primary"
          >
            Create a Bouquet
          </Link>
        </div>
      </div>
    );
  }

  if (creation.kind === "cake") {
    const cakeItem: SavedCake = creation;
    const cakeMeta =
      VIRTUAL_CAKES.find((c) => c.id === cakeItem.cakeId) ?? VIRTUAL_CAKES[0];

    return (
      <div className="mx-auto max-w-3xl px-4 py-10 text-center sm:px-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#6d8164]">
          FROM {cakeItem.sender} TO {cakeItem.recipient}
        </p>
        <h1 className="mt-2 font-script text-4xl text-[#1f1a17] sm:text-5xl">
          Send a Virtual Birthday Cake for someone special
        </h1>

        <div className="surface-card mt-8 rounded-[2rem] p-6 sm:p-10">
          <div className="relative mx-auto flex max-w-xs flex-col items-center pt-10">
            {/* Candles Row */}
            <div className="relative z-10 -mb-6 flex items-end justify-center gap-3">
              {Array.from({ length: cakeItem.candleCount }).map((_, idx) => (
                <div key={idx} className="flex flex-col items-center">
                  {candlesLit ? (
                    <span
                      className="animate-flame mb-0.5 inline-block h-4 w-2.5 rounded-full bg-gradient-to-t from-[#fda10d] via-[#ffd166] to-white shadow-[0_0_12px_#fda10d]"
                      aria-hidden="true"
                    />
                  ) : (
                    <span className="mb-0.5 inline-block h-4 w-1 rounded-full bg-gray-400/50" />
                  )}
                  <span className="h-8 w-2 rounded-sm bg-gradient-to-b from-[#fff3d6] to-[#d8674d] border border-[#4a3629]/15" />
                </div>
              ))}
            </div>

            <Image
              src={cakeMeta.image}
              alt={cakeMeta.name}
              width={280}
              height={240}
              className="h-56 w-auto object-contain drop-shadow-lg"
              priority
            />
          </div>

          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => setCandlesLit((prev) => !prev)}
              className="btn-pill btn-pill-compact btn-pill-primary-gold"
            >
              {candlesLit ? (
                <>
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Blow out candles
                </>
              ) : (
                <>
                  <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                  Relight candles
                </>
              )}
            </button>
          </div>

          <div className="mt-6">
            <EnvelopeCardViewer
              envelopeId={cakeItem.envelopeId}
              recipient={cakeItem.recipient}
              message={cakeItem.message}
              sender={cakeItem.sender}
              musicId={cakeItem.musicId}
            />
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleCopy}
            className="btn-pill btn-pill-compact btn-pill-outline"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                Link Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                Copy Link
              </>
            )}
          </button>
          <Link
            href="/virtual-cake/create"
            className="btn-pill btn-pill-roomy btn-pill-primary"
          >
            Send a cake for someone you love
          </Link>
        </div>
      </div>
    );
  }

  const bouquet: SavedBouquet = creation;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 text-center sm:px-6">
      <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#6d8164]">
        FROM {bouquet.sender} TO {bouquet.recipient}
      </p>
      <h1 className="mt-2 font-script text-4xl text-[#1f1a17] sm:text-5xl">
        Send a Digibouquet for someone special
      </h1>

      <div className="surface-card mt-8 rounded-[2rem] p-6 sm:p-10">
        <BouquetCanvas
          mode={bouquet.mode}
          bloomIds={bouquet.bloomIds}
          greeneryId={bouquet.greeneryId}
          wrapId={bouquet.wrapId}
          arrangementIndex={bouquet.arrangementIndex}
          arrangementSeed={bouquet.arrangementSeed}
          showWrap
          size="lg"
        />

        <EnvelopeCardViewer
          envelopeId={bouquet.envelopeId}
          recipient={bouquet.recipient}
          message={bouquet.message}
          sender={bouquet.sender}
          musicId={bouquet.musicId}
          youtubeUrl={bouquet.youtubeUrl}
          photos={bouquet.photos}
          voiceNoteDataUrl={bouquet.voiceNoteDataUrl}
          tuckUnderBouquet
        />
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={handleCopy}
          className="btn-pill btn-pill-compact btn-pill-outline"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              LINK COPIED
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              COPY LINK
            </>
          )}
        </button>

        <Link href="/" className="btn-pill btn-pill-roomy btn-pill-primary">
          Create a bouquet for someone you love
        </Link>
      </div>
    </div>
  );
}
