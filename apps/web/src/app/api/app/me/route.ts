import { auth, currentUser } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

import { isClerkConfigured } from "@/lib/auth/clerk";

export async function GET() {
  if (!isClerkConfigured()) {
    return NextResponse.json({ error: "Clerk is not configured" }, { status: 503 });
  }

  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await currentUser();

    return NextResponse.json({
      userId,
      emailAddress: user?.emailAddresses[0]?.emailAddress ?? null,
      firstName: user?.firstName ?? null,
      lastName: user?.lastName ?? null
    });
  } catch (error) {
    console.error("Failed to resolve current user profile", error);
    return NextResponse.json({ error: "Unexpected server error" }, { status: 500 });
  }
}
