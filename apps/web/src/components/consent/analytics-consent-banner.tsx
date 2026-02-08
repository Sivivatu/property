"use client";

import { usePostHogContext } from "@/components/providers/posthog-provider";

export function AnalyticsConsentBanner() {
  const { consent, setConsent } = usePostHogContext();

  if (consent !== "unset") {
    return null;
  }

  return (
    <aside
      className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-3xl rounded-2xl border border-white/15 bg-[#0a1226]/95 p-4 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.8)] backdrop-blur-xl"
      aria-label="Analytics consent"
    >
      <p className="text-sm text-[#d5e1ff]">
        We use privacy-aware analytics and feature flags to improve product decisions. Choose whether to enable tracking.
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setConsent("accepted")}
          className="rounded-full bg-[#c8f9ee] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#081119]"
        >
          Accept analytics
        </button>
        <button
          type="button"
          onClick={() => setConsent("declined")}
          className="rounded-full border border-[#45557f] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#c7d5ff]"
        >
          Decline analytics
        </button>
      </div>
    </aside>
  );
}
