"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  BookOpen,
  Film,
  Image as ImageIcon,
  Mail,
  MailOpen,
  Mic,
  Pause,
  Play,
  X,
} from "lucide-react";
import {
  ENVELOPE_OPTIONS,
  getEnvelopeById,
  MUSIC_TRACKS,
} from "@/data/bouquet-data";
import { MusicPlayer } from "./MusicPlayer";

export interface EnvelopeCardViewerProps {
  envelopeId?: string;
  recipient?: string;
  message?: string;
  sender?: string;
  musicId?: string;
  youtubeUrl?: string;
  photos?: string[];
  voiceNoteDataUrl?: string;
  tuckUnderBouquet?: boolean;
  onOpenChange?: (open: boolean) => void;
}

function extractYoutubeEmbedUrl(raw?: string): string | null {
  if (!raw) return null;
  try {
    const parsed = new URL(raw.trim());
    let videoId = "";
    if (parsed.hostname.includes("youtu.be")) {
      videoId = parsed.pathname.replace("/", "");
    } else if (parsed.hostname.includes("youtube.com")) {
      if (parsed.pathname.startsWith("/shorts/")) {
        videoId = parsed.pathname.replace("/shorts/", "");
      } else {
        videoId = parsed.searchParams.get("v") || "";
      }
    }
    const cleanId = videoId.replace(/[^a-zA-Z0-9_-]/g, "");
    return cleanId ? `https://www.youtube-nocookie.com/embed/${cleanId}` : null;
  } catch {
    return null;
  }
}

export function EnvelopeCardViewer({
  envelopeId = "",
  recipient = "",
  message = "",
  sender = "",
  musicId = "",
  youtubeUrl,
  photos = [],
  voiceNoteDataUrl,
  tuckUnderBouquet = false,
  onOpenChange,
}: EnvelopeCardViewerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [voicePlaying, setVoicePlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const cleanRecipient = recipient.trim();
  const cleanMessage = message.trim();
  const cleanSender = sender.trim();
  const embedUrl = extractYoutubeEmbedUrl(youtubeUrl);

  const hasText = Boolean(cleanRecipient || cleanMessage || cleanSender);
  const hasMedia = Boolean(
    (photos && photos.length > 0) || voiceNoteDataUrl || embedUrl
  );
  const chosenEnvelope = envelopeId
    ? ENVELOPE_OPTIONS.find((e) => e.id === envelopeId)
    : undefined;
  const hasMusic = Boolean(musicId && MUSIC_TRACKS.some((t) => t.id === musicId));
  const showEnvelopeStage = Boolean(chosenEnvelope || hasText || hasMedia);

  const envelope = chosenEnvelope ?? getEnvelopeById("signature-note");

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, [voiceNoteDataUrl]);

  const toggleEnvelope = (next: boolean) => {
    setIsOpen(next);
    onOpenChange?.(next);
  };

  const toggleVoiceNote = () => {
    if (!voiceNoteDataUrl) return;
    try {
      if (!audioRef.current) {
        const audio = new Audio(voiceNoteDataUrl);
        audio.onended = () => setVoicePlaying(false);
        audio.onerror = () => setVoicePlaying(false);
        audioRef.current = audio;
      }
      if (voicePlaying) {
        audioRef.current.pause();
        setVoicePlaying(false);
      } else {
        void audioRef.current.play().then(
          () => setVoicePlaying(true),
          () => setVoicePlaying(false)
        );
      }
    } catch {
      setVoicePlaying(false);
    }
  };

  // If the creator did not select an envelope, letter, music, or media, render nothing extra.
  if (!showEnvelopeStage && !hasMusic) {
    return null;
  }

  // If only music was selected (no envelope/letter/media), show only the Music control cleanly.
  if (!showEnvelopeStage && hasMusic) {
    return (
      <div className="relative z-30 mx-auto mt-5 flex justify-center">
        <MusicPlayer trackId={musicId} compact />
      </div>
    );
  }

  return (
    <div
      className={`relative z-30 mx-auto flex w-full max-w-md flex-col items-center ${
        tuckUnderBouquet ? "-mt-3 sm:-mt-5" : "mt-2"
      }`}
    >
      {/* Interactive Envelope */}
      {!isOpen ? (
        <button
          type="button"
          onClick={() => toggleEnvelope(true)}
          className="group relative flex w-[220px] aspect-[709/635] items-center justify-center focus:outline-none sm:w-[250px]"
          aria-label="Open envelope to read letter"
        >
          <Image
            src={envelope.closedSvg}
            alt={`${envelope.name} closed envelope`}
            width={709}
            height={635}
            className="h-full w-full object-contain drop-shadow-md transition-transform duration-300 group-hover:-translate-y-1"
          />
        </button>
      ) : (
        <div className="relative mt-2 flex min-h-[270px] w-[260px] items-end justify-center pt-8 sm:mt-4 sm:min-h-[310px] sm:w-[310px]">
          <Image
            src={envelope.openFrontSvg}
            alt="Open envelope back and top flap"
            width={709}
            height={635}
            className="pointer-events-none absolute bottom-0 z-0 h-auto w-[226px] sm:w-[256px]"
          />

          {/* Rising Lined Letter Preview positioned safely ABOVE front pocket flaps */}
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="animate-letter-rise relative z-10 mb-[74px] flex h-[170px] w-[184px] flex-col justify-between overflow-hidden rounded-lg border border-[#4a3629]/15 bg-[#fffcf6] px-3.5 pt-3 pb-[46px] text-left shadow-lg transition-transform duration-300 hover:-translate-y-1 sm:mb-[86px] sm:h-[192px] sm:w-[208px] sm:px-4 sm:pt-3.5 sm:pb-[54px]"
            style={{
              backgroundImage: "url(/paper/paper.svg)",
              backgroundSize: "cover",
            }}
            aria-label="Open full letter modal"
          >
            <div className="min-w-0">
              {cleanRecipient && (
                <p className="font-handwriting text-base font-semibold text-[#3a2a1a] truncate sm:text-lg">
                  {cleanRecipient}
                </p>
              )}
              {cleanMessage && (
                <p className="mt-1 font-handwriting text-xs leading-snug text-[#4a3629] line-clamp-3 sm:text-sm">
                  {cleanMessage}
                </p>
              )}
              {!cleanRecipient && !cleanMessage && !cleanSender && hasMedia && (
                <p className="font-handwriting text-sm text-[#4a3629]/80">
                  Tap to view attached memories
                </p>
              )}
            </div>
            {cleanSender && (
              <p className="font-handwriting text-right text-sm font-semibold text-[#467444] truncate sm:text-base">
                — {cleanSender}
              </p>
            )}
          </button>

          <Image
            src={envelope.openBackSvg}
            alt="Open envelope front pocket"
            width={709}
            height={635}
            className="pointer-events-none absolute bottom-0 z-20 h-auto w-[226px] sm:w-[256px]"
          />
        </div>
      )}

      {/* Controls */}
      <div className="relative z-30 mt-5 flex flex-wrap items-center justify-center gap-2.5">
        <button
          type="button"
          onClick={() => toggleEnvelope(!isOpen)}
          className="btn-pill btn-pill-compact btn-pill-primary"
        >
          {isOpen ? (
            <>
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              Close envelope
            </>
          ) : (
            <>
              <MailOpen className="h-3.5 w-3.5" aria-hidden="true" />
              Open envelope
            </>
          )}
        </button>

        {isOpen && (hasText || hasMedia) && (
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="btn-pill btn-pill-compact btn-pill-outline"
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            Read full letter
          </button>
        )}

        {voiceNoteDataUrl && (
          <button
            type="button"
            onClick={toggleVoiceNote}
            className="btn-pill btn-pill-compact btn-pill-outline"
          >
            {voicePlaying ? (
              <>
                <Pause className="h-3.5 w-3.5 text-[#467444]" aria-hidden="true" />
                Pause voice note
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 text-[#467444]" aria-hidden="true" />
                Play voice note
              </>
            )}
          </button>
        )}

        {hasMusic && <MusicPlayer trackId={musicId} compact />}
      </div>

      {/* Full Letter Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="full-letter-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
        >
          <div className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-[#4a3629]/20 bg-[#fffaf2] p-6 text-left shadow-2xl sm:p-8">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              aria-label="Close letter"
              className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#4a3629]/15 bg-white text-[#3a2a1a] hover:bg-[#edede9]"
            >
              <X className="h-4 w-4" />
            </button>

            <h2
              id="full-letter-title"
              className="font-display text-2xl font-semibold text-[#3a2a1a]"
            >
              Your Note
            </h2>

            {hasText && (
              <div
                className="mt-4 rounded-2xl border border-[#4a3629]/15 bg-[#fffcf6] p-6 shadow-inner"
                style={{
                  backgroundImage: "url(/paper/paper.svg)",
                  backgroundSize: "cover",
                }}
              >
                {cleanRecipient && (
                  <p className="font-handwriting text-2xl font-semibold text-[#3a2a1a]">
                    {cleanRecipient}
                  </p>
                )}
                {cleanMessage && (
                  <p className="mt-4 whitespace-pre-line font-handwriting text-xl leading-relaxed text-[#3a2a1a]">
                    {cleanMessage}
                  </p>
                )}
                {cleanSender && (
                  <p className="mt-6 text-right font-handwriting text-2xl font-semibold text-[#467444]">
                    — {cleanSender}
                  </p>
                )}
              </div>
            )}

            {photos.length > 0 && (
              <div className="mt-6">
                <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#6d8164]">
                  <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  Photo Memories
                </h3>
                <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {photos.map((photo, idx) => (
                    <div
                      key={idx}
                      className="overflow-hidden rounded-xl border border-[#4a3629]/15 bg-white p-1.5 shadow-sm"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={photo}
                        alt={`Shared photo memory ${idx + 1}`}
                        className="h-28 w-full rounded-lg object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {voiceNoteDataUrl && (
              <div className="mt-6">
                <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#6d8164]">
                  <Mic className="h-3.5 w-3.5" aria-hidden="true" />
                  Personal Voice Note
                </h3>
                <audio
                  controls
                  preload="metadata"
                  playsInline
                  src={voiceNoteDataUrl}
                  className="mt-2 w-full"
                />
              </div>
            )}

            {embedUrl && (
              <div className="mt-6">
                <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#6d8164]">
                  <Film className="h-3.5 w-3.5" aria-hidden="true" />
                  Attached Video
                </h3>
                <div className="mt-2 aspect-video overflow-hidden rounded-2xl border border-[#4a3629]/15">
                  <iframe
                    src={embedUrl}
                    title="Attached YouTube memory"
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
