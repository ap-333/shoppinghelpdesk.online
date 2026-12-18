"use client";

import { useCallback, useEffect, useState } from "react";
import Script from "next/script";
import Link from "next/link";
import { analyticsConfig, isTrackingConfigured } from "@/config/analytics";
import { btnPrimary, btnSecondary } from "@/components/ui/styles";

type Choice = "granted" | "denied" | null;
const EVENT = "sh:open-consent";

function readChoice(): Choice {
  try {
    const v = localStorage.getItem(analyticsConfig.consent.storageKey);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

/** Opens the cookie preference panel. Renders nothing useful when no tracking is configured. */
export function CookiePreferencesButton({ className = "" }: { className?: string }) {
  if (!isTrackingConfigured()) return null;
  return (
    <button type="button" className={`inline-flex min-h-11 items-center ${className}`} onClick={() => window.dispatchEvent(new Event(EVENT))}>
      Cookie Preferences
    </button>
  );
}

/**
 * Consent banner + consent-aware tag loader.
 * - Does nothing at all unless an analytics/ads ID is configured.
 * - Loads the Google tag only after the visitor explicitly accepts.
 */
export function ConsentManager() {
  const [choice, setChoice] = useState<Choice>(null);
  const [ready, setReady] = useState(false);
  const [panel, setPanel] = useState(false);
  const configured = isTrackingConfigured();

  useEffect(() => {
    setChoice(readChoice());
    setReady(true);
    const open = () => setPanel(true);
    window.addEventListener(EVENT, open);
    return () => window.removeEventListener(EVENT, open);
  }, []);

  const save = useCallback((c: "granted" | "denied") => {
    try { localStorage.setItem(analyticsConfig.consent.storageKey, c); } catch {}
    if (c === "denied" && typeof window.gtag === "function") {
      window.gtag("consent", "update", { ad_storage: "denied", analytics_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
    }
    setChoice(c);
    setPanel(false);
  }, []);

  if (!configured || !ready) return null;

  const tagId = analyticsConfig.googleTagId || analyticsConfig.analyticsId || analyticsConfig.googleAdsId;
  const configIds = [analyticsConfig.googleTagId, analyticsConfig.analyticsId, analyticsConfig.googleAdsId].filter(Boolean);
  const showBanner = analyticsConfig.consent.required && (choice === null || panel);

  return (
    <>
      {choice === "granted" && (
        <>
          {tagId && <Script src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(tagId)}`} strategy="afterInteractive" />}
          <Script id="gtag-init" strategy="afterInteractive">{`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
            ${tagId ? Array.from(new Set(configIds)).map((id) => `gtag('config','${id.replace(/[^A-Za-z0-9-]/g, "")}');`).join("\n") : ""}
          `}</Script>
          {analyticsConfig.gtmId && (
            <Script id="gtm-init" strategy="afterInteractive">{`
              window.dataLayer = window.dataLayer || [];
              window.dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
              var s = document.createElement('script'); s.async = true;
              s.src = 'https://www.googletagmanager.com/gtm.js?id=${analyticsConfig.gtmId.replace(/[^A-Za-z0-9-]/g, "")}';
              document.head.appendChild(s);
            `}</Script>
          )}
        </>
      )}
      {showBanner && (
        <div role="dialog" aria-label="Cookie preferences" className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-elevated p-4 sm:p-5">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-3xl text-sm text-fg2">
              We would like to use cookies and similar technologies for analytics and advertising measurement. They stay off unless you accept. See our{" "}
              <Link href="/privacy-policy" className="text-fg underline underline-offset-4">Privacy Policy</Link>.
            </p>
            <div className="flex shrink-0 gap-3">
              <button type="button" className={btnSecondary} onClick={() => save("denied")}>Decline</button>
              <button type="button" className={btnPrimary} onClick={() => save("granted")}>Accept</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
