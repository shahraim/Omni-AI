"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { ScanEye, Upload } from "lucide-react";
import { toast } from "sonner";
import { ToolHeader, ToolPanel } from "@/components/shared/ToolHeader";
import { UsageBanner } from "@/components/shared/UsageBanner";
import { ResultCard } from "@/components/shared/ResultCard";
import { LoadingSkeleton } from "@/components/shared/LoadingSkeleton";
import { Button } from "@/components/ui/button";
import { useUsageTracker } from "@/hooks/useUsageTracker";

export default function ImageToPromptPage() {
  const [preview, setPreview] = useState("");
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const previewRef = useRef("");
  const tracker = useUsageTracker("image-to-prompt");

  useEffect(() => {
    return () => {
      if (previewRef.current) URL.revokeObjectURL(previewRef.current);
    };
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (previewRef.current) URL.revokeObjectURL(previewRef.current);
    const url = URL.createObjectURL(file);
    previewRef.current = url;
    setPreview(url);
    setPrompt("");
  };

  const handleAnalyze = async () => {
    const file = fileRef.current?.files?.[0];
    if (!file) {
      toast.error("Please upload an image");
      return;
    }
    if (!tracker.canUse) {
      toast.error("Free trial limit reached");
      return;
    }

    setLoading(true);
    try {
      const base64 = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
          const result = reader.result as string;
          resolve(result.split(",")[1] || "");
        };
        reader.onerror = () => reject(new Error("Failed to read file"));
        reader.readAsDataURL(file);
      });

      const res = await fetch("/api/ai/image-to-prompt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageBase64: base64,
          mimeType: file.type || "image/jpeg",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Analysis failed");
        return;
      }

      setPrompt(data.prompt);
      if (data.demo) toast.warning("Analysis failed — check HUGGINGFACE_API_KEY and restart dev server");
      else {
        tracker.refreshUsage();
        toast.success(`Prompt generated via ${data.providerLabel || "AI"}`);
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
        icon={ScanEye}
        title="Image to Prompt"
        description="Upload an image and get an AI-generated prompt"
        gradient="from-amber-500 to-orange-600"
      />
      <UsageBanner
        hasSubscription={tracker.hasSubscription}
        bypassTrial={tracker.bypassTrial}
        remainingFree={tracker.remainingFree}
        canUse={tracker.canUse}
        freeTrialLimit={tracker.FREE_TRIAL_LIMIT}
      />

      <ToolPanel>
        <div
          className="mb-5 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/30 p-8 transition-all duration-200 hover:border-primary/40 hover:bg-primary/5 hover:shadow-md"
          onClick={() => tracker.canUse && fileRef.current?.click()}
        >
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} disabled={!tracker.canUse} />
          {preview ? (
            <Image src={preview} alt="Preview" width={300} height={300} className="max-h-64 rounded-xl object-contain" unoptimized />
          ) : (
            <>
              <Upload className="mb-3 h-10 w-10 text-muted-foreground" />
              <p className="text-sm font-medium text-foreground">Click to upload an image</p>
              <p className="mt-1 text-xs text-muted-foreground">PNG, JPG, WEBP supported</p>
            </>
          )}
        </div>

        <Button onClick={handleAnalyze} disabled={!tracker.canUse || loading || !preview} size="lg">
          {loading ? "Analyzing..." : "Generate Prompt"}
        </Button>
      </ToolPanel>

      {loading && <LoadingSkeleton message="Analyzing your image..." />}
      {prompt && !loading && (
        <div className="mt-6">
          <ResultCard copyText={prompt} label="Generated Prompt">
            <p className="text-sm leading-relaxed">{prompt}</p>
          </ResultCard>
        </div>
      )}
    </div>
  );
}
