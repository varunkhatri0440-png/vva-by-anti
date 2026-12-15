import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/global/Breadcrumbs";
import { DraftNotice } from "@/components/primitives/DraftNotice";
import { Eyebrow } from "@/components/primitives/Eyebrow";
import { PageShell } from "@/components/primitives/PageShell";
import { Section } from "@/components/primitives/Section";
import { BRAND_FACTS } from "@/lib/siteConfig";
import { SplitHeading } from "@/motion/components/SplitHeading";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy and cookie consent policy for ${BRAND_FACTS.name}.`,
};

export default function PrivacyPolicyPage() {
  return (
    <PageShell page="privacy-policy" className="pt-20">
      <Section surface="white" id="privacy-hero">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Privacy Policy", href: "/privacy-policy" },
          ]}
        />

        <div className="mt-8 max-w-3xl space-y-6">
          <Eyebrow withRule>Legal &amp; Governance</Eyebrow>
          <SplitHeading
            as="h1"
            id="hero-heading"
            tabIndex={-1}
            trigger="ready"
            className="text-h1 font-serif font-light outline-none"
          >
            Privacy <em className="font-light italic">Policy</em>
          </SplitHeading>

          <DraftNotice area="Privacy policy legal text">
            Legal counsel details, physical studio registration details, and designated
            grievance contact must be finalised by VVA prior to launch.
          </DraftNotice>
        </div>
      </Section>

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
