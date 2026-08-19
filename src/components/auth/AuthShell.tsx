"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, Volume2, Mic, ImageIcon, Languages, Shield, Zap } from "lucide-react";
import { APP_NAME } from "@/lib/constants";

const features = [
  { icon: ImageIcon, label: "AI Image Generator" },
  { icon: Languages, label: "19-Language Translator" },
  { icon: Volume2, label: "Text to Speech" },
  { icon: Mic, label: "Speech to Text" },
];

const perks = [
  { icon: Zap, text: "100% free forever" },
  { icon: Shield, text: "Secure authentication" },
];

interface AuthShellProps {
  children: React.ReactNode;
  title: string;
  subtitle: string;
}

export function AuthShell({ children, title, subtitle }: AuthShellProps) {
  return (
    <div className="relative flex min-h-screen overflow-hidden">
      {/* Animated background */}
        <div className="pointer-events-none absolute inset-0">
        <div className="auth-blob auth-blob-1" />
        <div className="auth-blob auth-blob-2" />
        <div className="auth-blob auth-blob-3" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(188_85%_45%/0.1),transparent_50%)]" />
      </div>

      {/* Left branding panel — desktop only */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative hidden w-[45%] flex-col justify-between border-r border-border/50 bg-sidebar p-10 lg:flex xl:p-14"
      >
        <div>
          <Link href="/" className="inline-flex items-center gap-3 transition-opacity hover:opacity-80">
            <div className="rounded-2xl bg-gradient-to-br from-cyan-400 to-teal-500 p-2.5 shadow-lg shadow-cyan-500/25">
              <Sparkles className="h-6 w-6 text-[#070b14]" />
            </div>
            <span className="font-[family-name:var(--font-display)] text-xl font-bold text-sidebar-foreground">{APP_NAME}</span>
            <span className="rounded bg-emerald-500 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
              Free
            </span>
          </Link>

          <div className="mt-16">
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-sidebar-foreground xl:text-4xl">
              Your all-in-one{" "}
              <span className="bg-gradient-to-r from-cyan-300 to-teal-300 bg-clip-text text-transparent">
                AI workspace
              </span>
            </h2>
            <p className="mt-4 max-w-sm text-sidebar-foreground/60">
              Create images, translate languages, convert speech — all powered by cutting-edge AI in one beautiful app.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3">
            {features.map((f, i) => (
              <motion.div
                key={f.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.08 }}
                className="flex items-center gap-2.5 rounded-xl border border-sidebar-border bg-sidebar-accent/50 px-3 py-2.5"
              >
                <f.icon className="h-4 w-4 shrink-0 text-primary" />
                <span className="text-xs font-medium text-sidebar-foreground/80">{f.label}</span>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="flex gap-4">
          {perks.map((p) => (
            <div key={p.text} className="flex items-center gap-2 text-xs text-sidebar-foreground/50">
              <p.icon className="h-3.5 w-3.5 text-primary/70" />
              {p.text}
            </div>
          ))}
        </div>
      </motion.div>

      {/* Right form panel */}
      <div className="relative flex flex-1 items-center justify-center p-4 sm:p-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="w-full max-w-md"
        >
          {/* Mobile logo */}
          <div className="mb-8 flex flex-col items-center gap-3 lg:hidden">
            <div className="rounded-2xl bg-gradient-to-br from-primary to-accent p-3 shadow-lg shadow-primary/20">
              <Sparkles className="h-7 w-7 text-white" />
            </div>
            <span className="text-xl font-bold">{APP_NAME}</span>
          </div>

          <div className="mb-6 text-center lg:text-left">
            <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
            <p className="mt-1.5 text-sm text-muted-foreground">{subtitle}</p>
          </div>

          {children}
        </motion.div>
      </div>
    </div>
  );
}

export function AuthDivider() {
  return (
    <div className="relative my-6">
      <div className="absolute inset-0 flex items-center">
        <div className="w-full border-t border-border" />
      </div>
      <div className="relative flex justify-center text-xs uppercase">
        <span className="bg-background px-3 text-muted-foreground tracking-wider">or continue with email</span>
      </div>
    </div>
  );
}
