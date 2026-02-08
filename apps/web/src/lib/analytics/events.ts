export const ANALYTICS_EVENTS = {
  landingCtaClicked: "landing_cta_clicked",
  authSignedIn: "auth_signed_in",
  appViewed: "app_viewed",
  consentUpdated: "analytics_consent_updated"
} as const;

export type AnalyticsEventName = (typeof ANALYTICS_EVENTS)[keyof typeof ANALYTICS_EVENTS];
