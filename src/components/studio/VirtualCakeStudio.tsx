"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import QRCode from "qrcode";
import { Check, Copy, Download, Flame, QrCode, Share2, Sparkles, X } from "lucide-react";
import { ENVELOPE_OPTIONS, MUSIC_TRACKS, VIRTUAL_CAKES } from "@/data/bouquet-data";
import { EnvelopeCardViewer } from "@/components/EnvelopeCardViewer";
import { MusicPlayer } from "@/components/MusicPlayer";

type CakeStep = 1 | 2 | 3 | 4 | 5;

const CAKE_STEPS = [
  { step: 1 as CakeStep, label: "Choose Cake", shortLabel: "Cake" },
  { step: 2 as CakeStep, label: "Candles", shortLabel: "Candles" },
  { step: 3 as CakeStep, label: "Preview", shortLabel: "Preview" },
  { step: 4 as CakeStep, label: "Card", shortLabel: "Card" },
  { step: 5 as CakeStep, label: "Share", shortLabel: "Share" },
];

export function VirtualCakeStudio() {
  const searchParams = useSearchParams();
  const initialCake = searchParams.get("cake") || "strawberry-cream";

  const [step, setStep] = useState<CakeStep>(1);
  const [cakeId, setCakeId] = useState(
    VIRTUAL_CAKES.some((c) => c.id === initialCake)
      ? initialCake
      : "strawberry-cream"
  );
  const [candleCount, setCandleCount] = useState(5);
  const [candlesLit, setCandlesLit] = useState(true);
  const [envelopeId, setEnvelopeId] = useState("birthday");
  const [musicId, setMusicId] = useState("glow");
  const [recipient, setRecipient] = useState("");
  const [message, setMessage] = useState("");
  const [sender, setSender] = useState("");

  const [creating, setCreating] = useState(false);
  const [shareUrl, setShareUrl] = useState("");
  const [networkShareUrl, setNetworkShareUrl] = useState("");
  const [sharePath, setSharePath] = useState("");
  const [shareError, setShareError] = useState("");
  const [qrDataUrl, setQrDataUrl] = useState("");
  const [qrOpen, setQrOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copiedLan, setCopiedLan] = useState(false);

  const activeCake =
    VIRTUAL_CAKES.find((c) => c.id === cakeId) ?? VIRTUAL_CAKES[0];

  const handleCreateCakeLink = async () => {
    setShareError("");
    setCreating(true);
    try {
      const res = await fetch("/api/creations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "cake",
          cakeId,
          candleCount,
          envelopeId,
          musicId,
          recipient: recipient || "Happy Birthday!",
          message:
            message ||
            "Make a wish and blow out the candles—wishing you a bright year ahead!",
          sender: sender || "Warmest Wishes",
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
        setNetworkShareUrl(typeof data.networkUrl === "string" ? data.networkUrl : "");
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
          // Ignore QR failure; link still displays
        }
      }
    } catch {
      setShareError("Network error while creating cake link.");
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-3 pb-12 sm:px-6 sm:pb-16">
      {/* 5-step Cake Stepper */}
      <nav aria-label="Virtual Cake Steps" className="mx-auto max-w-2xl px-1 py-4 sm:px-2 sm:py-6">
        <ol className="flex items-center justify-between gap-1 sm:gap-2">
          {CAKE_STEPS.map((s, idx) => {
            const active = s.step === step;
            const done = s.step < step;
            return (
              <li key={s.step} className="flex flex-1 items-center">
                <button
                  type="button"
                  onClick={() => setStep(s.step)}
                  className="flex flex-1 flex-col items-center gap-1 text-center"
                >
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-bold sm:h-8 sm:w-8 sm:text-xs ${
                      active
                        ? "bg-[#467444] text-white ring-4 ring-[#467444]/15"
                        : done
                        ? "bg-[#5f855d] text-white"
                        : "bg-[#c2d5bf] text-[#567653]"
                    }`}
                  >
                    {done ? <Check className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" /> : s.step}
                  </span>
                  <span
                    className={`text-[9px] uppercase tracking-[0.1em] sm:text-[11px] sm:tracking-[0.14em] ${
                      active ? "font-bold text-[#3d673c]" : "text-[#567653]"
                    }`}
                  >
                    <span className="sm:hidden">{s.shortLabel}</span>
                    <span className="hidden sm:inline">{s.label}</span>
                  </span>
                </button>
                {idx < CAKE_STEPS.length - 1 && (
                  <div
                    aria-hidden="true"
                    className={`-mt-4 h-[2px] flex-1 sm:-mt-5 ${
                      done ? "bg-[#5f855d]" : "bg-[#97b894]/60"
                    }`}
                  />
                )}
              </li>
            );
          })}
        </ol>
      </nav>

      <div className="surface-card rounded-3xl p-4 sm:p-10">
        {step === 1 && (
          <div>
            <div className="text-center">
              <h1 className="font-display text-3xl font-semibold text-[#1f1a17] sm:text-4xl">
                Choose your birthday cake
              </h1>
              <p className="mt-1.5 text-xs text-[#4a3629]/80 sm:mt-2 sm:text-sm">
                Select one of five artisan cake flavors to anchor your celebration.
              </p>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-4 lg:grid-cols-5">
              {VIRTUAL_CAKES.map((cake) => {
                const selected = cake.id === cakeId;
                return (
                  <button
                    key={cake.id}
                    type="button"
                    onClick={() => setCakeId(cake.id)}
                    className={`rounded-2xl border p-3 text-center transition sm:p-4 ${
                      selected
                        ? "border-[#467444] bg-[#f4f8f2] ring-2 ring-[#467444]/20"
                        : "border-[#4a3629]/12 bg-[#fffcf6]"
                    }`}
                  >
                    <Image
                      src={cake.image}
                      alt={cake.name}
                      width={150}
                      height={140}
                      className="mx-auto h-24 w-auto object-contain sm:h-32"
                    />
                    <span className="mt-2.5 block font-display text-lg font-semibold text-[#1f1a17] sm:mt-3 sm:text-xl">
                      {cake.name}
                    </span>
                    <span className="mt-1 block text-[11px] text-[#4a3629]/75 line-clamp-2">
                      {cake.flavor}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="mt-6 flex justify-end border-t border-[#4a3629]/10 pt-5 sm:mt-8 sm:pt-6">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="btn-pill btn-pill-roomy btn-pill-primary w-full sm:w-auto"
              >
                Next: Add Candles
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="text-center">
            <h1 className="font-display text-3xl font-semibold text-[#1f1a17] sm:text-4xl">
              Set the candles
            </h1>
            <p className="mt-2 text-sm text-[#4a3629]/80">
              Choose between 1 and 12 glowing candles on top of your{" "}
              {activeCake.name}.
            </p>

            <div className="mx-auto mt-8 flex max-w-xs flex-col items-center pt-8">
              <div className="relative z-10 -mb-6 flex items-end justify-center gap-2.5">
                {Array.from({ length: candleCount }).map((_, idx) => (
                  <div key={idx} className="flex flex-col items-center">
                    <span className="animate-flame mb-0.5 inline-block h-4 w-2.5 rounded-full bg-gradient-to-t from-[#fda10d] via-[#ffd166] to-white shadow-[0_0_10px_#fda10d]" />
                    <span className="h-8 w-2 rounded-sm bg-gradient-to-b from-[#fff3d6] to-[#d8674d]" />
                  </div>
                ))}
              </div>
              <Image
                src={activeCake.image}
                alt={activeCake.name}
                width={260}
                height={220}
                className="h-52 w-auto object-contain"
              />
            </div>

            <div className="mx-auto mt-6 max-w-xs">
              <label
                htmlFor="candle-range"
                className="text-xs font-bold uppercase tracking-[0.18em] text-[#467444]"
              >
                {candleCount} {candleCount === 1 ? "Candle" : "Candles"}
              </label>
              <input
                id="candle-range"
                type="range"
                min={1}
                max={12}
                value={candleCount}
                onChange={(e) => setCandleCount(Number(e.target.value))}
                className="mt-2 w-full accent-[#467444]"
              />
            </div>

            <div className="mt-8 flex justify-between border-t border-[#4a3629]/10 pt-6">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="btn-pill btn-pill-roomy btn-pill-outline"
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="btn-pill btn-pill-roomy btn-pill-primary"
              >
                Next: Preview Cake
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="text-center">
            <h1 className="font-display text-3xl font-semibold text-[#1f1a17] sm:text-4xl">
              Preview &amp; test the candles
            </h1>
            <p className="mt-2 text-sm text-[#4a3629]/80">
              Try blowing out the candles just like your recipient will.
            </p>

            <div className="mx-auto mt-8 flex max-w-xs flex-col items-center pt-8">
              <div className="relative z-10 -mb-6 flex items-end justify-center gap-2.5">
                {Array.from({ length: candleCount }).map((_, idx) => (
                  <div key={idx} className="flex flex-col items-center">
                    {candlesLit ? (
                      <span className="animate-flame mb-0.5 inline-block h-4 w-2.5 rounded-full bg-gradient-to-t from-[#fda10d] via-[#ffd166] to-white shadow-[0_0_10px_#fda10d]" />
                    ) : (
                      <span className="mb-0.5 inline-block h-4 w-1 rounded-full bg-gray-400/50" />
                    )}
                    <span className="h-8 w-2 rounded-sm bg-gradient-to-b from-[#fff3d6] to-[#d8674d]" />
                  </div>
                ))}
              </div>
              <Image
                src={activeCake.image}
                alt={activeCake.name}
                width={260}
                height={220}
                className="h-52 w-auto object-contain"
              />
            </div>

            <button
              type="button"
              onClick={() => setCandlesLit((prev) => !prev)}
              className="mt-5 btn-pill btn-pill-compact btn-pill-primary-gold"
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

            <div className="mt-8 flex justify-between border-t border-[#4a3629]/10 pt-6">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="btn-pill btn-pill-roomy btn-pill-outline"
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => setStep(4)}
                className="btn-pill btn-pill-roomy btn-pill-primary"
              >
                Next: Write Card
              </button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div>
            <div className="text-center">
              <h1 className="font-display text-3xl font-semibold text-[#1f1a17] sm:text-4xl">
                Write your birthday card
              </h1>
            </div>

            <div className="mt-8 grid gap-8 lg:grid-cols-2">
              <div className="space-y-5">
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#6d8164]">
                    Envelope Style
                  </h2>
                  <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {ENVELOPE_OPTIONS.map((env) => (
                      <button
                        key={env.id}
                        type="button"
                        onClick={() => setEnvelopeId(env.id)}
                        className={`rounded-xl border p-2.5 text-center ${
                          envelopeId === env.id
                            ? "border-[#467444] bg-[#f4f8f2]"
                            : "border-[#4a3629]/12 bg-[#fffcf6]"
                        }`}
                      >
                        <Image
                          src={env.closedSvg}
                          alt={env.name}
                          width={54}
                          height={40}
                          className="mx-auto h-10 w-12 object-contain"
                        />
                        <span className="mt-1 block text-[11px] font-semibold">
                          {env.name}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#6d8164]">
                      Music Track
                    </h2>
                    <MusicPlayer trackId={musicId} compact />
                  </div>
                  <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {MUSIC_TRACKS.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setMusicId(t.id)}
                        className={`min-h-[42px] rounded-xl border px-3 py-2 text-xs font-semibold ${
                          musicId === t.id
                            ? "border-[#467444] bg-[#f4f8f2] text-[#467444]"
                            : "border-[#4a3629]/12 bg-[#fffcf6]"
                        }`}
                      >
                        {t.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-[0.18em] text-[#6d8164]">
                    Recipient
                  </label>
                  <input
                    type="text"
                    value={recipient}
                    onChange={(e) => setRecipient(e.target.value)}
                    placeholder="Happy Birthday!"
                    className="mt-1 w-full rounded-xl border border-[#4a3629]/20 bg-white px-3.5 py-2.5 text-base sm:text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-[0.18em] text-[#6d8164]">
                    Birthday Wish
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Make a wish and blow out the candles!"
                    className="mt-1 w-full rounded-xl border border-[#4a3629]/20 bg-white px-3.5 py-2.5 text-base sm:text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-[0.18em] text-[#6d8164]">
                    Sender
                  </label>
                  <input
                    type="text"
                    value={sender}
                    onChange={(e) => setSender(e.target.value)}
                    placeholder="Warmest Wishes"
                    className="mt-1 w-full rounded-xl border border-[#4a3629]/20 bg-white px-3.5 py-2.5 text-base sm:text-sm"
                  />
                </div>
              </div>
            </div>

            <div className="mt-8 flex justify-between border-t border-[#4a3629]/10 pt-6">
              <button
                type="button"
                onClick={() => setStep(3)}
                className="btn-pill btn-pill-roomy btn-pill-outline"
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => setStep(5)}
                className="btn-pill btn-pill-roomy btn-pill-primary"
              >
                Next: Share Cake
              </button>
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="text-center">
            <h1 className="font-display text-3xl font-semibold text-[#1f1a17] sm:text-4xl">
              Your Virtual Cake is ready
            </h1>
            <div className="mx-auto mt-6 flex max-w-xs flex-col items-center pt-6">
              <div className="relative z-10 -mb-6 flex items-end justify-center gap-2.5">
                {Array.from({ length: candleCount }).map((_, idx) => (
                  <div key={idx} className="flex flex-col items-center">
                    <span className="animate-flame mb-0.5 inline-block h-4 w-2.5 rounded-full bg-gradient-to-t from-[#fda10d] via-[#ffd166] to-white shadow-[0_0_10px_#fda10d]" />
                    <span className="h-8 w-2 rounded-sm bg-gradient-to-b from-[#fff3d6] to-[#d8674d]" />
                  </div>
                ))}
              </div>
              <Image
                src={activeCake.image}
                alt={activeCake.name}
                width={250}
                height={210}
                className="h-48 w-auto object-contain"
              />
            </div>

            <EnvelopeCardViewer
              envelopeId={envelopeId}
              recipient={recipient || "Happy Birthday!"}
              message={
                message ||
                "Make a wish and blow out the candles—wishing you a joyful year ahead!"
              }
              sender={sender || "Warmest Wishes"}
              musicId={musicId}
            />

            <div className="mx-auto mt-8 max-w-lg rounded-2xl border border-[#4a3629]/12 bg-[#fffcf6] p-5">
              <div className="hidden sm:block">
                <button
                  type="button"
                  onClick={handleCreateCakeLink}
                  disabled={creating}
                  className="btn-pill btn-pill-roomy btn-pill-primary"
                >
                  <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {creating ? "Generating Link..." : "Create Cake Share Link"}
                </button>
              </div>

              {shareError && (
                <p className="mt-3 text-xs font-medium text-[#c74f3a]">
                  {shareError}
                </p>
              )}

              {shareUrl && (
                <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                  <input
                    type="text"
                    readOnly
                    value={shareUrl}
                    className="flex-1 rounded-xl border border-[#4a3629]/20 bg-white px-3.5 py-2 text-sm"
                  />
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
                    QR
                  </button>
                </div>
              )}

              {shareUrl && (
                <div className="mt-3 space-y-3">
                  <Link
                    href={sharePath || shareUrl.replace(/^https?:\/\/[^/]+/, "")}
                    className="text-xs font-semibold uppercase tracking-[0.16em] text-[#467444] underline"
                  >
                    Open recipient view &rarr;
                  </Link>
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
                  {creating ? "Generating Link..." : "Create Cake Share Link"}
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
          </div>
        )}
      </div>

      {qrOpen && qrDataUrl && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        >
          <div className="relative w-full max-w-sm rounded-3xl bg-[#fffaf2] p-6 text-center shadow-2xl">
            <button
              type="button"
              onClick={() => setQrOpen(false)}
              aria-label="Close QR modal"
              className="absolute top-4 right-4 rounded-full border p-1.5"
            >
              <X className="h-4 w-4" />
            </button>
            <h2 className="font-display text-2xl font-semibold">Cake QR Code</h2>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={qrDataUrl}
              alt="Virtual cake QR code"
              className="mx-auto mt-4 h-48 w-48"
            />
            <a
              href={qrDataUrl}
              download="virtual-cake-qr.png"
              className="mt-4 btn-pill btn-pill-compact btn-pill-primary"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download QR
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
