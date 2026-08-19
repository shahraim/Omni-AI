"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Volume2,
  Mic,
  ImageIcon,
  ScanEye,
  Languages,
  Sparkles,
  ArrowRight,
  Zap,
  Shield,
  Globe,
  CheckCircle2,
} from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { LandingAdBanner } from "@/components/ads/LandingAdBanner";
import { faqItems } from "@/lib/seo";
import { APP_NAME } from "@/lib/constants";
import { LandingAtmosphere } from "@/components/landing/LandingAtmosphere";

const tools = [
  {
    href: "/register",
    title: "Image Generator",
    description: "Turn prompts into vivid visuals in seconds",
    icon: ImageIcon,
    tint: "from-cyan-400 to-sky-600",
  },
  {
    href: "/register",
    title: "Translator",
    description: "Speak across 19 languages with clarity",
    icon: Languages,
    tint: "from-emerald-400 to-teal-600",
  },
  {
    href: "/register",
    title: "Text to Speech",
    description: "Hear your words in natural voices",
    icon: Volume2,
    tint: "from-orange-400 to-amber-600",
  },
  {
    href: "/register",
    title: "Speech to Text",
    description: "Capture voice as clean text live",
    icon: Mic,
    tint: "from-rose-400 to-pink-600",
  },
  {
    href: "/register",
    title: "Image to Prompt",
    description: "Describe any image for AI creation",
    icon: ScanEye,
    tint: "from-lime-400 to-green-600",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.08 * i, duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export function LandingPageClient() {
  return (
    <>
      <JsonLd />

      <div className="landing-root relative min-h-screen overflow-x-hidden text-white">
        <LandingAtmosphere />

        {/* Header */}
        <header className="relative z-20 border-b border-white/10 bg-[#070b14]/50 backdrop-blur-xl">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
            <Link href="/" className="group flex items-center gap-3">
              <div className="rounded-2xl bg-gradient-to-br from-cyan-400 to-teal-500 p-2.5 shadow-lg shadow-cyan-500/25 transition-transform group-hover:scale-105">
                <Sparkles className="h-5 w-5 text-[#070b14]" aria-hidden="true" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="font-[family-name:var(--font-display)] text-xl font-bold tracking-tight text-white">
                  {APP_NAME}
                </span>
                <span className="hidden text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-400 sm:inline">
                  Free
                </span>
              </div>
            </Link>
            <nav className="flex items-center gap-2 sm:gap-3" aria-label="Main navigation">
              <Link
                href="/login"
                className="rounded-xl px-4 py-2 text-sm font-medium text-white/70 transition-colors hover:text-white"
              >
                Sign In
              </Link>
              <Link
                href="/register"
                className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-[#070b14] shadow-lg shadow-white/10 transition-all hover:bg-cyan-50 hover:shadow-cyan-500/20"
              >
                Get Started
              </Link>
            </nav>
          </div>
        </header>

        <main className="relative z-10">
          {/* Hero — brand first, single composition */}
          <section className="relative flex min-h-[88vh] flex-col justify-center px-6 pb-24 pt-16 md:pt-20">
            <div className="mx-auto w-full max-w-5xl text-center">
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="font-[family-name:var(--font-display)] text-5xl font-bold tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl"
              >
                {APP_NAME}
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.12 }}
                className="mx-auto mt-5 max-w-3xl font-[family-name:var(--font-display)] text-2xl font-semibold leading-snug tracking-tight text-white/90 sm:text-3xl md:text-4xl"
              >
                All your AI tools.{" "}
                <span className="bg-gradient-to-r from-cyan-300 via-teal-200 to-amber-200 bg-clip-text text-transparent">
                  Free forever.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.22 }}
                className="mx-auto mt-5 max-w-xl text-base text-white/60 sm:text-lg"
              >
                Create images, translate languages, and convert speech — one workspace, no credit card.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.32 }}
                className="mt-10 flex flex-wrap items-center justify-center gap-4"
              >
                <Link
                  href="/register"
                  className="landing-cta-primary inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 to-teal-400 px-8 py-3.5 text-base font-semibold text-[#070b14] shadow-[0_0_40px_-8px_rgba(34,211,238,0.55)] transition-transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  Start creating free
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Link>
                <Link
                  href="/login"
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/20 bg-white/5 px-8 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition-all hover:border-white/35 hover:bg-white/10"
                >
                  Sign in
                </Link>
              </motion.div>
            </div>

            {/* Soft horizon line */}
            <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#070b14] to-transparent" />
          </section>

          {/* Tools */}
          <section className="relative px-6 py-24" aria-labelledby="tools-heading">
            <div className="mx-auto max-w-5xl">
              <motion.div
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-80px" }}
                className="text-center"
              >
                <motion.h2
                  custom={0}
                  variants={fadeUp}
                  id="tools-heading"
                  className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight md:text-4xl"
                >
                  Five tools. One flow.
                </motion.h2>
                <motion.p custom={1} variants={fadeUp} className="mx-auto mt-3 max-w-lg text-white/55">
                  Everything you need to create and communicate — without juggling five apps.
                </motion.p>
              </motion.div>

              <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {tools.map((tool, i) => (
                  <motion.div
                    key={tool.title}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ delay: i * 0.06, duration: 0.5 }}
                    className={i === 4 ? "sm:col-span-2 lg:col-span-1 lg:col-start-2" : ""}
                  >
                    <Link
                      href={tool.href}
                      className="landing-tool group flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-md transition-all duration-300 hover:border-cyan-400/30 hover:bg-white/[0.07]"
                    >
                      <div
                        className={`mb-5 inline-flex w-fit rounded-2xl bg-gradient-to-br ${tool.tint} p-3 shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}
                      >
                        <tool.icon className="h-6 w-6 text-white" aria-hidden="true" />
                      </div>
                      <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-white">
                        {tool.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-white/50">{tool.description}</p>
                      <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-medium text-cyan-300 opacity-0 transition-opacity group-hover:opacity-100">
                        Try free <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Why */}
          <section className="relative px-6 py-20" aria-labelledby="why-heading">
            <div className="mx-auto max-w-4xl">
              <h2
                id="why-heading"
                className="text-center font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight"
              >
                Built to feel effortless
              </h2>
              <ul className="mt-12 grid gap-6 sm:grid-cols-2">
                {[
                  { icon: Zap, text: "Instant in the browser — no installs" },
                  { icon: Shield, text: "Secure sign-in with Google or email" },
                  { icon: Globe, text: "19 languages ready to translate" },
                  { icon: CheckCircle2, text: "Unlimited free access — forever" },
                ].map((item, i) => (
                  <motion.li
                    key={item.text}
                    initial={{ opacity: 0, x: i % 2 === 0 ? -16 : 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: i * 0.05 }}
                    className="flex items-center gap-4 border-l-2 border-cyan-400/40 pl-5"
                  >
                    <item.icon className="h-5 w-5 shrink-0 text-cyan-300" aria-hidden="true" />
                    <span className="text-sm font-medium text-white/80">{item.text}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </section>

          {/* FAQ */}
          <section className="relative px-6 py-20" aria-labelledby="faq-heading">
            <div className="mx-auto max-w-3xl">
              <h2
                id="faq-heading"
                className="text-center font-[family-name:var(--font-display)] text-3xl font-bold"
              >
                Questions, answered
              </h2>
              <dl className="mt-10 space-y-3">
                {faqItems.map((item) => (
                  <div
                    key={item.question}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 backdrop-blur-sm"
                  >
                    <dt className="font-semibold text-white">{item.question}</dt>
                    <dd className="mt-2 text-sm leading-relaxed text-white/55">{item.answer}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          {/* Ad */}
          <LandingAdBanner />

          {/* Final CTA */}
          <section className="relative px-6 pb-28" aria-label="Call to action">
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="landing-cta-panel relative mx-auto max-w-3xl overflow-hidden rounded-[2rem] border border-white/15 px-8 py-14 text-center"
            >
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-transparent to-amber-400/15" />
              <h2 className="relative font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight md:text-4xl">
                Ready when you are
              </h2>
              <p className="relative mx-auto mt-3 max-w-md text-white/55">
                Jump in free. No trial countdown. No paywall waiting.
              </p>
              <Link
                href="/register"
                className="relative mt-8 inline-flex items-center gap-2 rounded-2xl bg-white px-8 py-3.5 text-base font-semibold text-[#070b14] transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                Create free account
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
            </motion.div>
          </section>
        </main>

        <footer className="relative z-10 border-t border-white/10 px-6 py-10">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 md:flex-row">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-cyan-300" aria-hidden="true" />
              <span className="font-[family-name:var(--font-display)] font-semibold">{APP_NAME}</span>
            </div>
            <p className="text-sm text-white/40">
              © {new Date().getFullYear()} {APP_NAME}. Free AI for everyone.
            </p>
            <nav className="flex gap-5 text-sm" aria-label="Footer">
              <Link href="/login" className="text-white/45 hover:text-white">
                Sign In
              </Link>
              <Link href="/register" className="text-white/45 hover:text-white">
                Register
              </Link>
            </nav>
          </div>
        </footer>
      </div>
    </>
  );
}
