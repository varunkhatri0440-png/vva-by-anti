import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/global/Breadcrumbs";
import { DraftNotice } from "@/components/primitives/DraftNotice";
import { Eyebrow } from "@/components/primitives/Eyebrow";
import { PageShell } from "@/components/primitives/PageShell";
import { Section } from "@/components/primitives/Section";
import { BRAND_FACTS } from "@/lib/siteConfig";
import { SplitHeading } from "@/motion/components/SplitHeading";

export const metadata: Metadata = {
  title: "Terms of Engagement",
  description: `Website usage terms for ${BRAND_FACTS.name}.`,
};

export default function TermsPage() {
  return (
    <PageShell page="terms" className="pt-20">
      <Section surface="white" id="terms-hero">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Terms of Use", href: "/terms" },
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
            Terms of <em className="font-light italic">Use</em>
          </SplitHeading>

          <DraftNotice area="Terms of use legal text">
            Governing jurisdiction, corporate registration details, and intellectual
            property notices must be confirmed by VVA legal counsel before launch.
          </DraftNotice>
        </div>
      </Section>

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
