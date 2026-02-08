"use client";

import { AnalyticsConsentBanner } from "@/components/consent/analytics-consent-banner";
import { PostHogProvider } from "@/components/providers/posthog-provider";
import type { PostHogBootstrap } from "@/lib/analytics/posthog-client";

export function AppProviders({ children, posthogBootstrap }: { children: React.ReactNode; posthogBootstrap: PostHogBootstrap }) {
  return (
    <PostHogProvider bootstrap={posthogBootstrap}>
      {children}
      <AnalyticsConsentBanner />
    </PostHogProvider>
  );
}
