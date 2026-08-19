import { createClient } from "@/lib/supabase/server";
import { profileToPublicUser } from "@/lib/profile";
import type { ProfileRow, UserPublic } from "@/types";

export async function getSessionUser(): Promise<UserPublic | null> {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (!profile) return null;

  return profileToPublicUser(profile as ProfileRow);
}
