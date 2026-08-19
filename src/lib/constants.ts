/** @deprecated Kept for analytics only — app is fully free when FREE_MODE is true */
export const FREE_TRIAL_LIMIT = 3;

/** When true, all tools are unlimited and subscription/trial UI is hidden */
export const FREE_MODE = true;

export const APP_NAME = "Omni AI";

export const TOOL_NAMES = [
  "text-to-speech",
  "speech-to-text",
  "image-generator",
  "image-to-prompt",
  "translator",
] as const;

export type ToolName = (typeof TOOL_NAMES)[number];

export const PLANS = [
  { id: "weekly" as const, name: "Weekly", price: 4.99, period: "/week" },
  { id: "monthly" as const, name: "Monthly", price: 14.99, period: "/month", popular: true },
  { id: "yearly" as const, name: "Yearly", price: 99.99, period: "/year", save: "Save 44%" },
];

export const LANGUAGES = [
  { code: "en", name: "English" },
  { code: "es", name: "Spanish" },
  { code: "fr", name: "French" },
  { code: "de", name: "German" },
  { code: "it", name: "Italian" },
  { code: "pt", name: "Portuguese" },
  { code: "ru", name: "Russian" },
  { code: "ja", name: "Japanese" },
  { code: "ko", name: "Korean" },
  { code: "zh", name: "Chinese" },
  { code: "ar", name: "Arabic" },
  { code: "hi", name: "Hindi" },
  { code: "tr", name: "Turkish" },
  { code: "nl", name: "Dutch" },
  { code: "pl", name: "Polish" },
  { code: "sv", name: "Swedish" },
  { code: "ur", name: "Urdu" },
  { code: "bn", name: "Bengali" },
  { code: "fa", name: "Persian" },
];
