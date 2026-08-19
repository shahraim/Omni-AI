import { readFile } from "fs/promises";
import path from "path";

export type AiProvider = "mymemory" | "google" | "libretranslate" | "openai" | "pollinations" | "huggingface" | "demo";

export interface AiResult<T> {
  data: T;
  provider: AiProvider;
  demo: boolean;
}

/** MyMemory — free, no API key, 1000 words/day */
export async function translateMyMemory(
  text: string,
  source: string,
  target: string
): Promise<string | null> {
  try {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${source}|${target}`;
    const res = await fetch(url);
    if (!res.ok) return null;
    const json = await res.json();
    const translated = json.responseData?.translatedText;
    if (!translated || json.responseStatus === 403) return null;
    // MyMemory returns the original text when it fails silently
    if (translated.toLowerCase() === text.toLowerCase() && source !== target) return null;
    return translated;
  } catch {
    return null;
  }
}

/** Google Translate free endpoint (unofficial client=gtx) */
export async function translateGoogle(
  text: string,
  source: string,
  target: string
): Promise<string | null> {
  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${source}&tl=${target}&dt=t&q=${encodeURIComponent(text)}`;
    const res = await fetch(url);
    if (!res.ok) return null;
    const json = await res.json();
    const result = json[0]?.map((seg: [string]) => seg[0]).join("");
    return result || null;
  } catch {
    return null;
  }
}

/** LibreTranslate public instance */
export async function translateLibre(
  text: string,
  source: string,
  target: string
): Promise<string | null> {
  try {
    const res = await fetch("https://libretranslate.com/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ q: text, source, target, format: "text" }),
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json.translatedText || null;
  } catch {
    return null;
  }
}

export async function translateOpenAI(
  text: string,
  sourceName: string,
  targetName: string
): Promise<string | null> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return null;

  try {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "user",
            content: `Translate from ${sourceName} to ${targetName}. Return ONLY the translated text.\n\n${text}`,
          },
        ],
        temperature: 0.3,
      }),
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data.choices?.[0]?.message?.content?.trim() || null;
  } catch {
    return null;
  }
}

export async function translateText(
  text: string,
  sourceLang: string,
  targetLang: string,
  sourceName: string,
  targetName: string
): Promise<AiResult<string>> {
  const providers: [AiProvider, () => Promise<string | null>][] = [
    ["google", () => translateGoogle(text, sourceLang, targetLang)],
    ["mymemory", () => translateMyMemory(text, sourceLang, targetLang)],
    ["libretranslate", () => translateLibre(text, sourceLang, targetLang)],
    ["openai", () => translateOpenAI(text, sourceName, targetName)],
  ];

  for (const [provider, fn] of providers) {
    const result = await fn();
    if (result) {
      return { data: result, provider, demo: false };
    }
  }

  return {
    data: `[Could not translate] ${text}`,
    provider: "demo",
    demo: true,
  };
}

/** Pollinations.ai — free AI image generation, no API key */
export function generatePollinationsUrl(prompt: string): string {
  const seed = Math.floor(Math.random() * 999999);
  return `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=1024&height=1024&nologo=true&seed=${seed}&model=flux`;
}

export async function generateImageOpenAI(prompt: string): Promise<string | null> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return null;

  try {
    const res = await fetch("https://api.openai.com/v1/images/generations", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "dall-e-3",
        prompt,
        n: 1,
        size: "1024x1024",
      }),
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data.data?.[0]?.url || null;
  } catch {
    return null;
  }
}

export async function generateImage(prompt: string): Promise<AiResult<string>> {
  // Try OpenAI first if key exists (higher quality), else Pollinations (free)
  const openaiUrl = await generateImageOpenAI(prompt);
  if (openaiUrl) {
    return { data: openaiUrl, provider: "openai", demo: false };
  }

  return {
    data: generatePollinationsUrl(prompt),
    provider: "pollinations",
    demo: false,
  };
}

/** Load image from local uploads folder or remote URL */
async function loadImageData(
  imageUrl: string
): Promise<{ dataUri: string; buffer: Buffer } | null> {
  try {
    if (imageUrl.includes("/uploads/")) {
      const filename = imageUrl.split("/uploads/").pop()?.split("?")[0];
      if (!filename || filename.includes("..")) return null;

      const filepath = path.join(process.cwd(), "public", "uploads", filename);
      const buffer = await readFile(filepath);
      const ext = filename.split(".").pop() || "jpg";
      const mime = mimeFromExt(ext);
      const base64 = buffer.toString("base64");
      return { dataUri: `data:${mime};base64,${base64}`, buffer };
    }

    const res = await fetch(imageUrl);
    if (!res.ok) return null;
    const arrayBuffer = await res.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const contentType = res.headers.get("content-type") || "image/jpeg";
    const base64 = buffer.toString("base64");
    return { dataUri: `data:${contentType};base64,${base64}`, buffer };
  } catch {
    return null;
  }
}

function mimeFromExt(ext: string): string {
  const map: Record<string, string> = {
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    png: "image/png",
    webp: "image/webp",
    gif: "image/gif",
  };
  return map[ext.toLowerCase()] || "image/jpeg";
}

const HF_VISION_MODELS = [
  "google/gemma-3-4b-it:fastest",
  "google/gemma-3-12b-it:fastest",
];

const IMAGE_PROMPT_INSTRUCTION =
  "Write a detailed AI image generation prompt to recreate this image. Include style, colors, composition, and subject details. Return ONLY the prompt text.";

/** Hugging Face Vision — uses router API (old api-inference endpoint is deprecated) */
export async function captionImageHuggingFace(
  dataUri: string,
  buffer: Buffer
): Promise<string | null> {
  const hfKey = process.env.HUGGINGFACE_API_KEY?.trim();
  if (!hfKey) return null;

  for (const model of HF_VISION_MODELS) {
    try {
      const res = await fetch("https://router.huggingface.co/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${hfKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model,
          messages: [
            {
              role: "user",
              content: [
                { type: "image_url", image_url: { url: dataUri } },
                { type: "text", text: IMAGE_PROMPT_INSTRUCTION },
              ],
            },
          ],
          max_tokens: 400,
        }),
      });

      if (!res.ok) continue;
      const data = await res.json();
      const text = data.choices?.[0]?.message?.content?.trim();
      if (text && text.length > 10) return text;
    } catch {
      continue;
    }
  }

  // Fallback: BLIP caption via new hf-inference router
  try {
    const res = await fetch(
      "https://router.huggingface.co/hf-inference/models/Salesforce/blip-image-captioning-base",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${hfKey}`,
          "Content-Type": "application/octet-stream",
        },
        body: new Uint8Array(buffer),
      }
    );

    if (res.ok) {
      const data = await res.json();
      const caption = data[0]?.generated_text || data.generated_text;
      if (caption) return expandCaptionToPrompt(caption);
    }
  } catch {
    // ignore
  }

  return null;
}

export async function captionImageOpenAI(dataUri: string): Promise<string | null> {
  const apiKey = process.env.OPENAI_API_KEY?.trim();
  if (!apiKey) return null;

  try {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "user",
            content: [
              { type: "text", text: IMAGE_PROMPT_INSTRUCTION },
              { type: "image_url", image_url: { url: dataUri } },
            ],
          },
        ],
        max_tokens: 500,
      }),
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data.choices?.[0]?.message?.content?.trim() || null;
  } catch {
    return null;
  }
}

function expandCaptionToPrompt(caption: string): string {
  return `${caption}, highly detailed, professional photography, vibrant colors, 8k quality, cinematic lighting`;
}

export async function imageToPrompt(imageUrl: string): Promise<AiResult<string>> {
  const imageData = await loadImageData(imageUrl);
  if (!imageData) {
    return {
      data: "Could not load the uploaded image. Please try uploading again.",
      provider: "demo",
      demo: true,
    };
  }

  return imageToPromptFromData(imageData.dataUri, imageData.buffer);
}

export async function imageToPromptFromBase64(
  base64: string,
  mimeType: string
): Promise<AiResult<string>> {
  const dataUri = `data:${mimeType};base64,${base64}`;
  const buffer = Buffer.from(base64, "base64");
  return imageToPromptFromData(dataUri, buffer);
}

async function imageToPromptFromData(
  dataUri: string,
  buffer: Buffer
): Promise<AiResult<string>> {
  const hfPrompt = await captionImageHuggingFace(dataUri, buffer);
  if (hfPrompt) {
    return { data: hfPrompt, provider: "huggingface", demo: false };
  }

  const openaiPrompt = await captionImageOpenAI(dataUri);
  if (openaiPrompt) {
    return { data: openaiPrompt, provider: "openai", demo: false };
  }

  return {
    data: "Could not analyze this image. Check HUGGINGFACE_API_KEY in .env and restart the dev server.",
    provider: "demo",
    demo: true,
  };
}

export const PROVIDER_LABELS: Record<AiProvider, string> = {
  mymemory: "MyMemory Translate",
  google: "Google Translate",
  libretranslate: "LibreTranslate",
  openai: "OpenAI",
  pollinations: "Pollinations AI (Flux)",
  huggingface: "Hugging Face (Gemma Vision)",
  demo: "Demo Mode",
};
