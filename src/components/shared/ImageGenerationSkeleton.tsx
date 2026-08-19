"use client";

import { Loader2, Sparkles } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

interface ImageGenerationSkeletonProps {
  message?: string;
  prompt?: string;
}

export function ImageGenerationSkeleton({
  message = "Creating your image...",
  prompt,
}: ImageGenerationSkeletonProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-lg">
      <div className="relative aspect-square w-full max-h-[600px] overflow-hidden bg-muted/40">
        <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-primary/5 via-muted to-accent/5" />
        <div className="absolute inset-0 grid grid-cols-4 grid-rows-4 gap-2 p-6 opacity-20">
          {Array.from({ length: 16 }).map((_, i) => (
            <Skeleton key={i} className="rounded-lg" />
          ))}
        </div>
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-6 text-center">
          <div className="relative">
            <div className="absolute inset-0 animate-ping rounded-full bg-primary/20" />
            <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent shadow-lg shadow-primary/25">
              <Sparkles className="h-7 w-7 animate-pulse text-white" />
            </div>
          </div>
          <Loader2 className="h-6 w-6 animate-spin text-primary" />
          <div>
            <p className="text-sm font-medium text-foreground">{message}</p>
            <p className="mt-1 text-xs text-muted-foreground">This may take 10–30 seconds</p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-1 overflow-hidden bg-muted">
          <div className="h-full w-1/3 animate-[shimmer_1.5s_ease-in-out_infinite] rounded-full bg-gradient-to-r from-transparent via-primary to-transparent" />
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-border px-4 py-3">
        <p className="truncate text-sm text-muted-foreground">
          {prompt || <Skeleton className="inline-block h-4 w-48" />}
        </p>
        <Skeleton className="h-8 w-24 shrink-0 rounded-md" />
      </div>
    </div>
  );
}
