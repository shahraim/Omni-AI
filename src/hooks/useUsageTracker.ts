"use client";

import { useEffect, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { FREE_MODE, FREE_TRIAL_LIMIT } from "@/lib/constants";

const FIVE_MINUTES = 5 * 60 * 1000;

export function useUsageTracker(toolName: string) {
  const queryClient = useQueryClient();

  const configQuery = useQuery({
    queryKey: ["app-config"],
    queryFn: async () => {
      const res = await fetch("/api/config");
      if (!res.ok) return { bypassTrial: false };
      return res.json() as Promise<{ bypassTrial: boolean }>;
    },
    staleTime: Infinity,
    enabled: !FREE_MODE,
  });

  const usageQuery = useQuery({
    queryKey: ["usage", toolName],
    queryFn: async () => {
      const res = await fetch(`/api/user-usage?tool_name=${toolName}`);
      if (!res.ok) return [];
      return res.json();
    },
    staleTime: FIVE_MINUTES,
    refetchOnMount: false,
  });

  const subscriptionQuery = useQuery({
    queryKey: ["subscription"],
    queryFn: async () => {
      const res = await fetch("/api/subscriptions");
      if (!res.ok) return [];
      return res.json();
    },
    staleTime: FIVE_MINUTES,
    refetchOnMount: false,
    enabled: !FREE_MODE,
  });

  const trackMutation = useMutation({
    mutationFn: async () => {
      const res = await fetch("/api/user-usage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tool_name: toolName }),
      });
      if (!res.ok) throw new Error("Failed to track usage");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["usage", toolName] });
    },
  });

  const refreshUsage = () => {
    queryClient.invalidateQueries({ queryKey: ["usage", toolName] });
  };

  if (FREE_MODE) {
    return {
      usageCount: usageQuery.data?.[0]?.usage_count ?? 0,
      hasSubscription: true,
      bypassTrial: true,
      canUse: true,
      remainingFree: FREE_TRIAL_LIMIT,
      isLoading: false,
      trackUsage: trackMutation.mutateAsync,
      refreshUsage,
      FREE_TRIAL_LIMIT,
    };
  }

  const bypassTrial = configQuery.data?.bypassTrial ?? false;
  const usageCount = usageQuery.data?.[0]?.usage_count ?? 0;
  const hasSubscription = (subscriptionQuery.data?.length ?? 0) > 0;
  const isLoading =
    usageQuery.isLoading || subscriptionQuery.isLoading || configQuery.isLoading;
  const canUse =
    !isLoading && (bypassTrial || hasSubscription || usageCount < FREE_TRIAL_LIMIT);
  const remainingFree = bypassTrial ? FREE_TRIAL_LIMIT : Math.max(0, FREE_TRIAL_LIMIT - usageCount);

  return {
    usageCount,
    hasSubscription,
    bypassTrial,
    canUse,
    remainingFree,
    isLoading,
    trackUsage: trackMutation.mutateAsync,
    refreshUsage,
    FREE_TRIAL_LIMIT,
  };
}

export function useMobile() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return isMobile;
}
