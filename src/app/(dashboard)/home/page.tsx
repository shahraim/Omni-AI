"use client";

import Link from "next/link";
import {
  Volume2,
  Mic,
  ImageIcon,
  ScanEye,
  Languages,
  Sparkles,
  ArrowRight,
  Zap,
  Gift,
  Globe,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { APP_NAME, FREE_MODE } from "@/lib/constants";

const tools = [
  {
    href: "/text-to-speech",
    title: "Text to Speech",
    description: "Convert text into natural speech",
    icon: Volume2,
    gradient: "from-violet-500 to-purple-600",
  },
  {
    href: "/speech-to-text",
    title: "Speech to Text",
    description: "Transcribe voice to text instantly",
    icon: Mic,
    gradient: "from-pink-500 to-rose-600",
  },
  {
    href: "/image-generator",
    title: "Image Generator",
    description: "Create AI images from prompts",
    icon: ImageIcon,
    gradient: "from-blue-500 to-cyan-600",
  },
  {
    href: "/image-to-prompt",
    title: "Image to Prompt",
    description: "Generate prompts from images",
    icon: ScanEye,
    gradient: "from-amber-500 to-orange-600",
  },
  {
    href: "/translator",
    title: "Translator",
    description: "Translate between 19 languages",
    icon: Languages,
    gradient: "from-emerald-500 to-teal-600",
  },
];

const features = [
  { icon: Zap, label: "5 AI Tools", color: "text-violet-600", bg: "bg-violet-500/10 border-violet-500/20" },
  { icon: Gift, label: "100% Free", color: "text-emerald-600", bg: "bg-emerald-500/10 border-emerald-500/20" },
  { icon: Globe, label: "19 Languages", color: "text-blue-600", bg: "bg-blue-500/10 border-blue-500/20" },
];

export default function DashboardHomePage() {
  return (
    <div>
      <div className="mb-10 text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 shadow-sm">
          <Gift className="h-4 w-4 text-emerald-600" />
          <span className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
            {FREE_MODE ? "100% Free Forever — No Limits" : `Welcome to ${APP_NAME}`}
          </span>
          {FREE_MODE && (
            <span className="rounded bg-emerald-500 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
              Free
            </span>
          )}
        </div>
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight md:text-4xl">
          Your All-in-One{" "}
          <span className="bg-gradient-to-r from-cyan-600 to-teal-500 bg-clip-text text-transparent">
            AI Toolkit
          </span>
        </h1>
        <p className="mx-auto mt-3 max-w-lg text-muted-foreground">
          {FREE_MODE
            ? "All AI tools are completely free with unlimited access. No trials, no credit card."
            : "Powerful AI tools at your fingertips."}
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-2.5">
          {features.map((f) => (
            <div
              key={f.label}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium shadow-sm ${f.bg}`}
            >
              <f.icon className={`h-3.5 w-3.5 ${f.color}`} />
              <span className="text-foreground">{f.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {tools.map((tool) => (
          <Link key={tool.href} href={tool.href} prefetch className="block cursor-pointer">
            <Card className="group overflow-hidden transition-colors duration-150 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/10">
              <CardContent className="flex items-center gap-4 p-5">
                <div className={`rounded-xl bg-gradient-to-br ${tool.gradient} p-3 shadow-md transition-transform duration-150 group-hover:scale-105`}>
                  <tool.icon className="h-6 w-6 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-foreground">{tool.title}</h3>
                    {FREE_MODE && (
                      <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-bold uppercase text-emerald-700 dark:text-emerald-400">
                        Free
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">{tool.description}</p>
                </div>
                <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform duration-150 group-hover:translate-x-1 group-hover:text-primary" />
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
