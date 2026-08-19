"use client";

import { useState } from "react";
import { User, Gift, BarChart3, Camera } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { ToolHeader } from "@/components/shared/ToolHeader";
import { AvatarPickerDialog } from "@/components/profile/AvatarPickerDialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/lib/auth-context";
import { TOOL_NAMES, FREE_MODE } from "@/lib/constants";

const toolLabels: Record<string, string> = {
  "text-to-speech": "Text to Speech",
  "speech-to-text": "Speech to Text",
  "image-generator": "Image Generator",
  "image-to-prompt": "Image to Prompt",
  translator: "Translator",
};

export default function ProfilePage() {
  const { user, logout, refreshUser } = useAuth();
  const [avatarOpen, setAvatarOpen] = useState(false);

  const usageQuery = useQuery({
    queryKey: ["all-usage"],
    queryFn: async () => {
      const res = await fetch("/api/user-usage");
      if (!res.ok) return [];
      return res.json();
    },
  });

  const initials = user?.full_name
    ?.split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase() || "U";

  return (
    <div>
      <ToolHeader
        icon={User}
        title="Profile"
        description="Your account details and usage statistics"
        gradient="from-primary to-accent"
      />

      <Card className="mb-6">
        <CardContent className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center">
          <div className="flex flex-1 items-center gap-4">
            <div className="relative shrink-0">
              <Avatar className="h-20 w-20 ring-2 ring-primary/20">
                {user?.avatar_url && <AvatarImage src={user.avatar_url} alt={user.full_name} />}
                <AvatarFallback className="bg-primary/10 text-lg text-primary">{initials}</AvatarFallback>
              </Avatar>
              <button
                type="button"
                onClick={() => setAvatarOpen(true)}
                className="absolute -bottom-1 -right-1 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border-2 border-background bg-primary text-primary-foreground shadow-md transition-all hover:scale-105 hover:shadow-lg active:scale-95"
                aria-label="Change avatar"
              >
                <Camera className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="truncate text-xl font-semibold">{user?.full_name}</h2>
              <p className="truncate text-sm text-muted-foreground">{user?.email}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <Badge className="capitalize">{user?.role}</Badge>
                {FREE_MODE && (
                  <Badge className="bg-emerald-500 text-white hover:bg-emerald-500">Free Forever</Badge>
                )}
                {user?.auth_provider === "google" && (
                  <Badge variant="outline" className="text-xs">Google Account</Badge>
                )}
              </div>
              <Button
                variant="link"
                size="sm"
                className="mt-1 h-auto p-0 text-primary"
                onClick={() => setAvatarOpen(true)}
              >
                Change Avatar
              </Button>
            </div>
          </div>
          <Button
            variant="outline"
            onClick={logout}
            className="shrink-0 transition-all hover:border-red-300 hover:bg-red-50 hover:text-red-600"
          >
            Logout
          </Button>
        </CardContent>
      </Card>

      <AvatarPickerDialog
        open={avatarOpen}
        onOpenChange={setAvatarOpen}
        currentAvatarUrl={user?.avatar_url}
        onSuccess={refreshUser}
      />

      {FREE_MODE && (
        <Card className="mb-6 border-emerald-500/25 bg-emerald-500/5">
          <CardContent className="p-6">
            <div className="mb-2 flex items-center gap-2">
              <Gift className="h-5 w-5 text-emerald-600" />
              <h3 className="font-semibold text-emerald-800 dark:text-emerald-400">Plan</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              You have <strong className="text-foreground">unlimited free access</strong> to all AI tools.
              No subscription required.
            </p>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardContent className="p-6">
          <div className="mb-4 flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-primary" />
            <h3 className="font-semibold">Tool Usage</h3>
          </div>
          {usageQuery.isLoading ? (
            <div className="space-y-2">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-10 w-full" />
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {TOOL_NAMES.map((tool) => {
                const usage = usageQuery.data?.find(
                  (u: { tool_name: string }) => u.tool_name === tool
                );
                const count = usage?.usage_count ?? 0;
                return (
                  <div
                    key={tool}
                    className="flex items-center justify-between rounded-xl border border-border p-3"
                  >
                    <span className="text-sm font-medium">{toolLabels[tool]}</span>
                    <Badge variant="outline" className="border-emerald-500/30 text-emerald-700 dark:text-emerald-400">
                      {FREE_MODE ? `${count} uses · Unlimited` : `${count} uses`}
                    </Badge>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
