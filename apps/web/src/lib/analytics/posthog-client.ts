import posthog from "posthog-js";

export type PostHogBootstrap = {
  distinctId: string;
  featureFlags: Record<string, boolean | string>;
};

export function initializePostHogClient(bootstrap: PostHogBootstrap) {
  const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  const host = process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://eu.i.posthog.com";

  if (!key) {
    return null;
  }

  posthog.init(key, {
    api_host: host,
    defaults: "2025-05-24",
    bootstrap: {
      distinctID: bootstrap.distinctId,
      featureFlags: bootstrap.featureFlags
    },
    capture_pageview: true,
    capture_pageleave: true,
    person_profiles: "identified_only"
  });

  return posthog;
}

export { posthog };
