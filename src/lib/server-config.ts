/** Server-only config helpers */

import { FREE_MODE } from "@/lib/constants";

/** App is fully free — no trial limits or paid plans */
export function isFreeMode() {
  return FREE_MODE || process.env.FREE_MODE === "true";
}

export function isTrialBypassed() {
  return isFreeMode() || process.env.BYPASS_TRIAL_LIMIT === "true";
}

export function hasOpenAI() {
  return Boolean(process.env.OPENAI_API_KEY?.trim());
}

export function hasHuggingFace() {
  return Boolean(process.env.HUGGINGFACE_API_KEY?.trim());
}
