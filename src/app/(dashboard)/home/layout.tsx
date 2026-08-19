import type { Metadata } from "next";
import { toolPageMetadata } from "@/lib/seo";

export const metadata: Metadata = toolPageMetadata("home");

export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
