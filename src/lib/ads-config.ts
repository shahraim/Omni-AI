/** Google AdSense — client-safe config (NEXT_PUBLIC_* env vars) */

const clientId = process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_CLIENT_ID?.trim() ?? "";
const sidebarSlot = process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_SIDEBAR_SLOT?.trim() ?? "";
const sidebarSlot2 = process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_SIDEBAR_SLOT_2?.trim() ?? "";
const bannerSlot = process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_BANNER_SLOT?.trim() ?? "";

export const adsConfig = {
  clientId,
  sidebarSlot,
  sidebarSlot2,
  bannerSlot,
  /** Set to "false" to hide all ad UI */
  enabled: process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_ENABLED !== "false",
  /** Show styled placeholders when AdSense is not configured (default: on in dev) */
  showPlaceholders:
    process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_SHOW_PLACEHOLDER === "true" ||
    (process.env.NODE_ENV === "development" &&
      process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_SHOW_PLACEHOLDER !== "false"),
  isConfigured: Boolean(clientId && (sidebarSlot || bannerSlot)),
} as const;
