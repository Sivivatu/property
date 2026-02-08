import { SignUp } from "@clerk/nextjs";

import { isClerkConfigured } from "@/lib/auth/clerk";

export default function SignUpPage() {
  if (!isClerkConfigured()) {
    return (
      <main className="min-h-screen bg-app-shell px-6 py-20 text-app-ink">
        <div className="mx-auto max-w-lg rounded-3xl border border-white/10 bg-white/[0.03] p-8">
          <h1 className="font-display text-3xl text-white">Authentication not configured</h1>
          <p className="mt-4 text-sm text-app-muted">
            Add Clerk keys to `.env.local` (`NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` and `CLERK_SECRET_KEY`) to enable hosted sign-up.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-app-shell px-6 py-20 text-app-ink">
      <div className="mx-auto w-full max-w-md">
        <SignUp signInUrl="/sign-in" />
      </div>
    </main>
  );
}
