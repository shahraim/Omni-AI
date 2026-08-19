const ALLOWED_AVATAR_PREFIXES = [
  "https://api.dicebear.com/",
  "/uploads/",
];

export function isAllowedAvatarUrl(url: string): boolean {
  if (!url || typeof url !== "string") return false;
  if (url.startsWith("javascript:") || url.startsWith("data:")) return false;
  return ALLOWED_AVATAR_PREFIXES.some((prefix) => url.startsWith(prefix));
}
