/**
 * Analytics and Google Ads configuration.
 * Everything is disabled until an ID is supplied. Nothing loads without visitor consent.
 * IDs can be set here or through NEXT_PUBLIC_* environment variables (see .env.example).
 */
export const analyticsConfig = {
  /** Tag manager container ID, loaded only after consent. */
  gtmId: process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-TV4VDJKN",
  /** Google tag ID, e.g. "G-XXXXXXXXXX" (optional). */
  googleTagId: process.env.NEXT_PUBLIC_GOOGLE_TAG_ID ?? "",
  /** Google Ads conversion ID, e.g. "AW-1234567890". */
  googleAdsId: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID ?? "AW-18640745664",
  /** Conversion label for completed contact form submissions. */
  formConversionLabel: process.env.NEXT_PUBLIC_GOOGLE_ADS_FORM_LABEL ?? "",
  /** Conversion label for genuine phone-link taps. */
  callConversionLabel: process.env.NEXT_PUBLIC_GOOGLE_ADS_CALL_LABEL ?? "3u9XCNvtkc8dEMDpzLhF",
  /** Analytics measurement ID, e.g. "G-XXXXXXXXXX". */
  analyticsId: process.env.NEXT_PUBLIC_ANALYTICS_ID ?? "",
  consent: {
    /** Show the consent banner and require opt-in before any tag loads. */
    required: true,
    storageKey: "sh_consent_v1",
  },
} as const;

export function isTrackingConfigured(): boolean {
  return Boolean(analyticsConfig.gtmId || analyticsConfig.googleTagId || analyticsConfig.googleAdsId || analyticsConfig.analyticsId);
}
