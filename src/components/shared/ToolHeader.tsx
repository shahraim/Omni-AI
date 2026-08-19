"use client";

import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { FREE_MODE } from "@/lib/constants";

interface ToolHeaderProps {
  icon: LucideIcon;
  title: string;
  description: string;
  gradient: string;
}

export function ToolHeader({ icon: Icon, title, description, gradient }: ToolHeaderProps) {
  return (
    <div className="mb-6">
      <div className="flex items-start gap-4">
        <div
          className={cn(
            "flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br shadow-lg",
            gradient
          )}
        >
          <Icon className="h-7 w-7 text-white drop-shadow-sm" />
        </div>
        <div className="min-w-0 flex-1 pt-0.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">{title}</h1>
            {FREE_MODE && (
              <span className="inline-flex items-center rounded-md bg-emerald-500 px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-white shadow-sm shadow-emerald-500/30">
                Free
              </span>
            )}
          </div>
          <p className="mt-1 text-sm text-muted-foreground md:text-base">{description}</p>
        </div>
      </div>
    </div>
  );
}

interface ToolPanelProps {
  children: React.ReactNode;
  className?: string;
}

export function ToolPanel({ children, className }: ToolPanelProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border/60 bg-card/80 p-5 shadow-lg shadow-primary/5 backdrop-blur-sm md:p-6",
        className
      )}
    >
      {children}
    </div>
  );
}
