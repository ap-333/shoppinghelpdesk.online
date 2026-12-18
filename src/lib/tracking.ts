import { analyticsConfig } from "@/config/analytics";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function fire(label: string) {
  if (typeof window === "undefined" || !window.gtag) return; // only exists after consent + configured IDs
  if (!analyticsConfig.googleAdsId || !label) return;
  window.gtag("event", "conversion", { send_to: `${analyticsConfig.googleAdsId}/${label}` });
}

/** Called only from a real tel: link click. No-op without consent or configuration. */
export function trackCall() {
  fire(analyticsConfig.callConversionLabel);
}

/** Called only after the server confirms a form was accepted. */
export function trackFormSubmit() {
  fire(analyticsConfig.formConversionLabel);
}
