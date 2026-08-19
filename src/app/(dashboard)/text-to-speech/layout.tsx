import type { Metadata } from "next";
import { toolPageMetadata } from "@/lib/seo";

export const metadata: Metadata = toolPageMetadata("text-to-speech");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
