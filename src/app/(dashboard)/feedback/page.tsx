"use client";

import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { MessageSquareWarning, Send, Loader2, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { ToolHeader, ToolPanel } from "@/components/shared/ToolHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Feedback, FeedbackCategory } from "@/types";

const categories: { value: FeedbackCategory; label: string }[] = [
  { value: "feedback", label: "Feedback" },
  { value: "complaint", label: "Complaint" },
  { value: "suggestion", label: "Suggestion" },
  { value: "bug", label: "Bug report" },
];

const statusStyles: Record<string, string> = {
  open: "bg-amber-500/15 text-amber-700 border-amber-500/30",
  in_progress: "bg-sky-500/15 text-sky-700 border-sky-500/30",
  resolved: "bg-emerald-500/15 text-emerald-700 border-emerald-500/30",
  closed: "bg-muted text-muted-foreground border-border",
};

export default function FeedbackPage() {
  const queryClient = useQueryClient();
  const [category, setCategory] = useState<FeedbackCategory>("feedback");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const listQuery = useQuery({
    queryKey: ["feedback"],
    queryFn: async (): Promise<Feedback[]> => {
      const res = await fetch("/api/feedback");
      if (!res.ok) return [];
      return res.json();
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || message.trim().length < 10) {
      toast.error("Please add a subject and a message (at least 10 characters).");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ category, subject: subject.trim(), message: message.trim() }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to send");
        return;
      }
      toast.success("Thanks — we received your message.");
      setSubject("");
      setMessage("");
      setCategory("feedback");
      queryClient.invalidateQueries({ queryKey: ["feedback"] });
    } catch {
      toast.error("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <ToolHeader
        icon={MessageSquareWarning}
        title="Feedback"
        description="Share feedback, report a bug, or send a complaint — we read every message"
        gradient="from-amber-500 to-orange-600"
      />

      <ToolPanel className="mb-8">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="category">Type</Label>
            <Select
              value={category}
              onValueChange={(v) => setCategory(v as FeedbackCategory)}
            >
              <SelectTrigger id="category" className="w-full sm:w-64">
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((c) => (
                  <SelectItem key={c.value} value={c.value}>
                    {c.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="subject">Subject</Label>
            <Input
              id="subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Short summary"
              maxLength={120}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="message">Message</Label>
            <Textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us what happened or what we can improve…"
              rows={6}
              maxLength={2000}
              required
            />
            <p className="text-xs text-muted-foreground">{message.length}/2000</p>
          </div>

          <Button type="submit" disabled={submitting} className="gap-2">
            {submitting ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
            {submitting ? "Sending…" : "Send message"}
          </Button>
        </form>
      </ToolPanel>

      <section aria-labelledby="your-messages-heading">
        <h2
          id="your-messages-heading"
          className="mb-4 font-[family-name:var(--font-display)] text-lg font-semibold"
        >
          Your messages
        </h2>

        {listQuery.isLoading && (
          <p className="text-sm text-muted-foreground">Loading…</p>
        )}

        {!listQuery.isLoading && (listQuery.data?.length ?? 0) === 0 && (
          <p className="rounded-xl border border-dashed border-border/70 bg-muted/30 px-4 py-8 text-center text-sm text-muted-foreground">
            No messages yet. Send your first feedback above.
          </p>
        )}

        <ul className="space-y-3">
          {listQuery.data?.map((item) => (
            <li
              key={item.id}
              className="rounded-xl border border-border/60 bg-card/80 p-4 shadow-sm"
            >
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="outline" className="capitalize">
                  {item.category}
                </Badge>
                <Badge
                  variant="outline"
                  className={statusStyles[item.status] ?? statusStyles.open}
                >
                  {item.status.replace("_", " ")}
                </Badge>
                <span className="text-xs text-muted-foreground">
                  {new Date(item.created_date).toLocaleString()}
                </span>
              </div>
              <h3 className="mt-2 font-semibold text-foreground">{item.subject}</h3>
              <p className="mt-1 whitespace-pre-wrap text-sm text-muted-foreground">
                {item.message}
              </p>
              {item.admin_reply && (
                <div className="mt-3 rounded-lg border border-primary/20 bg-primary/5 p-3">
                  <p className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-primary">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Our reply
                  </p>
                  <p className="whitespace-pre-wrap text-sm text-foreground/90">
                    {item.admin_reply}
                  </p>
                </div>
              )}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
