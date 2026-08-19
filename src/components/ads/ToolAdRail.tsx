"use client";

import { usePathname } from "next/navigation";
import { adsConfig } from "@/lib/ads-config";
import { TOOL_NAMES } from "@/lib/constants";
import { GoogleAdUnit } from "./GoogleAdUnit";

function AdFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-border/50 bg-card/60 p-3 shadow-sm backdrop-blur-sm">
      <p className="mb-2.5 text-center text-[10px] font-medium uppercase tracking-[0.12em] text-muted-foreground/80">
        Advertisement
      </p>
      {children}
    </div>
  );
}

const AD_PAGES = [...TOOL_NAMES, "home"] as const;

function shouldShowAd(pathname: string) {
  return AD_PAGES.some((page) => pathname === `/${page}`);
}

/**
 * Single horizontal ad below page content — tools + home.
 * Shown on all breakpoints (no side rail).
 */
export function ToolAdBanner() {
  const pathname = usePathname();

  if (!shouldShowAd(pathname) || !adsConfig.enabled) return null;
  if (!adsConfig.bannerSlot && !adsConfig.sidebarSlot && !adsConfig.showPlaceholders) {
    return null;
  }

  const slot = adsConfig.bannerSlot || adsConfig.sidebarSlot;

  return (
    <div className="mt-10" aria-label="Advertisement">
      <AdFrame>
        <GoogleAdUnit
          adKey={`${pathname}-banner`}
          slot={slot}
          format="horizontal"
          placeholderLabel="Ad"
          minHeight={100}
          style={{ minHeight: 100, maxWidth: 728, margin: "0 auto" }}
        />
      </AdFrame>
    </div>
  );
}
