import { addDays, addMonths, addYears, format } from "date-fns";
import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { createSubscription, getActiveSubscriptions } from "@/lib/db";
import type { SubscriptionPlan } from "@/types";

export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const subscriptions = await getActiveSubscriptions(user.id);
    return NextResponse.json(subscriptions);
  } catch {
    return NextResponse.json({ error: "Failed to fetch subscriptions" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: { plan?: string; card_last_four?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { plan, card_last_four } = body;

  if (!plan || !card_last_four) {
    return NextResponse.json({ error: "Plan and card required" }, { status: 400 });
  }

  const now = new Date();
  let endDate: Date;

  switch (plan as SubscriptionPlan) {
    case "weekly":
      endDate = addDays(now, 7);
      break;
    case "monthly":
      endDate = addMonths(now, 1);
      break;
    case "yearly":
      endDate = addYears(now, 1);
      break;
    default:
      return NextResponse.json({ error: "Invalid plan" }, { status: 400 });
  }

  try {
    const supabase = await createClient();
    await supabase
      .from("subscriptions")
      .update({ status: "cancelled" })
      .eq("user_id", user.id)
      .eq("status", "active");

    const subscription = await createSubscription(user.id, {
      plan: plan as SubscriptionPlan,
      status: "active",
      start_date: format(now, "yyyy-MM-dd"),
      end_date: format(endDate, "yyyy-MM-dd"),
      card_last_four,
    });

    return NextResponse.json(subscription, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to create subscription" }, { status: 500 });
  }
}
