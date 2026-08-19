import type { Metadata } from "next";
import { toolPageMetadata } from "@/lib/seo";

export const metadata: Metadata = toolPageMetadata("image-to-prompt");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
