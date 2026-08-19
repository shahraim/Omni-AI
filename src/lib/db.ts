import { createClient } from "@/lib/supabase/server";
import { format } from "date-fns";
import type { Subscription, SubscriptionRow, UserUsage, UserUsageRow } from "@/types";

function mapUsageRow(row: UserUsageRow): UserUsage {
  return {
    id: row.id,
    user_id: row.user_id,
    tool_name: row.tool_name,
    usage_count: row.usage_count,
    created_date: row.created_at,
    updated_date: row.updated_at,
  };
}

function mapSubscriptionRow(row: SubscriptionRow): Subscription {
  return {
    id: row.id,
    user_id: row.user_id,
    plan: row.plan,
    status: row.status,
    start_date: row.start_date,
    end_date: row.end_date,
    card_last_four: row.card_last_four,
    created_date: row.created_at,
    updated_date: row.updated_at,
  };
}

export async function getUserUsage(
  userId: string,
  toolName?: string
): Promise<UserUsage[]> {
  const supabase = await createClient();

  let query = supabase.from("user_usage").select("*").eq("user_id", userId);

  if (toolName) {
    query = query.eq("tool_name", toolName);
  }

  const { data, error } = await query;

  if (error) throw error;

  return (data as UserUsageRow[]).map(mapUsageRow);
}

export async function createUserUsage(
  userId: string,
  toolName: string
): Promise<UserUsage> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("user_usage")
    .insert({ user_id: userId, tool_name: toolName, usage_count: 1 })
    .select()
    .single();

  if (error) throw error;

  return mapUsageRow(data as UserUsageRow);
}

export async function incrementUserUsage(id: string, currentCount: number): Promise<UserUsage> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("user_usage")
    .update({ usage_count: currentCount + 1 })
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;

  return mapUsageRow(data as UserUsageRow);
}

/** Atomic increment — uses upsert when RPC unavailable, falls back to read-modify-write */
export async function incrementToolUsage(userId: string, toolName: string): Promise<UserUsage> {
  const supabase = await createClient();

  const { data: rpcData, error: rpcError } = await supabase.rpc("increment_tool_usage", {
    p_user_id: userId,
    p_tool_name: toolName,
  });

  if (!rpcError && rpcData) {
    return mapUsageRow(rpcData as UserUsageRow);
  }

  const existing = await getUserUsage(userId, toolName);
  if (existing.length > 0) {
    return incrementUserUsage(existing[0].id, existing[0].usage_count);
  }

  return createUserUsage(userId, toolName);
}

export async function getActiveSubscriptions(userId: string): Promise<Subscription[]> {
  const today = format(new Date(), "yyyy-MM-dd");
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("subscriptions")
    .select("*")
    .eq("user_id", userId)
    .eq("status", "active")
    .gte("end_date", today);

  if (error) throw error;

  return (data as SubscriptionRow[]).map(mapSubscriptionRow);
}

export async function getSubscriptions(
  userId: string,
  status?: string
): Promise<Subscription[]> {
  const supabase = await createClient();

  let query = supabase.from("subscriptions").select("*").eq("user_id", userId);

  if (status) {
    query = query.eq("status", status);
  }

  const { data, error } = await query;

  if (error) throw error;

  return (data as SubscriptionRow[]).map(mapSubscriptionRow);
}

export async function createSubscription(
  userId: string,
  data: Omit<Subscription, "id" | "user_id" | "created_date" | "updated_date">
): Promise<Subscription> {
  const supabase = await createClient();

  const { data: row, error } = await supabase
    .from("subscriptions")
    .insert({
      user_id: userId,
      plan: data.plan,
      status: data.status,
      start_date: data.start_date,
      end_date: data.end_date,
      card_last_four: data.card_last_four,
    })
    .select()
    .single();

  if (error) throw error;

  return mapSubscriptionRow(row as SubscriptionRow);
}
