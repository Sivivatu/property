"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";

import type { AnalyticsEventName } from "@/lib/analytics/events";
import { ANALYTICS_EVENTS } from "@/lib/analytics/events";
import { readConsent, type AnalyticsConsentStatus, writeConsent } from "@/lib/analytics/consent";
import { resolveFeatureFlagValue } from "@/lib/analytics/feature-flags";
import { initializePostHogClient, posthog, type PostHogBootstrap } from "@/lib/analytics/posthog-client";

type PostHogContextValue = {
  consent: AnalyticsConsentStatus;
  setConsent: (value: Exclude<AnalyticsConsentStatus, "unset">) => void;
  capture: (event: AnalyticsEventName, properties?: Record<string, string | number | boolean | null>) => void;
  isFeatureEnabled: (featureKey: string) => boolean;
};

const PostHogContext = createContext<PostHogContextValue | null>(null);

export function PostHogProvider({ children, bootstrap }: { children: React.ReactNode; bootstrap: PostHogBootstrap }) {
  const [consent, setConsentState] = useState<AnalyticsConsentStatus>("unset");
  const [isReady, setIsReady] = useState(false);
  const initRef = useRef(false);

  useEffect(() => {
    setConsentState(readConsent(window.localStorage));
  }, []);

  useEffect(() => {
    if (consent !== "accepted") {
      return;
    }

    if (!initRef.current) {
      initializePostHogClient(bootstrap);
      initRef.current = true;
      setIsReady(true);
      return;
    }

    posthog.opt_in_capturing();
    setIsReady(true);
  }, [bootstrap, consent]);

  useEffect(() => {
    if (consent !== "declined") {
      return;
    }

    if (initRef.current) {
      posthog.opt_out_capturing();
    }
    setIsReady(false);
  }, [consent]);

  const setConsent = useCallback((value: Exclude<AnalyticsConsentStatus, "unset">) => {
    writeConsent(value, window.localStorage);
    setConsentState(value);

    if (value === "accepted") {
      posthog.capture(ANALYTICS_EVENTS.consentUpdated, { status: "accepted" });
    }
  }, []);

  const capture = useCallback((event: AnalyticsEventName, properties?: Record<string, string | number | boolean | null>) => {
    if (consent !== "accepted" || !isReady) {
      return;
    }

    posthog.capture(event, properties);
  }, [consent, isReady]);

  const isFeatureEnabled = useCallback((featureKey: string) => {
    const runtimeValue = consent === "accepted" && isReady ? posthog.isFeatureEnabled(featureKey) : undefined;
    return resolveFeatureFlagValue(featureKey, bootstrap.featureFlags, runtimeValue);
  }, [bootstrap.featureFlags, consent, isReady]);

  const value = useMemo(
    () => ({
      consent,
      setConsent,
      capture,
      isFeatureEnabled
    }),
    [capture, consent, isFeatureEnabled, setConsent]
  );

  return <PostHogContext.Provider value={value}>{children}</PostHogContext.Provider>;
}

export function usePostHogContext() {
  const context = useContext(PostHogContext);

  if (!context) {
    throw new Error("usePostHogContext must be used within PostHogProvider");
  }

  return context;
}
