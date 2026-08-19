"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  chunkTextForTts,
  fetchGoogleTtsAudio,
  speakWithBrowser,
  stopSpeaking,
} from "@/lib/speech-synthesis";

export function useSpeakText() {
  const [speaking, setSpeaking] = useState(false);
  const abortRef = useRef(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const blobUrlsRef = useRef<string[]>([]);

  useEffect(() => {
    const load = () => window.speechSynthesis.getVoices();
    load();
    window.speechSynthesis.onvoiceschanged = load;
    return () => {
      window.speechSynthesis.onvoiceschanged = null;
      abortRef.current = true;
      audioRef.current?.pause();
      stopSpeaking();
      blobUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  const revokeBlobs = () => {
    blobUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    blobUrlsRef.current = [];
  };

  const stop = useCallback(() => {
    abortRef.current = true;
    audioRef.current?.pause();
    audioRef.current = null;
    stopSpeaking();
    revokeBlobs();
    setSpeaking(false);
  }, []);

  const speak = useCallback(async (text: string, langCode: string) => {
    if (!text.trim()) return;

    stop();
    abortRef.current = false;

    const chunks = chunkTextForTts(text);
    let played = false;

    try {
      for (const chunk of chunks) {
        if (abortRef.current) break;

        const blobUrl = await fetchGoogleTtsAudio(chunk, langCode);
        if (abortRef.current) {
          URL.revokeObjectURL(blobUrl);
          break;
        }

        blobUrlsRef.current.push(blobUrl);

        await new Promise<void>((resolve, reject) => {
          const audio = new Audio(blobUrl);
          audioRef.current = audio;

          audio.onplay = () => {
            played = true;
            setSpeaking(true);
          };
          audio.onended = () => resolve();
          audio.onerror = () => reject(new Error("Playback failed"));

          audio.play().catch(reject);
        });
      }

      if (!played && !abortRef.current) {
        await speakWithBrowser(text, langCode, {
          onStart: () => setSpeaking(true),
        });
      }
    } catch {
      if (!abortRef.current) {
        await speakWithBrowser(text, langCode, {
          onStart: () => setSpeaking(true),
        });
      } else {
        throw new Error("Could not play audio");
      }
    } finally {
      revokeBlobs();
      audioRef.current = null;
      if (!abortRef.current) setSpeaking(false);
      if (abortRef.current) throw new Error("aborted");
    }
  }, [stop]);

  return { speak, stop, speaking };
}
