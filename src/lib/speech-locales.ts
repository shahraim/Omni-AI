/** BCP-47 locales for Web Speech API (STT/TTS) */
export const STT_LOCALE_MAP: Record<string, string> = {
  en: "en-US",
  es: "es-ES",
  fr: "fr-FR",
  de: "de-DE",
  it: "it-IT",
  pt: "pt-PT",
  ru: "ru-RU",
  ja: "ja-JP",
  ko: "ko-KR",
  zh: "zh-CN",
  ar: "ar-SA",
  hi: "hi-IN",
  tr: "tr-TR",
  nl: "nl-NL",
  pl: "pl-PL",
  sv: "sv-SE",
  ur: "ur-PK",
  bn: "bn-BD",
  fa: "fa-IR",
};

export function getSttLocale(langCode: string): string {
  return STT_LOCALE_MAP[langCode] || "en-US";
}
