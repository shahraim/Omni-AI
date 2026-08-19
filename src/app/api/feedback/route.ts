import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import type { Feedback, FeedbackCategory, FeedbackRow } from "@/types";

const CATEGORIES: FeedbackCategory[] = ["feedback", "complaint", "suggestion", "bug"];
const MAX_SUBJECT = 120;
const MAX_MESSAGE = 2000;

function mapRow(row: FeedbackRow): Feedback {
  return {
    id: row.id,
    user_id: row.user_id,
    user_email: row.user_email,
    user_name: row.user_name,
    category: row.category,
    subject: row.subject,
    message: row.message,
    status: row.status,
    admin_reply: row.admin_reply,
    created_date: row.created_at,
    updated_date: row.updated_at,
  };
}

/** List current user's feedback (with any admin replies) */
export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("feedback")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(50);

  if (error) {
    return NextResponse.json(
      { error: "Failed to load feedback. Make sure the feedback table exists in Supabase." },
      { status: 500 }
    );
  }

  return NextResponse.json((data as FeedbackRow[]).map(mapRow));
}

/** Submit feedback / complaint / suggestion / bug report */
export async function POST(request: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: { category?: string; subject?: string; message?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const category = (body.category ?? "feedback") as FeedbackCategory;
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!CATEGORIES.includes(category)) {
    return NextResponse.json({ error: "Invalid category" }, { status: 400 });
  }
  if (!subject || subject.length > MAX_SUBJECT) {
    return NextResponse.json(
      { error: `Subject is required (max ${MAX_SUBJECT} characters)` },
      { status: 400 }
    );
  }
  if (!message || message.length < 10 || message.length > MAX_MESSAGE) {
    return NextResponse.json(
      { error: `Message must be between 10 and ${MAX_MESSAGE} characters` },
      { status: 400 }
    );
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("feedback")
    .insert({
      user_id: user.id,
      user_email: user.email,
      user_name: user.full_name,
      category,
      subject,
      message,
      status: "open",
    })
    .select()
    .single();

  if (error) {
    console.error("feedback insert:", error);
    return NextResponse.json(
      {
        error:
          "Could not save feedback. Run supabase/feedback.sql in your Supabase SQL Editor first.",
      },
      { status: 500 }
    );
  }

  return NextResponse.json(mapRow(data as FeedbackRow), { status: 201 });
}
