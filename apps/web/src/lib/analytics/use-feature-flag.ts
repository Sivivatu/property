"use client";

import { usePostHogContext } from "@/components/providers/posthog-provider";

export function useFeatureFlag(flagKey: string, fallback = false): boolean {
  const { isFeatureEnabled } = usePostHogContext();

  const value = isFeatureEnabled(flagKey);

  return typeof value === "boolean" ? value : fallback;
}
