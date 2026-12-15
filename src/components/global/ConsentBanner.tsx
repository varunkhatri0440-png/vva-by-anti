"use client";

import { useState, useSyncExternalStore } from "react";
import { applyConsentChoice, getStoredConsent } from "@/lib/analytics";

let bannerDismissed = false;
const consentListeners = new Set<() => void>();

function notifyConsentStore(): void {
  for (const listener of consentListeners) listener();
}

function subscribeConsent(listener: () => void): () => void {
  consentListeners.add(listener);
  return () => {
    consentListeners.delete(listener);
  };
}

function shouldShowBannerClient(): boolean {
  if (bannerDismissed) return false;
  return getStoredConsent() === null;
}

export function ConsentBanner() {
  const visible = useSyncExternalStore(
    subscribeConsent,
    shouldShowBannerClient,
    () => false,
  );
  const [manageOpen, setManageOpen] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(true);
  const [marketingEnabled, setMarketingEnabled] = useState(false);

  if (!visible) return null;

  const commit = (analytics: boolean, marketing: boolean) => {
    applyConsentChoice({
      analytics_storage: analytics ? "granted" : "denied",
      ad_storage: marketing ? "granted" : "denied",
      ad_user_data: marketing ? "granted" : "denied",
      ad_personalization: marketing ? "granted" : "denied",
      updatedAt: new Date().toISOString(),
    });
    bannerDismissed = true;
    notifyConsentStore();
  };

  return (
    <aside
      role="region"
      aria-label="Privacy and cookie preferences"
      data-inert-when-menu=""
      data-lenis-prevent=""
      className="border-forest/20 text-forest fixed right-4 bottom-20 left-4 z-30 max-w-md border bg-white p-5 lg:right-auto lg:bottom-6 lg:left-6"
    >
      <p className="font-sans text-xs font-medium tracking-[0.16em] uppercase">
        Privacy Preferences
      </p>
      <p className="text-forest/85 mt-2 text-xs leading-relaxed">
        VVA uses essential storage for page transitions and optional analytics cookies
        only with your consent.
      </p>

      {manageOpen ? (
        <div className="border-forest/15 mt-4 space-y-3 border-t pt-3 text-xs">
          <label className="flex items-center justify-between gap-3">
            <span>Analytics (GA4)</span>
            <input
              type="checkbox"
              checked={analyticsEnabled}
              onChange={(e) => setAnalyticsEnabled(e.target.checked)}
              className="accent-forest h-4 w-4"
            />
          </label>
          <label className="flex items-center justify-between gap-3">
            <span>Marketing (Meta Pixel)</span>
            <input
              type="checkbox"
              checked={marketingEnabled}
              onChange={(e) => setMarketingEnabled(e.target.checked)}
              className="accent-forest h-4 w-4"
            />
          </label>
          <button
            type="button"
            onClick={() => commit(analyticsEnabled, marketingEnabled)}
            className="bg-forest w-full py-2.5 font-sans text-[11px] tracking-[0.16em] text-white uppercase"
          >
            Save Preferences
          </button>
        </div>
      ) : null}

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => commit(true, true)}
          className="bg-forest px-4 py-2 font-sans text-[11px] tracking-[0.16em] text-white uppercase"
        >
          Accept
        </button>
        <button
          type="button"
          onClick={() => commit(false, false)}
          className="border-forest/30 border px-4 py-2 font-sans text-[11px] tracking-[0.16em] uppercase"
        >
          Reject
        </button>
        <button
          type="button"
          onClick={() => setManageOpen((prev) => !prev)}
          aria-expanded={manageOpen}
          className="px-3 py-2 font-sans text-[11px] tracking-[0.16em] uppercase underline underline-offset-4"
        >
          Manage
        </button>
      </div>
    </aside>
  );
}
