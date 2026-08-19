"use client";

import { useEffect, useState } from "react";

/** Cinematic aurora + floating orbs — anime-inspired atmosphere without anime art */
export function LandingAtmosphere() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="landing-atmosphere pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Base depth */}
      <div className="absolute inset-0 bg-[#070b14]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(34,211,238,0.22),transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_90%_20%,rgba(251,146,60,0.12),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_10%_80%,rgba(52,211,153,0.14),transparent_50%)]" />

      {/* Soft grid */}
      <div className="landing-grid absolute inset-0 opacity-[0.15]" />

      {/* Aurora ribbons */}
      <div className="landing-aurora landing-aurora-a" />
      <div className="landing-aurora landing-aurora-b" />
      <div className="landing-aurora landing-aurora-c" />

      {/* Floating orbs */}
      <div className="landing-orb landing-orb-1" />
      <div className="landing-orb landing-orb-2" />
      <div className="landing-orb landing-orb-3" />

      {/* Specks / particles */}
      {mounted && (
        <div className="absolute inset-0">
          {Array.from({ length: 28 }).map((_, i) => (
            <span
              key={i}
              className="landing-speck"
              style={{
                left: `${(i * 37) % 100}%`,
                top: `${(i * 53) % 100}%`,
                animationDelay: `${(i % 10) * 0.4}s`,
                animationDuration: `${6 + (i % 5)}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(7,11,20,0.75)_100%)]" />
    </div>
  );
}
