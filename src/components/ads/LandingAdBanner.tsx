"use client";

import { adsConfig } from "@/lib/ads-config";
import { GoogleAdUnit } from "./GoogleAdUnit";

export function LandingAdBanner() {
  if (!adsConfig.enabled) return null;
  if (!adsConfig.bannerSlot && !adsConfig.sidebarSlot && !adsConfig.showPlaceholders) {
    return null;
  }

  const slot = adsConfig.bannerSlot || adsConfig.sidebarSlot;

  return (
    <div className="mx-auto max-w-4xl px-6 py-8" aria-label="Advertisement">
      <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 backdrop-blur-sm">
        <p className="mb-2 text-center text-[10px] font-medium uppercase tracking-[0.12em] text-white/40">
          Advertisement
        </p>
        <GoogleAdUnit
          adKey="landing-banner"
          slot={slot}
          format="horizontal"
          placeholderLabel="Ad"
          minHeight={90}
          style={{ minHeight: 90, maxWidth: 728, margin: "0 auto" }}
        />
      </div>
    </div>
  );
}
