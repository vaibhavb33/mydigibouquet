"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Copy, Lock } from "lucide-react";
import { BouquetCanvas } from "@/components/BouquetCanvas";
import { CakeWishStage } from "@/components/cake/CakeWishStage";
import { EnvelopeCardViewer } from "@/components/EnvelopeCardViewer";
import { ShareRevealStage } from "@/components/ShareRevealStage";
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
  const [envelopeOpened, setEnvelopeOpened] = useState(false);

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
      <ShareRevealStage opened={false}>
        {() => (
          <div className="mx-auto max-w-md px-4 py-14 text-center">
            <div className="surface-card rounded-3xl p-8 text-[#1f1a17]">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#467444]/10 text-[#467444]">
                <Lock className="h-5 w-5" aria-hidden="true" />
              </div>
              <h1 className="mt-4 font-display text-3xl font-semibold text-[#1f1a17]">
                Private MyDigibouquet
              </h1>
              <p className="mt-2 text-sm text-[#4a3629]/80">
                <strong>{initialSender}</strong> sent a protected surprise to{" "}
                <strong>{initialRecipient}</strong>. Enter the PIN to reveal it.
              </p>

              <form onSubmit={handleUnlock} className="mt-6 space-y-3">
                <input
                  type="password"
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  placeholder="Enter PIN"
                  aria-label="Privacy PIN"
                  className="w-full rounded-xl border border-[#4a3629]/20 bg-white px-4 py-2.5 text-center text-sm tracking-widest text-[#1f1a17] focus:border-[#467444] focus:outline-none"
                />
                {pinError && <p className="text-xs text-[#c74f3a]">{pinError}</p>}
                <button
                  type="submit"
                  disabled={unlocking || !pinInput.trim()}
                  className="btn-pill btn-pill-roomy btn-pill-primary w-full"
                >
                  {unlocking ? "Unlocking..." : "Unlock Keepsake"}
                </button>
              </form>
            </div>
          </div>
        )}
      </ShareRevealStage>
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

    return (
      <ShareRevealStage opened={envelopeOpened}>
        {({ isNight }) => (
          <div className="mx-auto max-w-3xl px-4 pt-3 pb-12 text-center sm:px-6">
            <p
              className={`text-[11px] font-bold uppercase tracking-[0.22em] transition-colors duration-700 ${
                isNight ? "text-[#fde68a]" : "text-[#6d8164]"
              }`}
            >
              {cakeItem.sender && cakeItem.recipient
                ? `FROM ${cakeItem.sender} TO ${cakeItem.recipient}`
                : cakeItem.recipient
                ? `FOR ${cakeItem.recipient}`
                : cakeItem.sender
                ? `FROM ${cakeItem.sender}`
                : "A VIRTUAL BIRTHDAY CAKE SURPRISE"}
            </p>
            <h1
              className={`mt-2 font-script text-4xl transition-colors duration-700 sm:text-5xl ${
                isNight ? "text-[#fff8ef]" : "text-[#1f1a17]"
              }`}
            >
              Send a Virtual Birthday Cake for someone special
            </h1>

            <div className="surface-card mt-7 rounded-[2rem] p-5 text-[#1f1a17] shadow-2xl sm:p-10">
              <CakeWishStage
                cakeId={cakeItem.cakeId}
                candleType={cakeItem.candleType}
                candleStyle={cakeItem.candleStyle}
                candleColor={cakeItem.candleColor}
                candleCount={cakeItem.candleCount}
                candleDigits={cakeItem.candleDigits}
                size="md"
              />

              <div className="mt-6">
                <EnvelopeCardViewer
                  envelopeId={cakeItem.envelopeId}
                  recipient={cakeItem.recipient}
                  message={cakeItem.message}
                  sender={cakeItem.sender}
                  musicId={cakeItem.musicId}
                  youtubeUrl={cakeItem.youtubeUrl}
                  photos={cakeItem.photos}
                  voiceNoteDataUrl={cakeItem.voiceNoteDataUrl}
                  onOpenChange={setEnvelopeOpened}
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
                href="/virtual-cake/create/cake"
                className="btn-pill btn-pill-roomy btn-pill-primary"
              >
                Send a cake for someone you love
              </Link>
            </div>
          </div>
        )}
      </ShareRevealStage>
    );
  }

  const bouquet: SavedBouquet = creation;

  return (
    <ShareRevealStage opened={envelopeOpened}>
      {({ isNight }) => (
        <div className="mx-auto max-w-3xl px-4 pt-3 pb-12 text-center sm:px-6">
          <p
            className={`text-[11px] font-bold uppercase tracking-[0.22em] transition-colors duration-700 ${
              isNight ? "text-[#fde68a]" : "text-[#6d8164]"
            }`}
          >
            {bouquet.sender && bouquet.recipient
              ? `FROM ${bouquet.sender} TO ${bouquet.recipient}`
              : bouquet.recipient
              ? `FOR ${bouquet.recipient}`
              : bouquet.sender
              ? `FROM ${bouquet.sender}`
              : "A MYDIGIBOUQUET SURPRISE"}
          </p>
          <h1
            className={`mt-2 font-script text-4xl transition-colors duration-700 sm:text-5xl ${
              isNight ? "text-[#fff8ef]" : "text-[#1f1a17]"
            }`}
          >
            Send a Digibouquet for someone special
          </h1>

          <div
            className={`mt-7 rounded-[2rem] border p-6 shadow-2xl transition-all duration-1000 sm:p-10 ${
              isNight
                ? "border-white/15 bg-[#fffcf6]/95 text-[#1f1a17]"
                : "surface-card text-[#1f1a17]"
            }`}
          >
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
              onOpenChange={setEnvelopeOpened}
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
      )}
    </ShareRevealStage>
  );
}
