import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/global/Breadcrumbs";
import { NextChapter } from "@/components/global/NextChapter";
import { ArrivalRail } from "@/components/primitives/ArrivalRail";
import { DraftNotice } from "@/components/primitives/DraftNotice";
import { PageShell } from "@/components/primitives/PageShell";
import { PrimaryButton } from "@/components/primitives/PrimaryButton";
import { Section } from "@/components/primitives/Section";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { ClimateSectionStudy } from "@/components/studies/ClimateSectionStudy";
import { StudyInspector } from "@/components/studies/StudyInspector";
import { SUSTAINABILITY_PILLARS } from "@/lib/data/sustainability";
import { Reveal } from "@/motion/components/Reveal";
import { SplitHeading } from "@/motion/components/SplitHeading";

export const metadata: Metadata = buildPageMetadata({
  title: "Sustainability",
  description:
    "Responsible material selection, passive daylighting, cross-ventilation, and enduring build quality at VVA Interiors & Architects.",
  path: "/sustainability",
});

export default function SustainabilityPage() {
  return (
    <PageShell page="sustainability">
      <section
        id="sustainability-hero"
        className="arrival"
        data-surface="white"
        aria-labelledby="hero-heading"
      >
        <div className="vva-container arrival-layout">
          <Breadcrumbs
            className="arrival-crumb"
            items={[
              { label: "Home", href: "/" },
              { label: "Sustainability", href: "/sustainability" },
            ]}
          />
          <div className="arrival-main">
            <div className="arrival-copy arrival-copy--wide">
              <p className="kicker">
                Environmental Stewardship <i className="dot" /> Climate Craft
              </p>
              <SplitHeading
                as="h1"
                id="hero-heading"
                tabIndex={-1}
                trigger="ready"
                delay={0.08}
              >
                Built for Decades, <em className="font-light italic">Not Cycles.</em>
              </SplitHeading>
              <p className="intro-text">
                The quietest sustainability measure in architecture is building things
                once with climate logic, repairable stone and timber, and honest
                craftsmanship.
              </p>
              <DraftNotice area="Sustainability specifications" className="mt-5" />
              <Reveal trigger="ready" delay={0.2} className="actions">
                <PrimaryButton
                  label="Book a Private Consultation"
                  href="/contact"
                  analyticsEvent="book_consultation_click"
                  ctaLocation="sustainability_hero"
                  pageName="sustainability"
                />
                <a
                  className="quiet-link"
                  href="#sustainability-pillars"
                  data-transition-ignore="true"
                >
                  Four Principles &darr;
                </a>
              </Reveal>
            </div>
            <StudyInspector idleLabel="Trace climate flows" activeLabel="Rest section">
              <ClimateSectionStudy />
            </StudyInspector>
          </div>
          <ArrivalRail
            scrollHref="#sustainability-pillars"
            ariaLabel="Sustainability principles"
            items={[
              { number: "01", label: "Daylight & Air", href: "#pillar-01" },
              { number: "02", label: "Material Integrity", href: "#pillar-02" },
              { number: "03", label: "Water & Longevity", href: "#pillar-03" },
            ]}
          />
        </div>
      </section>

      <Section surface="beige" id="sustainability-pillars">
        <SectionHeading eyebrow="Four Core Pillars">
          Practical Material &amp; <em className="font-light italic">Climate Craft.</em>
        </SectionHeading>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {SUSTAINABILITY_PILLARS.map((pillar) => (
            <article
              key={pillar.numeral}
              id={`pillar-${pillar.numeral}`}
              className="border-forest/25 border-t pt-7 pb-4"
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
