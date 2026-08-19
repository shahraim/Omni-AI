"use client";

import { useState } from "react";
import { Volume2, Square } from "lucide-react";
import { toast } from "sonner";
import { ToolHeader, ToolPanel } from "@/components/shared/ToolHeader";
import { UsageBanner } from "@/components/shared/UsageBanner";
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
import { useSpeakText } from "@/hooks/useSpeakText";

export default function TextToSpeechPage() {
  const [text, setText] = useState("");
  const [lang, setLang] = useState("en");
  const tracker = useUsageTracker("text-to-speech");
  const { speak, stop, speaking } = useSpeakText();

  const handleSpeak = async () => {
    if (!text.trim()) {
      toast.error("Please enter some text");
      return;
    }
    if (!tracker.canUse) {
      toast.error("Free trial limit reached");
      return;
    }

    try {
      await speak(text, lang);
      await tracker.trackUsage();
      tracker.refreshUsage();
      toast.success("Speech completed");
    } catch (e) {
      if (e instanceof Error && e.message === "aborted") return;
      toast.error("Could not play audio");
    }
  };

  const handleStop = () => {
    stop();
  };

  return (
    <div>
      <ToolHeader
        icon={Volume2}
        title="Text to Speech"
        description="Convert your text into natural-sounding speech"
        gradient="from-violet-500 to-purple-600"
      />
      <UsageBanner
        hasSubscription={tracker.hasSubscription}
        bypassTrial={tracker.bypassTrial}
        remainingFree={tracker.remainingFree}
        canUse={tracker.canUse}
        freeTrialLimit={tracker.FREE_TRIAL_LIMIT}
      />
      <ToolPanel>
        <div className="space-y-5">
          <div className="space-y-2">
            <Label className="text-sm font-semibold">Enter Text</Label>
            <Textarea
              placeholder="Type or paste text here..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={6}
              disabled={!tracker.canUse}
            />
          </div>
          <div className="space-y-2">
            <Label className="text-sm font-semibold">Language</Label>
            <Select value={lang} onValueChange={setLang} disabled={!tracker.canUse}>
              <SelectTrigger>
                <SelectValue placeholder="Select language" />
              </SelectTrigger>
              <SelectContent>
                {LANGUAGES.map((l) => (
                  <SelectItem key={l.code} value={l.code}>
                    {l.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex flex-wrap gap-3 pt-1">
            <Button
              onClick={handleSpeak}
              disabled={!tracker.canUse || speaking}
              size="lg"
              className="gap-2"
            >
              <Volume2 className="h-4 w-4" />
              {speaking ? "Speaking..." : "Speak"}
            </Button>
            {speaking && (
              <Button variant="outline" onClick={handleStop} size="lg" className="gap-2">
                <Square className="h-4 w-4" />
                Stop
              </Button>
            )}
          </div>
        </div>
      </ToolPanel>
    </div>
  );
}
