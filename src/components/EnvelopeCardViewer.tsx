"use client";

import { useState } from "react";
import Image from "next/image";
import { BookOpen, Mail, MailOpen, X, Image as ImageIcon, Film, Mic } from "lucide-react";
import { getEnvelopeById } from "@/data/bouquet-data";
import { MusicPlayer } from "./MusicPlayer";

export interface EnvelopeCardViewerProps {
  envelopeId: string;
  recipient: string;
  message: string;
  sender: string;
  musicId?: string;
  youtubeUrl?: string;
  photos?: string[];
  voiceNoteDataUrl?: string;
  tuckUnderBouquet?: boolean;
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
  envelopeId,
  recipient,
  message,
  sender,
  musicId = "melancholy",
  youtubeUrl,
  photos = [],
  voiceNoteDataUrl,
  tuckUnderBouquet = false,
}: EnvelopeCardViewerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const envelope = getEnvelopeById(envelopeId);
  const embedUrl = extractYoutubeEmbedUrl(youtubeUrl);

  return (
    <div
      className={`relative z-30 mx-auto flex w-full max-w-md flex-col items-center ${
        tuckUnderBouquet ? "-mt-8 sm:-mt-10" : "mt-2"
      }`}
    >
      {/* Interactive Envelope */}
      <div
        className={`relative flex items-end justify-center ${
          isOpen
            ? "mt-3 h-[215px] w-[268px] sm:mt-4 sm:h-[260px] sm:w-[330px]"
            : "h-[160px] w-[268px] sm:h-[185px] sm:w-[330px]"
        }`}
      >
        {!isOpen ? (
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="group relative flex h-full w-full items-center justify-center focus:outline-none"
            aria-label="Open envelope to read letter"
          >
            <Image
              src={envelope.closedSvg}
              alt={`${envelope.name} closed envelope`}
              width={290}
              height={210}
              className="h-auto w-[230px] transition-transform duration-300 group-hover:-translate-y-1 drop-shadow-md sm:w-[260px]"
            />
          </button>
        ) : (
          <div className="relative flex h-full w-full items-end justify-center">
            <Image
              src={envelope.openFrontSvg}
              alt="Open envelope back and top flap"
              width={290}
              height={230}
              className="pointer-events-none absolute bottom-0 z-0 h-auto w-[230px] sm:w-[260px]"
            />

            {/* Rising Lined Letter Preview */}
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="relative z-10 mb-12 flex h-[155px] w-[188px] flex-col justify-between overflow-hidden rounded-lg border border-[#4a3629]/15 bg-[#fffcf6] p-3.5 text-left shadow-lg transition-transform duration-300 hover:-translate-y-1 sm:mb-14 sm:h-[175px] sm:w-[210px] sm:p-4"
              style={{
                backgroundImage: "url(/paper/paper.svg)",
                backgroundSize: "cover",
              }}
              aria-label="Open full letter modal"
            >
              <div>
                <p className="font-handwriting text-base font-semibold text-[#3a2a1a] truncate sm:text-lg">
                  {recipient || "Beloved,"}
                </p>
                <p className="mt-1 font-handwriting text-xs leading-snug text-[#4a3629] line-clamp-4 sm:text-sm">
                  {message || "Sending you everlasting digital blooms."}
                </p>
              </div>
              <p className="font-handwriting text-right text-sm font-semibold text-[#467444] truncate sm:text-base">
                {sender || "Secret Admirer"}
              </p>
            </button>

            <Image
              src={envelope.openBackSvg}
              alt="Open envelope front pocket"
              width={290}
              height={230}
              className="pointer-events-none absolute bottom-0 z-20 h-auto w-[230px] sm:w-[260px]"
            />
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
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

        {isOpen && (
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="btn-pill btn-pill-compact btn-pill-outline"
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            Read full letter
          </button>
        )}

        <MusicPlayer trackId={musicId} compact />
      </div>

      {/* Full Letter Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="full-letter-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
        >
          <div className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-[#4a3629]/20 bg-[#fffaf2] p-6 shadow-2xl sm:p-8">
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
              Your Letter
            </h2>

            <div
              className="mt-4 rounded-2xl border border-[#4a3629]/15 bg-[#fffcf6] p-6 shadow-inner"
              style={{
                backgroundImage: "url(/paper/paper.svg)",
                backgroundSize: "cover",
              }}
            >
              <p className="font-handwriting text-2xl font-semibold text-[#3a2a1a]">
                {recipient || "Beloved,"}
              </p>
              <p className="mt-4 whitespace-pre-line font-handwriting text-xl leading-relaxed text-[#3a2a1a]">
                {message}
              </p>
              <p className="mt-6 text-right font-handwriting text-2xl font-semibold text-[#467444]">
                — {sender || "Secret Admirer"}
              </p>
            </div>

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
                <audio controls src={voiceNoteDataUrl} className="mt-2 w-full" />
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
