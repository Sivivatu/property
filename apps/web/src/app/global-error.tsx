"use client";

import * as Sentry from "@sentry/nextjs";
import Error from "next/error";
import { useEffect } from "react";

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <html lang="en-GB">
      <body>
        <main className="flex min-h-screen items-center justify-center bg-app-shell px-6 text-app-ink">
          <div className="max-w-lg rounded-3xl border border-white/10 bg-white/[0.03] p-8">
            <h1 className="font-display text-3xl text-white">Something went wrong</h1>
            <p className="mt-4 text-sm text-app-muted">The issue has been logged for review. You can retry now.</p>
            <button
              type="button"
              onClick={reset}
              className="mt-6 rounded-full border border-[#324166] px-5 py-2 text-sm text-[#bed0ff] transition hover:border-[#627dbe] hover:text-white"
            >
              Try again
            </button>
          </div>
        </main>
      </body>
    </html>
  );
}
