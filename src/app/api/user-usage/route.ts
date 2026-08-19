import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { getUserUsage, incrementToolUsage } from "@/lib/db";
import {
  assertCanUseTool,
  isValidToolName,
  UsageLimitError,
} from "@/lib/usage-guard";

export async function GET(request: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const tool_name = searchParams.get("tool_name") || undefined;

  if (tool_name && !isValidToolName(tool_name)) {
    return NextResponse.json({ error: "Invalid tool_name" }, { status: 400 });
  }

  try {
    const records = await getUserUsage(user.id, tool_name);
    return NextResponse.json(records);
  } catch {
    return NextResponse.json({ error: "Failed to fetch usage" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: { tool_name?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { tool_name } = body;
  if (!tool_name || !isValidToolName(tool_name)) {
    return NextResponse.json({ error: "Valid tool_name required" }, { status: 400 });
  }

  try {
    await assertCanUseTool(user.id, tool_name);
  } catch (e) {
    if (e instanceof UsageLimitError) {
      return NextResponse.json({ error: e.message }, { status: 403 });
    }
    throw e;
  }

  try {
    const updated = await incrementToolUsage(user.id, tool_name);
    return NextResponse.json(updated, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to track usage" }, { status: 500 });
  }
}
