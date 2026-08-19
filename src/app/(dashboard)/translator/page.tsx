"use client";

import { useState } from "react";
import { Languages, ArrowRightLeft } from "lucide-react";
import { toast } from "sonner";
import { ToolHeader, ToolPanel } from "@/components/shared/ToolHeader";
import { UsageBanner } from "@/components/shared/UsageBanner";
import { ResultCard } from "@/components/shared/ResultCard";
import { LoadingSkeleton } from "@/components/shared/LoadingSkeleton";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { LANGUAGES } from "@/lib/constants";
import { useUsageTracker } from "@/hooks/useUsageTracker";

export default function TranslatorPage() {
  const [text, setText] = useState("");
  const [sourceLang, setSourceLang] = useState("en");
  const [targetLang, setTargetLang] = useState("ur");
  const [translation, setTranslation] = useState("");
  const [loading, setLoading] = useState(false);
  const tracker = useUsageTracker("translator");

  const swapLanguages = () => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    if (translation) {
      setText(translation);
      setTranslation("");
    }
  };

  const handleTranslate = async () => {
    if (!text.trim()) {
      toast.error("Please enter text to translate");
      return;
    }
    if (!tracker.canUse) {
      toast.error("Free trial limit reached");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/ai/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, sourceLang, targetLang }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Translation failed");
        return;
      }
      setTranslation(data.translation);
      if (data.demo) toast.warning("Translation failed — try again");
      else {
        tracker.refreshUsage();
        toast.success(`Translated via ${data.providerLabel || "AI"}`);
      }
    } catch {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <ToolHeader
        icon={Languages}
        title="Translator"
        description="Translate text between 19 languages with AI"
        gradient="from-emerald-500 to-teal-600"
      />
      <UsageBanner
        hasSubscription={tracker.hasSubscription}
        bypassTrial={tracker.bypassTrial}
        remainingFree={tracker.remainingFree}
        canUse={tracker.canUse}
        freeTrialLimit={tracker.FREE_TRIAL_LIMIT}
      />

      <ToolPanel>
        <div className="mb-5 flex items-end gap-3">
          <div className="flex-1 space-y-2">
            <Label className="text-sm font-semibold">From</Label>
            <Select value={sourceLang} onValueChange={setSourceLang} disabled={!tracker.canUse}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {LANGUAGES.map((l) => (
                  <SelectItem key={l.code} value={l.code}>{l.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Button variant="outline" size="icon" onClick={swapLanguages} className="mb-0.5 shrink-0">
            <ArrowRightLeft className="h-4 w-4" />
          </Button>
          <div className="flex-1 space-y-2">
            <Label className="text-sm font-semibold">To</Label>
            <Select value={targetLang} onValueChange={setTargetLang} disabled={!tracker.canUse}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {LANGUAGES.map((l) => (
                  <SelectItem key={l.code} value={l.code}>{l.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-5">
          <div className="space-y-2">
            <Label className="text-sm font-semibold">Text</Label>
            <Textarea
              placeholder="Enter text to translate..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={5}
              disabled={!tracker.canUse}
            />
          </div>
          <Button onClick={handleTranslate} disabled={!tracker.canUse || loading} size="lg">
            {loading ? "Translating..." : "Translate"}
          </Button>
        </div>
      </ToolPanel>

      {loading && <LoadingSkeleton message="Translating..." />}
      {translation && !loading && (
        <div className="mt-6">
          <ResultCard
            copyText={translation}
            speakText={translation}
            speakLang={targetLang}
            label="Translation"
          >
            <p className="text-sm leading-relaxed">{translation}</p>
          </ResultCard>
        </div>
      )}
    </div>
  );
}
