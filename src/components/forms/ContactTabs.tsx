"use client";
import type { ServiceDivisionId } from "@/lib/data/services";

import { useState } from "react";
import dynamic from "next/dynamic";
import Script from "next/script";

const QuickEnquiryForm = dynamic(() =>
  import("@/components/forms/QuickEnquiryForm").then((mod) => mod.QuickEnquiryForm),
);

const ProjectBriefForm = dynamic(() =>
  import("@/components/forms/ProjectBriefForm").then((mod) => mod.ProjectBriefForm),
);

interface ContactTabsProps {
  turnstileSiteKey?: string;
  initialDivision?: ServiceDivisionId;
}

export function ContactTabs({ turnstileSiteKey, initialDivision }: ContactTabsProps) {
  const [activeTab, setActiveTab] = useState<"quick" | "brief">("quick");

  return (
    <div>
      {turnstileSiteKey ? (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js"
          strategy="afterInteractive"
        />
      ) : null}

      <div
        role="tablist"
        aria-label="Consultation inquiry format"
        className="border-forest/20 mb-8 flex gap-4 border-b pb-4"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "quick"}
          onClick={() => setActiveTab("quick")}
          className={`focus-visible:outline-forest border px-5 py-3 text-xs tracking-[0.16em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
            activeTab === "quick"
              ? "border-forest bg-forest text-white"
              : "border-forest/25 text-forest hover:border-forest bg-transparent"
          }`}
        >
          Quick Consultation
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "brief"}
          onClick={() => setActiveTab("brief")}
          className={`focus-visible:outline-forest border px-5 py-3 text-xs tracking-[0.16em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
            activeTab === "brief"
              ? "border-forest bg-forest text-white"
              : "border-forest/25 text-forest hover:border-forest bg-transparent"
          }`}
        >
          Guided Project Brief
        </button>
      </div>

      {activeTab === "quick" ? (
        <QuickEnquiryForm
          turnstileSiteKey={turnstileSiteKey}
          initialDivision={initialDivision}
        />
      ) : (
        <ProjectBriefForm
          turnstileSiteKey={turnstileSiteKey}
          initialDivision={initialDivision}
        />
      )}
    </div>
  );
}
