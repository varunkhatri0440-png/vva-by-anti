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
  title: "Privacy Policy",
  description: `Privacy and cookie consent policy for ${BRAND_FACTS.name}.`,
};

export default function PrivacyPolicyPage() {
  return (
    <PageShell page="privacy-policy">
      <section
        id="privacy-hero"
        className="arrival"
        data-surface="white"
        aria-labelledby="hero-heading"
      >
        <div className="vva-container arrival-layout">
          <Breadcrumbs
            className="arrival-crumb"
            items={[
              { label: "Home", href: "/" },
              { label: "Privacy Policy", href: "/privacy-policy" },
            ]}
          />
          <div className="arrival-main">
            <div className="arrival-copy">
              <p className="kicker">
                Legal &amp; Governance <i className="dot" /> Studio Policy
              </p>
              <SplitHeading as="h1" id="hero-heading" tabIndex={-1} trigger="ready">
                Privacy <em className="font-light italic">Policy</em>
              </SplitHeading>
              <p className="intro-text">
                How {BRAND_FACTS.name} collects, protects, and respects inquiry and
                consent preferences across consultations.
              </p>
              <DraftNotice area="Privacy policy legal text" className="mt-5">
                Legal counsel details, physical studio registration details, and
                designated grievance contact must be finalised by VVA prior to launch.
              </DraftNotice>
              <div className="actions">
                <PrimaryButton
                  label="Book a Private Consultation"
                  href="/contact"
                  pageName="privacy-policy"
                />
                <a
                  className="quiet-link"
                  href="#privacy-details"
                  data-transition-ignore="true"
                >
                  Read Policy &darr;
                </a>
              </div>
            </div>
            <StudyInspector idleLabel="Overlay ratio grid" activeLabel="Clear grid">
              <MonographStudy />
            </StudyInspector>
          </div>
          <ArrivalRail
            scrollHref="#privacy-details"
            scrollLabel="Policy Details"
            ariaLabel="Studio links"
            items={[
              { number: "01", label: "Terms of Use", href: "/terms" },
              { number: "02", label: "About VVA", href: "/about" },
              { number: "03", label: "Private Desk", href: "/contact" },
            ]}
          />
        </div>
      </section>

      <Section surface="beige" id="privacy-details">
        <div className="text-body text-forest/85 max-w-3xl space-y-8 leading-relaxed">
          <div>
            <h2 className="text-forest font-serif text-2xl font-light">
              1. Consultation Enquiries
            </h2>
            <p className="mt-3">
              Information submitted through {BRAND_FACTS.name} consultation forms—such as
              your name, telephone number, email address, project city, and spatial
              brief—is collected solely to evaluate your project inquiry and coordinate an
              introductory consultation.
            </p>
          </div>

          <div>
            <h2 className="text-forest font-serif text-2xl font-light">
              2. Consent-First Analytics &amp; Cookies
            </h2>
            <p className="mt-3">
              Non-essential analytics storage remains denied by default in accordance with
              Google Consent Mode v2 until you explicitly grant consent via the privacy
              banner. You may revise your preference at any time by clearing site storage
              in your browser settings.
            </p>
          </div>

          <div>
            <h2 className="text-forest font-serif text-2xl font-light">
              3. Spam Prevention &amp; Security
            </h2>
            <p className="mt-3">
              Automated submission checks (rate limiting and challenge verification where
              active) process transient network metadata strictly to protect consultation
              endpoints against abusive traffic.
            </p>
          </div>
        </div>
      </Section>
    </PageShell>
  );
}
