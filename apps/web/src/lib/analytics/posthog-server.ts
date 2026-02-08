import "server-only";

import { PostHog } from "posthog-node";

import type { PostHogBootstrap } from "./posthog-client";

const DEFAULT_HOST = "https://eu.i.posthog.com";

export async function getPostHogBootstrap(distinctId: string): Promise<PostHogBootstrap> {
  const projectApiKey = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  const host = process.env.NEXT_PUBLIC_POSTHOG_HOST || DEFAULT_HOST;
  const personalApiKey = process.env.POSTHOG_PERSONAL_API_KEY;

  if (!projectApiKey) {
    return {
      distinctId,
      featureFlags: {}
    };
  }

  const posthog = new PostHog(
    projectApiKey,
    {
      host,
      flushAt: 1,
      flushInterval: 0,
      personalApiKey
    } as unknown as ConstructorParameters<typeof PostHog>[1]
  );

  try {
    const response = await (posthog as unknown as {
      getAllFlagsAndPayloads?: (
        targetDistinctId: string,
        options?: { personProperties?: Record<string, string>; onlyEvaluateLocally?: boolean }
      ) => Promise<{ featureFlags?: Record<string, boolean | string> }>;
    }).getAllFlagsAndPayloads?.(distinctId, {
      personProperties: {},
      onlyEvaluateLocally: false
    });

    return {
      distinctId,
      featureFlags: response?.featureFlags ?? {}
    };
  } catch {
    return {
      distinctId,
      featureFlags: {}
    };
  } finally {
    await posthog.shutdown();
  }
}
