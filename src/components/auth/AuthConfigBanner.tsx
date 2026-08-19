"use client";

import { useEffect, useState } from "react";
import { AlertTriangle } from "lucide-react";

/**
 * Detects missing env or unreachable Supabase project (paused/deleted).
 */
export function AuthConfigBanner() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() || "";
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() || "";
  const missing = !url || !key || url.includes("your-project");
  const [unreachable, setUnreachable] = useState(false);

  useEffect(() => {
    if (missing) return;

    let cancelled = false;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6000);

    fetch(`${url.replace(/\/$/, "")}/auth/v1/health`, {
      signal: controller.signal,
      headers: { apikey: key },
    })
      .then((res) => {
        if (!cancelled && !res.ok) setUnreachable(true);
      })
      .catch(() => {
        if (!cancelled) setUnreachable(true);
      })
      .finally(() => clearTimeout(timer));

    return () => {
      cancelled = true;
      controller.abort();
      clearTimeout(timer);
    };
  }, [url, key, missing]);

  if (!missing && !unreachable) return null;

  return (
    <div className="mb-4 flex gap-3 rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
      <div>
        <p className="font-semibold">
          {missing ? "Supabase not configured" : "Cannot connect to Supabase"}
        </p>
        <p className="mt-1 text-xs opacity-90">
          {missing
            ? "Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env, then restart npm run dev."
            : "Your project may be paused or deleted. Open supabase.com → Project Settings → API, copy the new URL and anon key into .env, run supabase/schema.sql, then restart the server."}
        </p>
        {!missing && (
          <p className="mt-1 break-all text-[11px] opacity-70">Current URL: {url}</p>
        )}
      </div>
    </div>
  );
}
