"use client";

import Link from "next/link";

import { usePostHogContext } from "@/components/providers/posthog-provider";
import { ANALYTICS_EVENTS } from "@/lib/analytics/events";

export function HeroCtas({ isAuthenticated }: { isAuthenticated: boolean }) {
  const { capture } = usePostHogContext();
  const primaryHref = isAuthenticated ? "/app" : "/sign-in";

  return (
    <div className="mt-8 flex flex-wrap items-center gap-3">
      <Link
        href={primaryHref}
        onClick={() => capture(ANALYTICS_EVENTS.landingCtaClicked, { placement: "hero", destination: primaryHref })}
        className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#07101f] transition hover:bg-[#d7e2ff]"
      >
        {isAuthenticated ? "Open workspace" : "Start a private workspace"}
      </Link>
      <button
        type="button"
        onClick={() => capture(ANALYTICS_EVENTS.landingCtaClicked, { placement: "hero", destination: "walkthrough" })}
        className="rounded-full border border-[#324166] px-6 py-3 text-sm text-[#bed0ff] transition hover:border-[#627dbe] hover:text-white"
      >
        Book product walkthrough
      </button>
    </div>
  );
}
