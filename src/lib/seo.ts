import type { Metadata } from "next";
import { APP_NAME } from "./constants";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

export const siteConfig = {
  name: APP_NAME,
  tagline: "The #1 Free All-in-One AI Toolkit",
  description:
    "Omni AI — the free all-in-one AI platform trusted by creators worldwide. Generate stunning AI images, translate 19 languages instantly, convert text to speech, transcribe voice, and more. No credit card. Start free today.",
  shortDescription:
    "Free AI image generator, translator, text-to-speech & speech-to-text — all in one powerful toolkit.",
  url: APP_URL,
  locale: "en_US",
  twitterHandle: "@OmniAI",
  keywords: [
    "Omni AI",
    "free AI tools",
    "AI toolkit",
    "AI image generator free",
    "free text to speech",
    "speech to text online",
    "AI translator online",
    "image to prompt AI",
    "all in one AI platform",
    "best free AI tools 2026",
    "AI tools for students",
    "AI tools for creators",
    "online AI generator",
    "multilingual AI translator",
    "DALL-E alternative free",
    "ChatGPT alternative tools",
    "AI productivity tools",
    "free AI website",
    "AI SaaS",
    "artificial intelligence toolkit",
  ],
};

export const toolSeo = {
  home: {
    title: "Dashboard",
    description: "Your Omni AI dashboard — access 5 powerful AI tools completely free with unlimited uses.",
    path: "/home",
    keywords: ["AI dashboard", "Omni AI home"],
  },
  "text-to-speech": {
    title: "Free AI Text to Speech Online",
    description:
      "Convert any text to natural speech instantly with Omni AI. Multiple languages supported — free forever, no download required.",
    path: "/text-to-speech",
    keywords: ["text to speech free", "AI voice generator", "TTS online", "read text aloud"],
  },
  "speech-to-text": {
    title: "Free AI Speech to Text Transcription",
    description:
      "Transcribe voice to text in real-time with Omni AI speech recognition. Fast, accurate, browser-based — completely free.",
    path: "/speech-to-text",
    keywords: ["speech to text free", "voice to text", "transcription online", "AI transcription"],
  },
  "image-generator": {
    title: "Free AI Image Generator — Text to Image",
    description:
      "Create stunning AI art and images from text prompts with Omni AI. Powered by advanced AI models. Free forever, instant results, download in HD.",
    path: "/image-generator",
    keywords: ["AI image generator free", "text to image AI", "AI art generator", "DALL-E free"],
  },
  "image-to-prompt": {
    title: "AI Image to Prompt Generator",
    description:
      "Upload any image and get a detailed AI prompt instantly. Perfect for Midjourney, DALL-E & Stable Diffusion. Free with Omni AI.",
    path: "/image-to-prompt",
    keywords: ["image to prompt", "reverse prompt engineering", "AI prompt generator", "describe image AI"],
  },
  translator: {
    title: "Free AI Translator — 19 Languages",
    description:
      "Translate text between 19 languages with AI-powered accuracy. English, Urdu, Arabic, Spanish, French & more. Completely free on Omni AI.",
    path: "/translator",
    keywords: ["AI translator free", "online language translator", "translate Urdu to English", "multilingual AI"],
  },
  subscription: {
    title: "Plans",
    description: "Omni AI is currently free forever with unlimited access to all AI tools.",
    path: "/subscription",
    keywords: ["Omni AI free", "AI tools free"],
  },
  profile: {
    title: "Your Profile",
    description: "Manage your Omni AI account and view tool usage stats.",
    path: "/profile",
    keywords: ["Omni AI account", "AI tools usage"],
  },
} as const;

export type ToolSeoKey = keyof typeof toolSeo;

export const faqItems = [
  {
    question: "What is Omni AI?",
    answer:
      "Omni AI is a free all-in-one AI toolkit that combines image generation, translation, text-to-speech, speech-to-text, and image-to-prompt tools in one beautiful web app.",
  },
  {
    question: "Is Omni AI free to use?",
    answer:
      "Yes! Omni AI is 100% free forever. Unlimited access to all 5 AI tools — no credit card, no trial limits.",
  },
  {
    question: "What AI tools does Omni AI include?",
    answer:
      "Omni AI includes 5 tools: AI Image Generator, AI Translator (19 languages), Text to Speech, Speech to Text, and Image to Prompt generator.",
  },
  {
    question: "Do I need to download anything?",
    answer:
      "No. Omni AI runs entirely in your browser. Sign up, log in, and start using AI tools instantly on any device.",
  },
  {
    question: "Can I sign in with Google?",
    answer:
      "Yes. Omni AI supports Google sign-in and email registration for fast, secure access.",
  },
];

export const defaultMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "Technology",
  applicationName: siteConfig.name,
  formatDetection: {
    email: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.shortDescription,
    creator: siteConfig.twitterHandle,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteConfig.url,
    languages: {
      "en-US": siteConfig.url,
    },
  },
  verification: {
    // Add when you have them: google: "your-code", yandex: "your-code"
  },
};

export function pageMetadata(
  title: string,
  description: string,
  path: string,
  keywords?: string[]
): Metadata {
  const url = `${siteConfig.url}${path}`;
  return {
    title,
    description,
    keywords: keywords ?? siteConfig.keywords,
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description,
      url,
      type: "website",
    },
    twitter: {
      title: `${title} | ${siteConfig.name}`,
      description,
    },
    alternates: {
      canonical: url,
    },
  };
}

export function toolPageMetadata(key: ToolSeoKey): Metadata {
  const tool = toolSeo[key];
  return pageMetadata(tool.title, tool.description, tool.path, [...tool.keywords]);
}

export function authPageMetadata(title: string, description: string, path: string): Metadata {
  return {
    ...pageMetadata(title, description, path),
    robots: { index: true, follow: true },
  };
}

export function buildWebApplicationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    applicationCategory: "MultimediaApplication",
    operatingSystem: "Web Browser",
    browserRequirements: "Requires JavaScript",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      description: "100% free forever — unlimited uses of all AI tools",
      availability: "https://schema.org/InStock",
    },
    featureList: [
      "AI Image Generator",
      "AI Translator (19 Languages)",
      "Text to Speech",
      "Speech to Text",
      "Image to Prompt",
    ],
  };
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    logo: `${siteConfig.url}/icon`,
  };
}

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteConfig.url}/register`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function buildFaqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildSoftwareApplicationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: siteConfig.name,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    description: siteConfig.description,
    url: siteConfig.url,
  };
}
