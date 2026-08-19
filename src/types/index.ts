export type UserRole = "admin" | "user";
export type AuthProvider = "email" | "google";

export interface UserPublic {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
  auth_provider?: AuthProvider;
  avatar_url?: string;
  created_date: string;
}

export interface UserUsage {
  id: string;
  user_id: string;
  tool_name: string;
  usage_count: number;
  created_date: string;
  updated_date: string;
}

export type SubscriptionPlan = "weekly" | "monthly" | "yearly";
export type SubscriptionStatus = "active" | "expired" | "cancelled";

export interface Subscription {
  id: string;
  user_id: string;
  plan: SubscriptionPlan;
  status: SubscriptionStatus;
  start_date: string;
  end_date: string;
  card_last_four: string;
  created_date: string;
  updated_date: string;
}

export interface ProfileRow {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
  avatar_url: string | null;
  auth_provider: AuthProvider | null;
  created_at: string;
  updated_at: string;
}

export interface UserUsageRow {
  id: string;
  user_id: string;
  tool_name: string;
  usage_count: number;
  created_at: string;
  updated_at: string;
}

export interface SubscriptionRow {
  id: string;
  user_id: string;
  plan: SubscriptionPlan;
  status: SubscriptionStatus;
  start_date: string;
  end_date: string;
  card_last_four: string;
  created_at: string;
  updated_at: string;
}

export type FeedbackCategory = "feedback" | "complaint" | "suggestion" | "bug";
export type FeedbackStatus = "open" | "in_progress" | "resolved" | "closed";

export interface Feedback {
  id: string;
  user_id: string;
  user_email: string;
  user_name: string | null;
  category: FeedbackCategory;
  subject: string;
  message: string;
  status: FeedbackStatus;
  admin_reply: string | null;
  created_date: string;
  updated_date: string;
}

export interface FeedbackRow {
  id: string;
  user_id: string;
  user_email: string;
  user_name: string | null;
  category: FeedbackCategory;
  subject: string;
  message: string;
  status: FeedbackStatus;
  admin_reply: string | null;
  created_at: string;
  updated_at: string;
}
