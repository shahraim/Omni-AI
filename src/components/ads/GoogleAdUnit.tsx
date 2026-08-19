"use client";

import { useEffect, useRef } from "react";
import { adsConfig } from "@/lib/ads-config";
import { AdPlaceholder } from "./AdPlaceholder";
import { cn } from "@/lib/utils";

declare global {
  interface Window {
    adsbygoogle?: Record<string, unknown>[];
  }
}

interface GoogleAdUnitProps {
  slot: string;
  format?: "auto" | "rectangle" | "vertical" | "horizontal" | "fluid";
  responsive?: boolean;
  className?: string;
  style?: React.CSSProperties;
  /** Unique key for remounting on route change */
  adKey?: string;
  placeholderLabel?: string;
  minHeight?: number;
}

export function GoogleAdUnit({
  slot,
  format = "auto",
  responsive = true,
  className,
  style,
  adKey,
  placeholderLabel,
  minHeight = 250,
}: GoogleAdUnitProps) {
  const insRef = useRef<HTMLModElement>(null);

  useEffect(() => {
    if (!adsConfig.clientId || !slot || !insRef.current) return;

    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ad blockers or AdSense not loaded yet
    }
  }, [slot, adKey]);

  if (!adsConfig.clientId || !slot) {
    if (!adsConfig.showPlaceholders) return null;
    return (
      <AdPlaceholder label={placeholderLabel} className={className} minHeight={minHeight} />
    );
  }

  return (
    <ins
      ref={insRef}
      className={cn("adsbygoogle block overflow-hidden", className)}
      style={{ display: "block", ...style }}
      data-ad-client={adsConfig.clientId}
      data-ad-slot={slot}
      data-ad-format={format}
      data-full-width-responsive={responsive ? "true" : "false"}
    />
  );
}
