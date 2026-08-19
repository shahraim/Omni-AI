import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { imageToPrompt, imageToPromptFromBase64, PROVIDER_LABELS } from "@/lib/ai/providers";
import {
  assertCanUseTool,
  trackToolUsage,
  UsageLimitError,
} from "@/lib/usage-guard";

const MAX_BASE64_LENGTH = 7_000_000; // ~5MB image

export async function POST(request: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await assertCanUseTool(user.id, "image-to-prompt");
  } catch (e) {
    if (e instanceof UsageLimitError) {
      return NextResponse.json({ error: e.message }, { status: 403 });
    }
    throw e;
  }

  let body: { imageUrl?: string; imageBase64?: string; mimeType?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { imageUrl, imageBase64, mimeType } = body;

  if (!imageUrl && !imageBase64) {
    return NextResponse.json({ error: "Image required" }, { status: 400 });
  }

  if (imageBase64 && imageBase64.length > MAX_BASE64_LENGTH) {
    return NextResponse.json({ error: "Image too large (max 5MB)" }, { status: 400 });
  }

  const result = imageBase64
    ? await imageToPromptFromBase64(imageBase64, mimeType || "image/jpeg")
    : await imageToPrompt(imageUrl!);

  if (!result.demo) {
    await trackToolUsage(user.id, "image-to-prompt");
  }

  return NextResponse.json({
    prompt: result.data,
    demo: result.demo,
    provider: result.provider,
    providerLabel: PROVIDER_LABELS[result.provider],
  });
}
