export type AvatarCategory = "men" | "women" | "boys" | "girls";

export interface PresetAvatar {
  id: string;
  url: string;
  label: string;
}

function avatarUrl(style: string, seed: string) {
  return `https://api.dicebear.com/7.x/${style}/png?seed=${encodeURIComponent(seed)}&size=128&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf`;
}

export const avatarCategories: { id: AvatarCategory; label: string; emoji: string }[] = [
  { id: "men", label: "Men", emoji: "👨" },
  { id: "women", label: "Women", emoji: "👩" },
  { id: "boys", label: "Boys", emoji: "👦" },
  { id: "girls", label: "Girls", emoji: "👧" },
];

export const presetAvatars: Record<AvatarCategory, PresetAvatar[]> = {
  men: [
    { id: "m1", label: "James", url: avatarUrl("notionists", "James") },
    { id: "m2", label: "Marcus", url: avatarUrl("notionists", "Marcus") },
    { id: "m3", label: "David", url: avatarUrl("adventurer", "David") },
    { id: "m4", label: "Alex", url: avatarUrl("adventurer", "Alex") },
    { id: "m5", label: "Ryan", url: avatarUrl("micah", "Ryan") },
    { id: "m6", label: "Omar", url: avatarUrl("micah", "Omar") },
    { id: "m7", label: "Chen", url: avatarUrl("notionists", "Chen") },
    { id: "m8", label: "Leo", url: avatarUrl("adventurer", "Leo") },
  ],
  women: [
    { id: "w1", label: "Sarah", url: avatarUrl("lorelei", "Sarah") },
    { id: "w2", label: "Emma", url: avatarUrl("lorelei", "Emma") },
    { id: "w3", label: "Priya", url: avatarUrl("lorelei", "Priya") },
    { id: "w4", label: "Nina", url: avatarUrl("lorelei-neutral", "Nina") },
    { id: "w5", label: "Lisa", url: avatarUrl("avataaars", "Lisa") },
    { id: "w6", label: "Mia", url: avatarUrl("lorelei", "Mia") },
    { id: "w7", label: "Aisha", url: avatarUrl("lorelei-neutral", "Aisha") },
    { id: "w8", label: "Kate", url: avatarUrl("lorelei", "Kate") },
  ],
  boys: [
    { id: "b1", label: "Tommy", url: avatarUrl("big-smile", "Tommy") },
    { id: "b2", label: "Jake", url: avatarUrl("big-smile", "Jake") },
    { id: "b3", label: "Ethan", url: avatarUrl("fun-emoji", "Ethan") },
    { id: "b4", label: "Noah", url: avatarUrl("adventurer-neutral", "Noah") },
    { id: "b5", label: "Sam", url: avatarUrl("big-smile", "Sam") },
    { id: "b6", label: "Ben", url: avatarUrl("fun-emoji", "Ben") },
  ],
  girls: [
    { id: "g1", label: "Lily", url: avatarUrl("big-smile", "Lily") },
    { id: "g2", label: "Zoe", url: avatarUrl("big-smile", "Zoe") },
    { id: "g3", label: "Ava", url: avatarUrl("fun-emoji", "Ava") },
    { id: "g4", label: "Ruby", url: avatarUrl("lorelei-neutral", "Ruby") },
    { id: "g5", label: "Chloe", url: avatarUrl("big-smile", "Chloe") },
    { id: "g6", label: "Maya", url: avatarUrl("fun-emoji", "Maya") },
  ],
};
