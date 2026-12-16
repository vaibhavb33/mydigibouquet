"use client";

const CANDIDATE_MIME_TYPES = [
  "audio/mp4",
  "audio/webm;codecs=opus",
  "audio/webm",
  "audio/ogg;codecs=opus",
  "audio/aac",
];

export function pickSupportedAudioMimeType(): string | undefined {
  if (typeof MediaRecorder === "undefined" || !MediaRecorder.isTypeSupported) {
    return undefined;
  }
  for (const mime of CANDIDATE_MIME_TYPES) {
    try {
      if (MediaRecorder.isTypeSupported(mime)) {
        return mime;
      }
    } catch {
      // Ignore probe error
    }
  }
  return undefined;
}

export async function startAudioRecorder({
  onRecorded,
  onError,
}: {
  onRecorded: (dataUrl: string) => void;
  onError: (message: string) => void;
}): Promise<{ recorder: MediaRecorder; stop: () => void } | null> {
  if (
    typeof navigator === "undefined" ||
    !navigator.mediaDevices?.getUserMedia ||
    typeof MediaRecorder === "undefined"
  ) {
    onError("Voice recording is not supported in this browser.");
    return null;
  }

  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const preferredMime = pickSupportedAudioMimeType();
    const recorder = preferredMime
      ? new MediaRecorder(stream, { mimeType: preferredMime })
      : new MediaRecorder(stream);

    const chunks: Blob[] = [];
    recorder.ondataavailable = (ev) => {
      if (ev.data && ev.data.size > 0) {
        chunks.push(ev.data);
      }
    };

    recorder.onerror = () => {
      stream.getTracks().forEach((t) => t.stop());
      onError("Unable to record audio on this device.");
    };

    recorder.onstop = () => {
      stream.getTracks().forEach((t) => t.stop());
      if (chunks.length === 0) {
        onError("No audio was captured. Please hold record for a moment and try again.");
        return;
      }

      const detectedType =
        chunks[0]?.type || recorder.mimeType || preferredMime || "audio/mp4";
      const blob = new Blob(chunks, { type: detectedType });
      if (blob.size > 3.5 * 1024 * 1024) {
        onError("Voice note is too long (max ~3.5 MB). Please record a shorter clip.");
        return;
      }

      const reader = new FileReader();
      reader.onerror = () => onError("Could not process recorded voice note.");
      reader.onload = () => {
        onRecorded(String(reader.result || ""));
      };
      reader.readAsDataURL(blob);
    };

    recorder.start(250);
    return {
      recorder,
      stop: () => {
        if (recorder.state !== "inactive") {
          try {
            recorder.requestData();
          } catch {
            // Some browsers throw if called right before stop
          }
          recorder.stop();
        }
      },
    };
  } catch {
    onError("Microphone permission was denied or unavailable.");
    return null;
  }
}
