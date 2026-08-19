import { redirect } from "next/navigation";

/** Subscription plans are disabled while the app is fully free */
export default function SubscriptionPage() {
  redirect("/home");
}
