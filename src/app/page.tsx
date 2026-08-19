import type { Metadata } from "next";
import { LandingPageClient } from "@/components/landing/LandingPageClient";
import { siteConfig } from "@/lib/seo";
import { APP_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: `${APP_NAME} — ${siteConfig.tagline}`,
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  openGraph: {
    title: `${APP_NAME} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    url: siteConfig.url,
    type: "website",
  },
  alternates: {
    canonical: siteConfig.url,
  },
};

export default function LandingPage() {
  return <LandingPageClient />;
}
