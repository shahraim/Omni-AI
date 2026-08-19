"use client";

import Script from "next/script";
import { adsConfig } from "@/lib/ads-config";

/** Loads the AdSense script once per app — add to root layout */
export function GoogleAdSenseScript() {
  if (!adsConfig.clientId || !adsConfig.enabled) return null;

  return (
    <Script
      id="google-adsense"
      async
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsConfig.clientId}`}
      crossOrigin="anonymous"
      strategy="afterInteractive"
    />
  );
}
