import type { Metadata } from "next";
import { authPageMetadata } from "@/lib/seo";

export const metadata: Metadata = authPageMetadata(
  "Create Free Account",
  "Join Omni AI free — get 3 uses per AI tool instantly. Generate images, translate 19 languages, text-to-speech & more. No credit card. Sign up with Google or email.",
  "/register"
);

export default function RegisterLayout({ children }: { children: React.ReactNode }) {
  return children;
}
