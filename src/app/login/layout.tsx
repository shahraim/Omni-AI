import type { Metadata } from "next";
import { authPageMetadata } from "@/lib/seo";

export const metadata: Metadata = authPageMetadata(
  "Sign In to Omni AI",
  "Sign in to Omni AI — your free all-in-one AI toolkit. Access AI image generation, 19-language translation, text-to-speech, speech-to-text & more. Google sign-in supported.",
  "/login"
);

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return children;
}
