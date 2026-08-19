"use client";

import { useState, useRef } from "react";
import { Mic, Square } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { ToolHeader, ToolPanel } from "@/components/shared/ToolHeader";
import { UsageBanner } from "@/components/shared/UsageBanner";
import { ResultCard } from "@/components/shared/ResultCard";
import { AudioWaveVisualizer } from "@/components/shared/AudioWaveVisualizer";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { LANGUAGES } from "@/lib/constants";
import { getSttLocale } from "@/lib/speech-locales";
import { useUsageTracker } from "@/hooks/useUsageTracker";

interface SpeechRecognitionEvent {
  results: {
    length: number;
    [index: number]: { [index: number]: { transcript: string } };
  };
}

interface SpeechRecognitionInstance extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start: () => void;
  stop: () => void;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
}

declare global {
  interface Window {
    SpeechRecognition?: new () => SpeechRecognitionInstance;
    webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
  }
}

export default function SpeechToTextPage() {
  const [transcript, setTranscript] = useState("");
  const [listening, setListening] = useState(false);
  const [lang, setLang] = useState("en");
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const transcriptRef = useRef("");
  const trackedRef = useRef(false);
  const tracker = useUsageTracker("speech-to-text");

  const startListening = () => {
    if (!tracker.canUse) {
      toast.error("Free trial limit reached");
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      toast.error("Speech recognition not supported in this browser");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = getSttLocale(lang);
    trackedRef.current = false;

    recognition.onresult = (event) => {
      let text = "";
      for (let i = 0; i < event.results.length; i++) {
        text += event.results[i][0].transcript;
      }
      transcriptRef.current = text;
      setTranscript(text);
    };

    recognition.onerror = () => {
      setListening(false);
      toast.error("Speech recognition error");
    };

    recognition.onend = async () => {
      setListening(false);
      if (transcriptRef.current.trim() && !trackedRef.current) {
        trackedRef.current = true;
        try {
          await tracker.trackUsage();
          tracker.refreshUsage();
          toast.success("Transcription saved");
        } catch {
          toast.error("Failed to save usage");
        }
      }
    };

    recognitionRef.current = recognition;
    recognition.start();
    setListening(true);
  };

  const stopListening = () => {
    recognitionRef.current?.stop();
    setListening(false);
  };

  return (
    <div>
      <ToolHeader
        icon={Mic}
        title="Speech to Text"
        description="Transcribe your voice into text in real-time"
        gradient="from-pink-500 to-rose-600"
      />
      <UsageBanner
        hasSubscription={tracker.hasSubscription}
        bypassTrial={tracker.bypassTrial}
        remainingFree={tracker.remainingFree}
        canUse={tracker.canUse}
        freeTrialLimit={tracker.FREE_TRIAL_LIMIT}
      />

      <ToolPanel className="flex flex-col items-center gap-5 py-8">
        <div className="w-full max-w-xs space-y-2">
          <Label className="text-sm font-semibold">Language</Label>
          <Select
            value={lang}
            onValueChange={setLang}
            disabled={!tracker.canUse || listening}
          >
            <SelectTrigger>
              <SelectValue />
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

        <motion.button
          type="button"
          aria-label={listening ? "Stop listening" : "Start listening"}
          aria-pressed={listening}
          whileTap={{ scale: 0.95 }}
          onClick={listening ? stopListening : startListening}
          disabled={!tracker.canUse}
          className={`relative flex h-24 w-24 cursor-pointer items-center justify-center rounded-full shadow-lg transition-all duration-200 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50 ${
            listening
              ? "bg-gradient-to-br from-pink-500 to-rose-600 shadow-pink-500/30"
              : "bg-gradient-to-br from-pink-400 to-rose-500 hover:from-pink-500 hover:to-rose-600 hover:shadow-pink-500/25"
          }`}
        >
          {listening && (
            <motion.span
              className="absolute inset-0 rounded-full bg-pink-500/30"
              animate={{ scale: [1, 1.2, 1], opacity: [0.6, 0.2, 0.6] }}
              transition={{ repeat: Infinity, duration: 1.2 }}
            />
          )}
          {listening ? (
            <Square className="relative h-8 w-8 text-white" />
          ) : (
            <Mic className="relative h-8 w-8 text-white" />
          )}
        </motion.button>

        <div className="flex h-14 w-full max-w-xs items-center justify-center px-4">
          {listening ? (
            <AudioWaveVisualizer active={listening} barCount={20} className="w-full" />
          ) : (
            <p className="text-sm text-muted-foreground">Click the mic to start</p>
          )}
        </div>

        {listening && (
          <p className="text-sm font-medium text-pink-600 dark:text-pink-400">
            Listening... speak now
          </p>
        )}
      </ToolPanel>

      {transcript && (
        <ResultCard copyText={transcript} label="Transcription">
          <p className="whitespace-pre-wrap text-sm leading-relaxed">{transcript}</p>
        </ResultCard>
      )}
    </div>
  );
}
