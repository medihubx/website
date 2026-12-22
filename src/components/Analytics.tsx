"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { analyticsEnabled, gaMeasurementId, gtmContainerId } from "@/config/public-env";
import { CONSENT_KEY, track } from "@/lib/analytics";

type Choice = "granted" | "denied" | null;

/** Sets Google Consent Mode defaults and creates the dataLayer. Runs once, only after "Accept". */
function setConsentDefaults() {
  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) {
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
  }
  window.gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "granted",
  });
}

/** Google Tag Manager container snippet (same loader Google's standard install uses). */
function loadGtm(id: string) {
  if (document.getElementById("gtm-script")) return;
  window.dataLayer!.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const s = document.createElement("script");
  s.id = "gtm-script";
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(s);
}

/** Google Analytics 4 loader (only when NEXT_PUBLIC_GA_MEASUREMENT_ID is set). */
function loadGa(id: string) {
  if (document.getElementById("ga4-script")) return;
  window.gtag!("js", new Date());
  // IP handling and data retention are configured in the GA4 property; no ads features are used.
  window.gtag!("config", id, { anonymize_ip: true, allow_google_signals: false, allow_ad_personalization_signals: false });
  const s = document.createElement("script");
  s.id = "ga4-script";
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(s);
}

/** Loads the configured tags. Called only after the visitor accepts analytics. */
function loadAnalytics() {
  if (document.getElementById("gtm-script") || document.getElementById("ga4-script")) return;
  setConsentDefaults();
  if (gtmContainerId) loadGtm(gtmContainerId);
  if (gaMeasurementId) loadGa(gaMeasurementId);
}

/**
 * Consent banner + analytics loader (Google Tag Manager and/or Google Analytics 4).
 * Renders nothing when both are disabled. No script or cookie is loaded before "Accept".
 */
export function Analytics() {
  const [choice, setChoice] = useState<Choice>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!analyticsEnabled) return;
    let stored: Choice = null;
    try {
      const v = window.localStorage.getItem(CONSENT_KEY);
      stored = v === "granted" || v === "denied" ? v : null;
    } catch {}
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reading a stored browser preference on mount
    setChoice(stored);
    setReady(true);
    if (stored === "granted") loadAnalytics();
    const reopen = () => setChoice(null);
    window.addEventListener("mhx:consent-settings", reopen);
    return () => window.removeEventListener("mhx:consent-settings", reopen);
  }, []);

  // Phone, email and main call-to-action clicks (no personal data is sent).
  useEffect(() => {
    if (!analyticsEnabled || choice !== "granted") return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      const where = window.location.pathname;
      if (href.startsWith("tel:")) track("click_phone", { page: where });
      else if (href.startsWith("mailto:")) track("click_email", { page: where });
      else if (a.classList.contains("btn--primary") || a.classList.contains("btn--accent"))
        track("click_cta", { page: where, target: href.split("?")[0], label: a.textContent?.trim() });
      if (href.startsWith("/contact?") && where.startsWith("/products/")) track("product_inquiry", { page: where });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [choice]);

  if (!analyticsEnabled || !ready || choice !== null) return null;

  const decide = (value: "granted" | "denied") => {
    try {
      window.localStorage.setItem(CONSENT_KEY, value);
    } catch {}
    setChoice(value);
    if (value === "granted") loadAnalytics();
    else if (window.gtag) window.gtag("consent", "update", { analytics_storage: "denied" });
  };

  return (
    <div className="consent" role="dialog" aria-modal="false" aria-labelledby="consent-title">
      <div className="consent__text">
        <p id="consent-title" className="consent__title">Analytics cookies</p>
        <p>
          With your permission we use Google Analytics and Google Tag Manager to understand how this website is used.
          We never send your form details or contact information to analytics. See our{" "}
          <Link href="/privacy-policy">privacy policy</Link>.
        </p>
      </div>
      <div className="consent__actions">
        <button type="button" className="btn btn--sm" onClick={() => decide("denied")}>
          Decline
        </button>
        <button type="button" className="btn btn--primary btn--sm" onClick={() => decide("granted")}>
          Accept
        </button>
      </div>
    </div>
  );
}

/** Footer link that reopens the consent choice. */
export function ConsentSettingsLink({ className }: { className?: string }) {
  if (!analyticsEnabled) return null;
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event("mhx:consent-settings"))}>
      Cookie settings
    </button>
  );
}
