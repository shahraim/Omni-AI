"use client";

import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ShieldCheck,
  Loader2,
  Send,
  MessageSquareWarning,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { FeedbackRow, FeedbackStatus } from "@/types";

const statusOptions: { value: FeedbackStatus; label: string }[] = [
  { value: "open", label: "Open" },
  { value: "in_progress", label: "In Progress" },
  { value: "resolved", label: "Resolved" },
  { value: "closed", label: "Closed" },
];

const statusStyles: Record<string, string> = {
  open: "bg-amber-500/15 text-amber-700 border-amber-500/30",
  in_progress: "bg-sky-500/15 text-sky-700 border-sky-500/30",
  resolved: "bg-emerald-500/15 text-emerald-700 border-emerald-500/30",
  closed: "bg-muted text-muted-foreground border-border",
};

function FeedbackItem({ item, onUpdated }: { item: FeedbackRow; onUpdated: () => void }) {
  const [expanded, setExpanded] = useState(false);
  const [reply, setReply] = useState(item.admin_reply ?? "");
  const [status, setStatus] = useState<FeedbackStatus>(item.status);
  const [saving, setSaving] = useState(false);

  const save = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/feedback", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: item.id, status, admin_reply: reply.trim() || undefined }),
      });
      if (!res.ok) {
        const d = await res.json();
        toast.error(d.error || "Failed");
        return;
      }
      toast.success("Updated");
      onUpdated();
    } catch {
      toast.error("Network error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="rounded-xl border border-border/60 bg-card/80 p-4 shadow-sm">
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="outline" className="capitalize">
          {item.category}
        </Badge>
        <Badge variant="outline" className={statusStyles[item.status] ?? ""}>
          {item.status.replace("_", " ")}
        </Badge>
        <span className="text-xs text-muted-foreground">
          {new Date(item.created_at).toLocaleString()}
        </span>
        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          className="ml-auto flex items-center gap-1 text-xs text-primary hover:underline"
        >
          {expanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          {expanded ? "Collapse" : "Manage"}
        </button>
      </div>

      <h3 className="mt-2 font-semibold">{item.subject}</h3>
      <p className="mt-1 text-sm text-muted-foreground">
        From: <span className="font-medium text-foreground">{item.user_name || item.user_email}</span>{" "}
        ({item.user_email})
      </p>
      <p className="mt-2 whitespace-pre-wrap text-sm">{item.message}</p>

      {expanded && (
        <div className="mt-4 space-y-3 border-t border-border/40 pt-4">
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium">Status:</span>
            <Select value={status} onValueChange={(v) => setStatus(v as FeedbackStatus)}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {statusOptions.map((o) => (
                  <SelectItem key={o.value} value={o.value}>
                    {o.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <span className="text-sm font-medium">Your reply:</span>
            <Textarea
              value={reply}
              onChange={(e) => setReply(e.target.value)}
              placeholder="Write a reply the user will see…"
              rows={3}
            />
          </div>

          <Button size="sm" onClick={save} disabled={saving} className="gap-2">
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            Save
          </Button>
        </div>
      )}
    </div>
  );
}

export default function AdminPage() {
  const { user, isLoading: authLoading } = useAuth();
  const queryClient = useQueryClient();

  const isAdmin = user?.role === "admin";

  const feedbackQuery = useQuery({
    queryKey: ["admin-feedback"],
    queryFn: async (): Promise<FeedbackRow[]> => {
      const res = await fetch("/api/admin/feedback");
      if (!res.ok) return [];
      return res.json();
    },
    enabled: isAdmin,
  });

  if (authLoading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3 text-center">
        <ShieldCheck className="h-12 w-12 text-muted-foreground/50" />
        <h1 className="text-xl font-semibold">Admin access required</h1>
        <p className="max-w-sm text-sm text-muted-foreground">
          Set your profile role to &quot;admin&quot; in Supabase Table Editor → profiles to access
          this page.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6 flex items-start gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 shadow-lg">
          <ShieldCheck className="h-7 w-7 text-white drop-shadow-sm" />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Admin Panel</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            View and respond to all user feedback, complaints, and suggestions.
          </p>
        </div>
      </div>

      <div className="mb-4 flex items-center gap-3">
        <MessageSquareWarning className="h-5 w-5 text-muted-foreground" />
        <span className="text-sm font-medium">
          {feedbackQuery.data?.length ?? 0} total messages
        </span>
      </div>

      {feedbackQuery.isLoading && (
        <div className="flex items-center gap-2 py-12 text-sm text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin" /> Loading feedback…
        </div>
      )}

      {!feedbackQuery.isLoading && (feedbackQuery.data?.length ?? 0) === 0 && (
        <p className="rounded-xl border border-dashed border-border/70 bg-muted/30 px-4 py-10 text-center text-sm text-muted-foreground">
          No feedback received yet.
        </p>
      )}

      <div className="space-y-3">
        {feedbackQuery.data?.map((item) => (
          <FeedbackItem
            key={item.id}
            item={item}
            onUpdated={() => queryClient.invalidateQueries({ queryKey: ["admin-feedback"] })}
          />
        ))}
      </div>
    </div>
  );
}
