/** Friendly messages for Supabase auth / network failures */

export function getAuthErrorMessage(error: unknown, fallback = "Something went wrong"): string {
  if (!error) return fallback;

  const message =
    typeof error === "string"
      ? error
      : error instanceof Error
        ? error.message
        : typeof error === "object" && error !== null && "message" in error
          ? String((error as { message: unknown }).message)
          : fallback;

  const lower = message.toLowerCase();

  if (
    lower.includes("failed to fetch") ||
    lower.includes("fetch failed") ||
    lower.includes("networkerror") ||
    lower.includes("network request failed") ||
    lower.includes("load failed") ||
    lower === "failed to fetch"
  ) {
    return "Cannot reach Supabase. Your project URL may be wrong, paused, or deleted. Check NEXT_PUBLIC_SUPABASE_URL in .env.";
  }

  if (lower.includes("invalid login credentials")) {
    return "Invalid email or password";
  }

  if (lower.includes("user already registered") || lower.includes("already been registered")) {
    return "An account with this email already exists. Try signing in.";
  }

  if (lower.includes("email not confirmed")) {
    return "Please confirm your email before signing in.";
  }

  if (lower.includes("password should be") || lower.includes("password")) {
    return message;
  }

  return message || fallback;
}

export function getSupabaseConfigHint(): string | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  if (!url || url.includes("your-project")) {
    return "Supabase is not configured. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.";
  }
  return null;
}
