import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/global/Breadcrumbs";
import { ArrivalRail } from "@/components/primitives/ArrivalRail";
import { DraftNotice } from "@/components/primitives/DraftNotice";
import { PageShell } from "@/components/primitives/PageShell";
import { PrimaryButton } from "@/components/primitives/PrimaryButton";
import { Section } from "@/components/primitives/Section";
import { MonographStudy } from "@/components/studies/MonographStudy";
import { StudyInspector } from "@/components/studies/StudyInspector";
import { BRAND_FACTS } from "@/lib/siteConfig";
import { SplitHeading } from "@/motion/components/SplitHeading";

export const metadata: Metadata = {
  title: "Terms of Engagement",
  description: `Website usage terms for ${BRAND_FACTS.name}.`,
};

export default function TermsPage() {
  return (
    <PageShell page="terms">
      <section
        id="terms-hero"
        className="arrival"
        data-surface="white"
        aria-labelledby="hero-heading"
      >
        <div className="vva-container arrival-layout">
          <Breadcrumbs
            className="arrival-crumb"
            items={[
              { label: "Home", href: "/" },
              { label: "Terms of Use", href: "/terms" },
            ]}
          />
          <div className="arrival-main">
            <div className="arrival-copy">
              <p className="kicker">
                Legal &amp; Governance <i className="dot" /> Studio Terms
              </p>
              <SplitHeading as="h1" id="hero-heading" tabIndex={-1} trigger="ready">
                Terms of <em className="font-light italic">Use</em>
              </SplitHeading>
              <p className="intro-text">
                Governing terms, commission documentation scope, and intellectual property
                protection for {BRAND_FACTS.name}.
              </p>
              <DraftNotice area="Terms of use legal text" className="mt-5">
                Governing jurisdiction, corporate registration details, and intellectual
                property notices must be confirmed by VVA legal counsel before launch.
              </DraftNotice>
              <div className="actions">
                <PrimaryButton
                  label="Book a Private Consultation"
                  href="/contact"
                  pageName="terms"
                />
                <a
                  className="quiet-link"
                  href="#terms-details"
                  data-transition-ignore="true"
                >
                  Read Terms &darr;
                </a>
              </div>
            </div>
            <StudyInspector idleLabel="Overlay ratio grid" activeLabel="Clear grid">
              <MonographStudy />
            </StudyInspector>
          </div>
          <ArrivalRail
            scrollHref="#terms-details"
            scrollLabel="Terms Details"
            ariaLabel="Studio links"
            items={[
              { number: "01", label: "Privacy Policy", href: "/privacy-policy" },
              { number: "02", label: "Our Process", href: "/process" },
              { number: "03", label: "Private Desk", href: "/contact" },
            ]}
          />
        </div>
      </section>

      <Section surface="beige" id="terms-details">
        <div className="text-body text-forest/85 max-w-3xl space-y-8 leading-relaxed">
          <div>
            <h2 className="text-forest font-serif text-2xl font-light">
              1. Informational Overview Only
            </h2>
            <p className="mt-3">
              Service summaries, architectural visuals, and process descriptions published
              on this website provide general studio orientation and do not constitute
              binding engineering advice, construction schedules, or fixed commercial
              quotations.
            </p>
          </div>

          <div>
            <h2 className="text-forest font-serif text-2xl font-light">
              2. Project Commissions &amp; Proposals
            </h2>
            <p className="mt-3">
              All architectural design, interior specification, and construction scopes
              are governed exclusively by formal written briefs, stamped drawings, and
              executed commercial agreements following site inspection.
            </p>
          </div>

          <div>
            <h2 className="text-forest font-serif text-2xl font-light">
              3. Intellectual Property
            </h2>
            <p className="mt-3">
              All architectural drawings, original spatial copy, bespoke photography (once
              published), and technical visualisations remain the protected intellectual
              property of {BRAND_FACTS.name} unless expressly assigned in writing.
            </p>
          </div>
        </div>
      </Section>
    </PageShell>
  );
}
