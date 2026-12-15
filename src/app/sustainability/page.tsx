import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/global/Breadcrumbs";
import { NextChapter } from "@/components/global/NextChapter";
import { DraftNotice } from "@/components/primitives/DraftNotice";
import { Eyebrow } from "@/components/primitives/Eyebrow";
import { PageShell } from "@/components/primitives/PageShell";
import { PlaceholderImage } from "@/components/primitives/PlaceholderImage";
import { PrimaryButton } from "@/components/primitives/PrimaryButton";
import { Section } from "@/components/primitives/Section";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { SUSTAINABILITY_PILLARS } from "@/lib/data/sustainability";
import { ImageReveal } from "@/motion/components/ImageReveal";
import { SplitHeading } from "@/motion/components/SplitHeading";

export const metadata: Metadata = buildPageMetadata({
  title: "Sustainability",
  description:
    "Responsible material selection, passive daylighting, cross-ventilation, and enduring build quality at VVA Interiors & Architects.",
  path: "/sustainability",
});

export default function SustainabilityPage() {
  return (
    <PageShell page="sustainability" className="pt-20">
      <Section surface="white" id="sustainability-hero">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Sustainability", href: "/sustainability" },
          ]}
        />

        <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Eyebrow withRule>Environmental Stewardship</Eyebrow>
            <SplitHeading
              as="h1"
              id="hero-heading"
              tabIndex={-1}
              trigger="ready"
              className="text-h1 mt-5 font-serif leading-[1.04] font-light outline-none"
            >
              Built for Decades, <em className="font-light italic">Not Cycles.</em>
            </SplitHeading>
            <p className="text-forest/85 text-body mt-6 max-w-[58ch] leading-relaxed">
              The quietest sustainability measure in architecture is building things once
              with climate logic, repairable stone and timber, and honest craftsmanship.
            </p>
            <DraftNotice area="Sustainability specifications" className="mt-6">
              Brand sustainability targets and supplier disclosures are pending VVA
              verification prior to commercial launch.
            </DraftNotice>
          </div>

          <div className="lg:col-span-6">
            <ImageReveal trigger="ready" heroScale className="w-full">
              <PlaceholderImage aspect="3:2" slot="sustainability-materials-hero" />
            </ImageReveal>
          </div>
        </div>
      </Section>

      <Section surface="beige" id="sustainability-pillars">
        <SectionHeading eyebrow="Four Core Pillars">
          Practical Material &amp; <em className="font-light italic">Climate Craft.</em>
        </SectionHeading>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {SUSTAINABILITY_PILLARS.map((pillar) => (
            <article
              key={pillar.numeral}
              className="border-forest/20 border bg-white p-8"
            >
              <span className="text-forest/80 font-serif text-sm tracking-[0.2em]">
                {pillar.numeral}
              </span>
              <h2 className="mt-3 font-serif text-2xl font-light">{pillar.title}</h2>
              <p className="text-forest/85 mt-4 text-sm leading-relaxed">
                {pillar.materialPractice}
              </p>
              <div className="border-forest/15 mt-5 border-t pt-4">
                <p className="text-forest/80 text-xs tracking-[0.14em] uppercase">
                  Long-Term Value
                </p>
                <p className="text-forest/85 mt-2 text-sm leading-relaxed">
                  {pillar.longTermValue}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12">
          <PrimaryButton
            label="Book a Private Consultation"
            href="/contact"
            analyticsEvent="book_consultation_click"
            ctaLocation="sustainability_page"
            pageName="sustainability"
          />
        </div>
      </Section>

      <NextChapter currentPath="/sustainability" />
    </PageShell>
  );
}
