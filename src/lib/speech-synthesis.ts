const LOCALE_MAP: Record<string, string> = {
  en: "en",
  es: "es",
  fr: "fr",
  de: "de",
  it: "it",
  pt: "pt",
  ru: "ru",
  ja: "ja",
  ko: "ko",
  zh: "zh-CN",
  ar: "ar",
  hi: "hi",
  tr: "tr",
  nl: "nl",
  pl: "pl",
  sv: "sv",
  ur: "ur",
  bn: "bn",
  fa: "fa",
};

export function getTtsLangCode(langCode: string): string {
  return LOCALE_MAP[langCode] || langCode;
}

export function getLocaleForLang(langCode: string): string {
  const map: Record<string, string> = {
    en: "en-US",
    ur: "ur-PK",
    hi: "hi-IN",
    ar: "ar-SA",
    zh: "zh-CN",
  };
  return map[langCode] || getTtsLangCode(langCode);
}

function waitForVoices(timeoutMs = 800): Promise<SpeechSynthesisVoice[]> {
  return new Promise((resolve) => {
    const voices = window.speechSynthesis.getVoices();
    if (voices.length > 0) {
      resolve(voices);
      return;
    }

    const timer = setTimeout(() => {
      window.speechSynthesis.onvoiceschanged = null;
      resolve(window.speechSynthesis.getVoices());
    }, timeoutMs);

    window.speechSynthesis.onvoiceschanged = () => {
      clearTimeout(timer);
      window.speechSynthesis.onvoiceschanged = null;
      resolve(window.speechSynthesis.getVoices());
    };
  });
}

export function pickVoiceForLang(
  langCode: string,
  voices: SpeechSynthesisVoice[]
): SpeechSynthesisVoice | undefined {
  const locale = getLocaleForLang(langCode);
  const ttsCode = getTtsLangCode(langCode);

  return (
    voices.find((v) => v.lang === locale) ||
    voices.find((v) => v.lang.startsWith(`${ttsCode}-`)) ||
    voices.find((v) => v.lang.startsWith(ttsCode)) ||
    voices.find((v) => v.lang.startsWith(locale.split("-")[0]))
  );
}

export function chunkTextForTts(text: string, maxLen = 200): string[] {
  const trimmed = text.trim();
  if (!trimmed) return [];
  if (trimmed.length <= maxLen) return [trimmed];

  const chunks: string[] = [];
  let remaining = trimmed;

  while (remaining.length > 0) {
    if (remaining.length <= maxLen) {
      chunks.push(remaining);
      break;
    }
    let splitAt = remaining.lastIndexOf(" ", maxLen);
    if (splitAt <= 0) splitAt = maxLen;
    chunks.push(remaining.slice(0, splitAt).trim());
    remaining = remaining.slice(splitAt).trim();
  }

  return chunks.filter(Boolean);
}

export function stopSpeaking() {
  window.speechSynthesis.cancel();
}

export async function speakWithBrowser(
  text: string,
  langCode: string,
  callbacks?: {
    onStart?: () => void;
    onEnd?: () => void;
    onError?: () => void;
  }
): Promise<void> {
  window.speechSynthesis.cancel();
  const voices = await waitForVoices();

  return new Promise((resolve, reject) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = getLocaleForLang(langCode);
    utterance.rate = 0.95;

    const voice = pickVoiceForLang(langCode, voices);
    if (voice) utterance.voice = voice;

    utterance.onstart = () => callbacks?.onStart?.();
    utterance.onend = () => {
      callbacks?.onEnd?.();
      resolve();
    };
    utterance.onerror = () => {
      callbacks?.onError?.();
      reject(new Error("Browser TTS failed"));
    };

    window.speechSynthesis.speak(utterance);

    // Chrome bug: speak() can silently fail without resume
    setTimeout(() => {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
    }, 100);
  });
}

export async function fetchGoogleTtsAudio(text: string, langCode: string): Promise<string> {
  const ttsLang = getTtsLangCode(langCode);
  const res = await fetch(
    `/api/ai/speak?text=${encodeURIComponent(text)}&lang=${encodeURIComponent(ttsLang)}`
  );
  if (!res.ok) throw new Error("Google TTS failed");

  const blob = await res.blob();
  return URL.createObjectURL(blob);
}

export function playAudioUrl(
  url: string,
  callbacks?: { onStart?: () => void; onEnd?: () => void; onError?: () => void }
): Promise<void> {
  return new Promise((resolve, reject) => {
    const audio = new Audio(url);
    audio.onplay = () => callbacks?.onStart?.();
    audio.onended = () => {
      callbacks?.onEnd?.();
      resolve();
    };
    audio.onerror = () => {
      callbacks?.onError?.();
      reject(new Error("Audio playback failed"));
    };
    audio.play().catch(reject);
  });
}
