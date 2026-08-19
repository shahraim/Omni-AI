"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Copy, Check, Volume2, Square, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useSpeakText } from "@/hooks/useSpeakText";
import { cn } from "@/lib/utils";

interface ResultCardProps {
  children: React.ReactNode;
  copyText?: string;
  label?: string;
  speakText?: string;
  speakLang?: string;
}

export function ResultCard({
  children,
  copyText,
  label = "Result",
  speakText: textToSpeak,
  speakLang,
}: ResultCardProps) {
  const [copied, setCopied] = useState(false);
  const [loadingAudio, setLoadingAudio] = useState(false);
  const { speak, stop, speaking } = useSpeakText();

  const handleCopy = async () => {
    if (!copyText) return;
    try {
      await navigator.clipboard.writeText(copyText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy to clipboard");
    }
  };

  const handleSpeak = async () => {
    if (!textToSpeak || !speakLang) return;
    if (speaking || loadingAudio) {
      stop();
      setLoadingAudio(false);
      return;
    }
    setLoadingAudio(true);
    try {
      await speak(textToSpeak, speakLang);
    } catch {
      toast.error("Could not play audio for this language");
    } finally {
      setLoadingAudio(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <Card>
        <CardContent className="p-5">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground">{label}</span>
            <div className="flex items-center gap-1">
              {textToSpeak && speakLang && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleSpeak}
                  disabled={loadingAudio && !speaking}
                  className={cn((speaking || loadingAudio) && "text-primary")}
                  title={speaking ? "Stop" : "Listen"}
                >
                  {loadingAudio && !speaking ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : speaking ? (
                    <Square className="h-4 w-4 fill-current" />
                  ) : (
                    <Volume2 className="h-4 w-4" />
                  )}
                  {loadingAudio && !speaking ? "Loading..." : speaking ? "Stop" : "Listen"}
                </Button>
              )}
              {copyText && (
                <Button variant="ghost" size="sm" onClick={handleCopy}>
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  {copied ? "Copied" : "Copy"}
                </Button>
              )}
            </div>
          </div>
          {children}
        </CardContent>
      </Card>
    </motion.div>
  );
}
