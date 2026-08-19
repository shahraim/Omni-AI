"use client";

import { FreeForeverBanner } from "@/components/shared/FreeForeverBanner";
import { FREE_MODE } from "@/lib/constants";
import Link from "next/link";
import { Crown, Sparkles, Zap, FlaskConical } from "lucide-react";
import { Button } from "@/components/ui/button";

interface UsageBannerProps {
  hasSubscription: boolean;
  bypassTrial?: boolean;
  remainingFree: number;
  canUse: boolean;
  freeTrialLimit: number;
}

/** While FREE_MODE is on, always show the Free Forever banner */
export function UsageBanner(props: UsageBannerProps) {
  if (FREE_MODE) {
    return <FreeForeverBanner />;
  }

  return <LegacyUsageBanner {...props} />;
}

function LegacyUsageBanner({
  hasSubscription,
  bypassTrial,
  remainingFree,
  canUse,
  freeTrialLimit,
}: UsageBannerProps) {
  if (bypassTrial) {
    return (
      <div className="mb-6 overflow-hidden rounded-2xl border border-emerald-500/25 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 p-[1px] shadow-sm">
        <div className="flex items-center gap-3 rounded-[calc(1rem-1px)] bg-card/90 px-4 py-3.5 backdrop-blur-sm">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15">
            <FlaskConical className="h-4 w-4 text-emerald-600" />
          </div>
          <div>
            <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">Dev Mode — Unlimited Access</p>
            <p className="text-xs text-muted-foreground">BYPASS_TRIAL_LIMIT is enabled. Test all tools freely.</p>
          </div>
        </div>
      </div>
    );
  }

  if (hasSubscription) {
    return (
      <div className="mb-6 overflow-hidden rounded-2xl border border-primary/25 bg-gradient-to-r from-primary/10 via-primary/5 to-accent/10 p-[1px] shadow-md shadow-primary/10">
        <div className="flex items-center gap-3 rounded-[calc(1rem-1px)] bg-card/90 px-4 py-3.5 backdrop-blur-sm">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent shadow-md shadow-primary/20">
            <Crown className="h-4 w-4 text-white" />
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground">Premium Active</p>
            <p className="text-xs text-muted-foreground">Unlimited access to all AI tools</p>
          </div>
        </div>
      </div>
    );
  }

  if (canUse) {
    const pct = (remainingFree / freeTrialLimit) * 100;
    return (
      <div className="mb-6 overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-r from-primary/8 to-accent/8 p-[1px] shadow-sm">
        <div className="rounded-[calc(1rem-1px)] bg-card/90 px-4 py-3.5 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/15">
              <Sparkles className="h-4 w-4 text-primary" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-medium text-foreground">
                  Free trial · <span className="text-primary">{remainingFree}</span> of {freeTrialLimit} uses left
                </p>
                <span className="shrink-0 text-xs font-medium text-muted-foreground">{Math.round(pct)}%</span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-500"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mb-6 overflow-hidden rounded-2xl border border-destructive/30 bg-gradient-to-r from-destructive/10 to-destructive/5 p-[1px] shadow-sm">
      <div className="flex flex-col gap-3 rounded-[calc(1rem-1px)] bg-card/90 px-4 py-3.5 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-destructive/15">
            <Zap className="h-4 w-4 text-destructive" />
          </div>
          <p className="text-sm font-medium text-destructive">
            Free trial limit reached — upgrade to keep using this tool
          </p>
        </div>
        <Button asChild size="sm" className="shrink-0">
          <Link href="/subscription">Upgrade Now</Link>
        </Button>
      </div>
    </div>
  );
}
