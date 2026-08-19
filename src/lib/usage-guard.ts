import { FREE_MODE, FREE_TRIAL_LIMIT, TOOL_NAMES, type ToolName } from "@/lib/constants";
import { getActiveSubscriptions, getUserUsage, incrementToolUsage } from "@/lib/db";
import { isFreeMode, isTrialBypassed } from "@/lib/server-config";

export class UsageLimitError extends Error {
  readonly status = 403;

  constructor() {
    super("Free trial limit reached");
    this.name = "UsageLimitError";
  }
}

export function isValidToolName(value: string): value is ToolName {
  return (TOOL_NAMES as readonly string[]).includes(value);
}

export async function userHasActiveSubscription(userId: string): Promise<boolean> {
  if (isFreeMode() || FREE_MODE) return true;
  const subs = await getActiveSubscriptions(userId);
  return subs.length > 0;
}

export async function getToolUsageCount(userId: string, toolName: ToolName): Promise<number> {
  const records = await getUserUsage(userId, toolName);
  return records[0]?.usage_count ?? 0;
}

export async function canUseTool(userId: string, toolName: ToolName): Promise<boolean> {
  if (isFreeMode() || FREE_MODE || isTrialBypassed()) return true;
  if (await userHasActiveSubscription(userId)) return true;
  const count = await getToolUsageCount(userId, toolName);
  return count < FREE_TRIAL_LIMIT;
}

export async function assertCanUseTool(userId: string, toolName: ToolName): Promise<void> {
  if (!(await canUseTool(userId, toolName))) {
    throw new UsageLimitError();
  }
}

export async function trackToolUsage(userId: string, toolName: ToolName): Promise<void> {
  await incrementToolUsage(userId, toolName);
}

export function usageLimitJsonResponse() {
  return Response.json({ error: "Free trial limit reached" }, { status: 403 });
}
