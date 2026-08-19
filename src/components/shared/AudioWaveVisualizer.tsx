"use client";

import { useEffect, useRef, useState } from "react";

interface AudioWaveVisualizerProps {
  active: boolean;
  barCount?: number;
  className?: string;
}

export function AudioWaveVisualizer({
  active,
  barCount = 16,
  className = "",
}: AudioWaveVisualizerProps) {
  const [levels, setLevels] = useState<number[]>(() =>
    Array.from({ length: barCount }, () => 0.15)
  );
  const rafRef = useRef<number | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    if (!active) {
      setLevels(Array.from({ length: barCount }, () => 0.15));
      return;
    }

    let cancelled = false;

    async function start() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }

        streamRef.current = stream;
        const ctx = new AudioContext();
        ctxRef.current = ctx;

        const source = ctx.createMediaStreamSource(stream);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 256;
        analyser.smoothingTimeConstant = 0.75;
        analyser.minDecibels = -90;
        analyser.maxDecibels = -10;
        source.connect(analyser);

        const data = new Uint8Array(analyser.frequencyBinCount);

        const tick = () => {
          if (cancelled) return;
          analyser.getByteFrequencyData(data);

          const sliceSize = Math.floor(data.length / barCount);
          const next = Array.from({ length: barCount }, (_, i) => {
            let sum = 0;
            const start = i * sliceSize;
            for (let j = start; j < start + sliceSize; j++) {
              sum += data[j];
            }
            const avg = sum / sliceSize / 255;
            const boosted = Math.pow(avg, 0.65) * 2.2;
            return Math.max(0.12, Math.min(1, boosted));
          });

          setLevels(next);
          rafRef.current = requestAnimationFrame(tick);
        };

        tick();
      } catch {
        // Fallback: gentle idle animation if mic access fails for visualization
        let frame = 0;
        const tick = () => {
          if (cancelled) return;
          frame += 1;
          setLevels(
            Array.from({ length: barCount }, (_, i) => {
              const wave = Math.sin(frame * 0.08 + i * 0.45) * 0.15 + 0.25;
              return Math.max(0.12, wave);
            })
          );
          rafRef.current = requestAnimationFrame(tick);
        };
        tick();
      }
    }

    start();

    return () => {
      cancelled = true;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      streamRef.current?.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
      if (ctxRef.current?.state !== "closed") {
        ctxRef.current?.close();
      }
      ctxRef.current = null;
    };
  }, [active, barCount]);

  return (
    <div className={`flex h-14 items-end justify-center gap-1 ${className}`}>
      {levels.map((level, i) => (
        <div
          key={i}
          className="w-1.5 rounded-full bg-gradient-to-t from-pink-600 to-rose-400 transition-[height] duration-75 ease-out"
          style={{ height: `${level * 100}%`, minHeight: "6px" }}
        />
      ))}
    </div>
  );
}
