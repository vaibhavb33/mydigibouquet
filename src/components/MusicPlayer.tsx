"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { MUSIC_TRACKS } from "@/data/bouquet-data";

export function MusicPlayer({
  trackId,
  compact = false,
}: {
  trackId: string;
  compact?: boolean;
}) {
  const track = MUSIC_TRACKS.find((t) => t.id === trackId) ?? MUSIC_TRACKS[0];
  const [playing, setPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);
  const stepRef = useRef(0);

  const stopAudio = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setPlaying(false);
  };

  const playNote = (freq: number, ctx: AudioContext) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type =
      track.id === "violin" || track.id === "saxophone"
        ? "triangle"
        : track.id === "digital"
        ? "sine"
        : "sine";

    osc.frequency.setValueAtTime(freq, ctx.currentTime);

    const now = ctx.currentTime;
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.055, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + track.tempoMs / 1000);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + track.tempoMs / 1000 + 0.05);
  };

  const startAudio = () => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") {
        void ctx.resume();
      }

      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
      }

      playNote(track.notes[stepRef.current % track.notes.length], ctx);
      stepRef.current += 1;

      timerRef.current = window.setInterval(() => {
        if (!audioCtxRef.current) return;
        const note = track.notes[stepRef.current % track.notes.length];
        playNote(note, audioCtxRef.current);
        stepRef.current += 1;
      }, track.tempoMs);

      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  };

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
      }
    };
  }, [trackId]);

  return (
    <button
      type="button"
      onClick={() => (playing ? stopAudio() : startAudio())}
      className={`inline-flex items-center gap-2 rounded-full border border-[#4a3629]/20 bg-[#fffaf2] text-[#3a2a1a] transition hover:border-[#467444] hover:text-[#467444] ${
        compact ? "px-3 py-1.5 text-[11px]" : "px-4 py-2 text-xs"
      } font-semibold uppercase tracking-[0.14em]`}
      aria-label={playing ? `Pause ${track.name} soundtrack` : `Play ${track.name} soundtrack`}
    >
      {playing ? (
        <Volume2 className="h-3.5 w-3.5 text-[#467444]" aria-hidden="true" />
      ) : (
        <VolumeX className="h-3.5 w-3.5 text-[#6d8164]" aria-hidden="true" />
      )}
      <span>{playing ? `${track.name} Playing` : `Play ${track.name}`}</span>
    </button>
  );
}
