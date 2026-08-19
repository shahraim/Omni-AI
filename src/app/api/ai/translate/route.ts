import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { LANGUAGES } from "@/lib/constants";
import { translateText, PROVIDER_LABELS } from "@/lib/ai/providers";
import {
  assertCanUseTool,
  trackToolUsage,
  UsageLimitError,
} from "@/lib/usage-guard";

const MAX_TEXT_LENGTH = 5000;

export async function POST(request: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await assertCanUseTool(user.id, "translator");
  } catch (e) {
    if (e instanceof UsageLimitError) {
      return NextResponse.json({ error: e.message }, { status: 403 });
    }
    throw e;
  }

  let body: { text?: string; sourceLang?: string; targetLang?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { text, sourceLang, targetLang } = body;
  if (!text || !sourceLang || !targetLang) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  if (text.length > MAX_TEXT_LENGTH) {
    return NextResponse.json({ error: "Text too long (max 5000 characters)" }, { status: 400 });
  }

  const sourceName = LANGUAGES.find((l) => l.code === sourceLang)?.name || sourceLang;
  const targetName = LANGUAGES.find((l) => l.code === targetLang)?.name || targetLang;

  const result = await translateText(text, sourceLang, targetLang, sourceName, targetName);

  if (!result.demo) {
    await trackToolUsage(user.id, "translator");
  }

  return NextResponse.json({
    translation: result.data,
    demo: result.demo,
    provider: result.provider,
    providerLabel: PROVIDER_LABELS[result.provider],
  });
}
