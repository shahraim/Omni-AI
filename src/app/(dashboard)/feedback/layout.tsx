import type { Metadata } from "next";
import { APP_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: `Feedback — ${APP_NAME}`,
  description: "Send feedback, complaints, or bug reports to the Omni AI team.",
};

export default function FeedbackLayout({ children }: { children: React.ReactNode }) {
  return children;
}
