import type { ProfileRow, UserPublic } from "@/types";

export function profileToPublicUser(profile: ProfileRow): UserPublic {
  return {
    id: profile.id,
    email: profile.email,
    full_name: profile.full_name,
    role: profile.role,
    auth_provider: profile.auth_provider ?? undefined,
    avatar_url: profile.avatar_url ?? undefined,
    created_date: profile.created_at,
  };
}
