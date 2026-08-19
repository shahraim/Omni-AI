"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ImageIcon, Download, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { ToolHeader, ToolPanel } from "@/components/shared/ToolHeader";
import { UsageBanner } from "@/components/shared/UsageBanner";
import { ImageGenerationSkeleton } from "@/components/shared/ImageGenerationSkeleton";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useUsageTracker } from "@/hooks/useUsageTracker";

export default function ImageGeneratorPage() {
  const [prompt, setPrompt] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [generating, setGenerating] = useState(false);
  const [imageLoading, setImageLoading] = useState(false);
  const tracker = useUsageTracker("image-generator");

  const showSkeleton = generating || imageLoading;

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast.error("Please enter a prompt");
      return;
    }
    if (!tracker.canUse) {
      toast.error("Free trial limit reached");
      return;
    }

    setGenerating(true);
    setImageUrl("");
    setImageLoading(false);
    try {
      const res = await fetch("/api/ai/generate-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Generation failed");
        return;
      }
      setImageLoading(true);
      setImageUrl(data.url);
      if (data.demo) toast.warning("Image generation failed — try again");
      else {
        tracker.refreshUsage();
        toast.success(`Generated via ${data.providerLabel || "AI"}`);
      }
    } catch {
      toast.error("Something went wrong");
    } finally {
      setGenerating(false);
    }
  };

  const handleImageLoad = () => {
    setImageLoading(false);
  };

  const handleImageError = () => {
    setImageLoading(false);
    toast.error("Failed to load image — try again");
    setImageUrl("");
  };

  const handleDownload = async () => {
    if (!imageUrl) return;
    try {
      const res = await fetch(imageUrl);
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `omni-ai-${Date.now()}.png`;
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      toast.error("Download failed");
    }
  };

  return (
    <div>
      <ToolHeader
        icon={ImageIcon}
        title="Image Generator"
        description="Create stunning AI images from text prompts"
        gradient="from-blue-500 to-cyan-600"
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
            <Label htmlFor="prompt" className="text-sm font-semibold">Prompt</Label>
            <Textarea
              id="prompt"
              placeholder="Describe the image you want to create... e.g. 'A serene mountain lake at sunset with aurora borealis'"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={4}
              disabled={!tracker.canUse || showSkeleton}
              className="resize-none"
            />
          </div>
          <Button
            onClick={handleGenerate}
            disabled={!tracker.canUse || showSkeleton}
            size="lg"
            className="gap-2"
          >
            <Sparkles className="h-4 w-4" />
            {showSkeleton ? "Generating..." : "Generate Image"}
          </Button>
        </div>
      </ToolPanel>

      <AnimatePresence mode="wait">
        {showSkeleton && (
          <motion.div
            key="skeleton"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="mt-6"
          >
            <ImageGenerationSkeleton
              message={generating ? "Generating image..." : "Loading image..."}
              prompt={prompt}
            />
          </motion.div>
        )}

        {imageUrl && !showSkeleton && (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="mt-6"
          >
            <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-lg">
              <div className="relative max-h-[600px] overflow-hidden">
                <Image
                  src={imageUrl}
                  alt={`AI generated: ${prompt.slice(0, 80)}`}
                  width={1024}
                  height={1024}
                  className="h-auto max-h-[600px] w-full object-contain"
                  unoptimized
                  onLoad={handleImageLoad}
                  onError={handleImageError}
                />
              </div>
              <div className="flex items-center justify-between border-t border-border px-4 py-3">
                <p className="truncate text-sm text-muted-foreground">{prompt}</p>
                <Button variant="outline" size="sm" onClick={handleDownload} className="ml-3 shrink-0 gap-1.5">
                  <Download className="h-3.5 w-3.5" />
                  Download
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Preload image while skeleton is visible */}
      {imageUrl && imageLoading && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={imageUrl}
          alt=""
          className="hidden"
          onLoad={handleImageLoad}
          onError={handleImageError}
        />
      )}
    </div>
  );
}
