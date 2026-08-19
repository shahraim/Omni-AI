"use client";

import { Sidebar } from "./Sidebar";
import { ToolAdBanner } from "@/components/ads/ToolAdRail";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { useEffect, useState } from "react";

export function AppLayout({ children }: { children: React.ReactNode }) {
  const { isLoading } = useAuth();
  const [showSpinner, setShowSpinner] = useState(true);

  // Never block the UI longer than ~2.5s even if auth is slow
  useEffect(() => {
    if (!isLoading) {
      setShowSpinner(false);
      return;
    }
    const t = setTimeout(() => setShowSpinner(false), 2500);
    return () => clearTimeout(t);
  }, [isLoading]);

  if (isLoading && showSpinner) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="text-sm text-muted-foreground">Loading Omni AI…</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="relative min-w-0 flex-1">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/[0.03] via-transparent to-accent/[0.03]" />
        <div className="relative mx-auto max-w-4xl p-6 pt-16 md:p-8 md:pt-8">
          {children}
          <ToolAdBanner />
        </div>
      </main>
    </div>
  );
}
