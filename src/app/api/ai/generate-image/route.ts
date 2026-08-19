import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { generateImage, PROVIDER_LABELS } from "@/lib/ai/providers";
import {
  assertCanUseTool,
  trackToolUsage,
  UsageLimitError,
} from "@/lib/usage-guard";

const MAX_PROMPT_LENGTH = 2000;

export async function POST(request: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await assertCanUseTool(user.id, "image-generator");
  } catch (e) {
    if (e instanceof UsageLimitError) {
      return NextResponse.json({ error: e.message }, { status: 403 });
    }
    throw e;
  }

  let body: { prompt?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { prompt } = body;
  if (!prompt?.trim()) {
    return NextResponse.json({ error: "Prompt required" }, { status: 400 });
  }

  if (prompt.length > MAX_PROMPT_LENGTH) {
    return NextResponse.json({ error: "Prompt too long (max 2000 characters)" }, { status: 400 });
  }

  const result = await generateImage(prompt);

  if (!result.demo) {
    await trackToolUsage(user.id, "image-generator");
  }

  return NextResponse.json({
    url: result.data,
    demo: result.demo,
    provider: result.provider,
    providerLabel: PROVIDER_LABELS[result.provider],
  });
}
