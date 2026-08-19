import { cn } from "@/lib/utils";

interface AdPlaceholderProps {
  label?: string;
  className?: string;
  minHeight?: number;
}

/** Dev preview box — shown when AdSense IDs are not set yet */
export function AdPlaceholder({
  label = "Ad space",
  className,
  minHeight = 250,
}: AdPlaceholderProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-lg border border-dashed border-border/80 bg-muted/40 text-center",
        className
      )}
      style={{ minHeight }}
      aria-hidden="true"
    >
      <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-muted-foreground/70">
        {label}
      </span>
      <span className="mt-1 max-w-[180px] px-3 text-[11px] leading-snug text-muted-foreground/55">
        Add AdSense IDs in .env to show live ads
      </span>
    </div>
  );
}
