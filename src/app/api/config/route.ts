import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { isTrialBypassed } from "@/lib/server-config";

export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ bypassTrial: false });
  }

  return NextResponse.json({
    bypassTrial: isTrialBypassed(),
  });
}
