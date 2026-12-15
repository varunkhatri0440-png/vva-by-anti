export type ConsentChoice = {
  analytics_storage: "granted" | "denied";
  ad_storage: "granted" | "denied";
  ad_user_data: "granted" | "denied";
  ad_personalization: "granted" | "denied";
  updatedAt: string;
};

export type VvaAnalyticsEvent =
  | "click_call"
  | "click_whatsapp"
  | "submit_short_form"
  | "submit_project_brief"
  | "book_consultation_click"
  | "form_start";

export const CONSENT_STORAGE_KEY = "vva-consent-v1";

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown> | unknown[]>;
    gtag?: (...args: unknown[]) => void;
  }
}

export function getStoredConsent(): ConsentChoice | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ConsentChoice>;
    if (parsed.analytics_storage === "granted" || parsed.analytics_storage === "denied") {
      return {
        analytics_storage: parsed.analytics_storage,
        ad_storage: parsed.ad_storage === "granted" ? "granted" : "denied",
        ad_user_data: parsed.ad_user_data === "granted" ? "granted" : "denied",
        ad_personalization:
          parsed.ad_personalization === "granted" ? "granted" : "denied",
        updatedAt: parsed.updatedAt ?? new Date().toISOString(),
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function applyConsentChoice(choice: ConsentChoice): void {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(choice));
  } catch {
    // Ignore storage quota errors in restricted browsing modes.
  }

  document.documentElement.dataset.consentStatus = choice.analytics_storage;

  window.dataLayer = window.dataLayer ?? [];
  const gtag =
    window.gtag ??
    function gtagPush(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
  window.gtag = gtag;

  gtag("consent", "update", {
    analytics_storage: choice.analytics_storage,
    ad_storage: choice.ad_storage,
    ad_user_data: choice.ad_user_data,
    ad_personalization: choice.ad_personalization,
  });

  window.dataLayer.push({
    event: "vva_consent_updated",
    analytics_storage: choice.analytics_storage,
    ad_storage: choice.ad_storage,
  });
}

export function trackEvent(
  event: VvaAnalyticsEvent,
  params: {
    page: string;
    ctaLocation: string;
    formType?: "quick_enquiry" | "project_brief";
  },
): void {
  if (typeof window === "undefined") return;
  const consent = getStoredConsent();
  if (!consent || consent.analytics_storage !== "granted") return;

  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({
    event,
    page: params.page,
    cta_location: params.ctaLocation,
    ...(params.formType ? { form_type: params.formType } : {}),
  });
}
