import "server-only";

import { auth } from "@clerk/nextjs/server";

export type OptionalAuthState = {
  userId: string | null;
  isAuthenticated: boolean;
  isClerkConfigured: boolean;
};

export function isClerkConfigured(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY && process.env.CLERK_SECRET_KEY);
}

export async function getOptionalAuthState(): Promise<OptionalAuthState> {
  if (!isClerkConfigured()) {
    return {
      userId: null,
      isAuthenticated: false,
      isClerkConfigured: false
    };
  }

  const { userId } = await auth();

  return {
    userId,
    isAuthenticated: Boolean(userId),
    isClerkConfigured: true
  };
}
