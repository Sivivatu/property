export const ANALYTICS_CONSENT_KEY = "ukpp_analytics_consent";

export type AnalyticsConsentStatus = "accepted" | "declined" | "unset";

const VALID_CONSENT_VALUES = new Set<AnalyticsConsentStatus>(["accepted", "declined", "unset"]);

export function parseConsentValue(value: string | null): AnalyticsConsentStatus {
  if (value && VALID_CONSENT_VALUES.has(value as AnalyticsConsentStatus)) {
    return value as AnalyticsConsentStatus;
  }

  return "unset";
}

export function readConsent(storage?: Pick<Storage, "getItem">): AnalyticsConsentStatus {
  if (!storage) {
    return "unset";
  }

  return parseConsentValue(storage.getItem(ANALYTICS_CONSENT_KEY));
}

export function writeConsent(status: Exclude<AnalyticsConsentStatus, "unset">, storage?: Pick<Storage, "setItem">) {
  if (!storage) {
    return;
  }

  storage.setItem(ANALYTICS_CONSENT_KEY, status);
}
