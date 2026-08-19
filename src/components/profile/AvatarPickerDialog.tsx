"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Camera, Loader2, Upload, Check } from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  avatarCategories,
  presetAvatars,
  type AvatarCategory,
} from "@/lib/preset-avatars";

interface AvatarPickerDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentAvatarUrl?: string;
  onSuccess: () => void;
}

export function AvatarPickerDialog({
  open,
  onOpenChange,
  currentAvatarUrl,
  onSuccess,
}: AvatarPickerDialogProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [category, setCategory] = useState<AvatarCategory>("men");
  const [selectedUrl, setSelectedUrl] = useState<string | null>(null);
  const [uploadPreview, setUploadPreview] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const activeUrl = uploadPreview || selectedUrl;

  const handleOpenChange = (next: boolean) => {
    if (!next) {
      setSelectedUrl(null);
      setUploadPreview(null);
      setCategory("men");
    }
    onOpenChange(next);
  };

  const handleSelectPreset = (url: string) => {
    setUploadPreview(null);
    setSelectedUrl(url);
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file");
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      toast.error("Image must be under 2MB");
      return;
    }

    setUploading(true);
    setSelectedUrl(null);
    setUploadPreview(URL.createObjectURL(file));

    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Upload failed");
        setUploadPreview(null);
        return;
      }
      setSelectedUrl(`${window.location.origin}${data.file_url}`);
      toast.success("Photo uploaded — click Save to apply");
    } catch {
      toast.error("Upload failed");
      setUploadPreview(null);
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const handleSave = async () => {
    if (!selectedUrl) {
      toast.error("Pick an avatar or upload a photo first");
      return;
    }

    setSaving(true);
    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ avatar_url: selectedUrl }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to save avatar");
        return;
      }
      toast.success("Avatar updated!");
      onSuccess();
      handleOpenChange(false);
    } catch {
      toast.error("Something went wrong");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-md overflow-hidden p-0 sm:max-w-lg">
        <DialogHeader className="border-b border-border px-6 pb-4 pt-6">
          <DialogTitle>Change Avatar</DialogTitle>
          <DialogDescription>
            Choose a preset avatar or upload your own photo
          </DialogDescription>
        </DialogHeader>

        <div className="px-6 pt-4">
          {/* Preview */}
          <div className="mb-5 flex justify-center">
            <div className="relative">
              <div className="h-20 w-20 overflow-hidden rounded-full ring-4 ring-primary/20 ring-offset-2 ring-offset-background">
                {activeUrl || currentAvatarUrl ? (
                  <Image
                    src={activeUrl || currentAvatarUrl!}
                    alt="Avatar preview"
                    width={80}
                    height={80}
                    className="h-full w-full object-cover"
                    unoptimized
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-muted">
                    <Camera className="h-8 w-8 text-muted-foreground" />
                  </div>
                )}
              </div>
              {(uploading || saving) && (
                <div className="absolute inset-0 flex items-center justify-center rounded-full bg-black/40">
                  <Loader2 className="h-6 w-6 animate-spin text-white" />
                </div>
              )}
            </div>
          </div>

          {/* Category tabs */}
          <div className="mb-4 flex gap-1.5 overflow-x-auto rounded-xl bg-muted/50 p-1">
            {avatarCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={cn(
                  "flex flex-1 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-xs font-medium transition-all duration-200 sm:text-sm",
                  category === cat.id
                    ? "bg-card text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <span>{cat.emoji}</span>
                {cat.label}
              </button>
            ))}
          </div>

          {/* Avatar grid */}
          <div className="grid max-h-[220px] grid-cols-4 gap-2.5 overflow-y-auto pr-1 sm:grid-cols-4">
            {presetAvatars[category].map((avatar) => {
              const isSelected = selectedUrl === avatar.url && !uploadPreview;
              return (
                <button
                  key={avatar.id}
                  type="button"
                  title={avatar.label}
                  onClick={() => handleSelectPreset(avatar.url)}
                  className={cn(
                    "group relative cursor-pointer overflow-hidden rounded-xl border-2 transition-all duration-200 hover:scale-105 hover:shadow-md",
                    isSelected
                      ? "border-primary shadow-md shadow-primary/20"
                      : "border-transparent hover:border-primary/30"
                  )}
                >
                  <Image
                    src={avatar.url}
                    alt={avatar.label}
                    width={80}
                    height={80}
                    className="aspect-square w-full object-cover"
                    unoptimized
                  />
                  {isSelected && (
                    <div className="absolute inset-0 flex items-center justify-center bg-primary/20">
                      <div className="rounded-full bg-primary p-0.5">
                        <Check className="h-3.5 w-3.5 text-white" />
                      </div>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer actions */}
        <div className="mt-4 space-y-2.5 border-t border-border bg-muted/20 px-6 py-4">
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleUpload}
          />
          <Button
            type="button"
            variant="outline"
            className="w-full gap-2"
            onClick={() => fileRef.current?.click()}
            disabled={uploading || saving}
          >
            {uploading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Upload className="h-4 w-4" />
            )}
            Upload Your Photo
          </Button>
          <Button
            type="button"
            className="w-full"
            onClick={handleSave}
            disabled={!selectedUrl || saving || uploading}
          >
            {saving ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Saving...
              </>
            ) : (
              "Save Avatar"
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
