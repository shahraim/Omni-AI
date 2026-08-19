"use client";

import { Gift } from "lucide-react";

/** Shown on every tool page while the app is fully free */
export function FreeForeverBanner() {
  return (
    <div className="mb-6 overflow-hidden rounded-2xl border border-emerald-500/30 bg-gradient-to-r from-emerald-500/15 via-teal-500/10 to-emerald-500/15 p-[1px] shadow-md shadow-emerald-500/10">
      <div className="flex items-center gap-3 rounded-[calc(1rem-1px)] bg-card/95 px-4 py-3.5 backdrop-blur-sm">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 shadow-md shadow-emerald-500/25">
          <Gift className="h-5 w-5 text-white" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-sm font-bold tracking-tight text-emerald-700 dark:text-emerald-400">
              100% Free Forever
            </p>
            <span className="rounded-md bg-emerald-500 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">
              Free
            </span>
          </div>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Unlimited access to all AI tools — no trial limits, no credit card.
          </p>
        </div>
      </div>
    </div>
  );
}
