import dynamic from "next/dynamic";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/global/Breadcrumbs";
import { NextChapter } from "@/components/global/NextChapter";
import { ArrivalRail } from "@/components/primitives/ArrivalRail";
import { DraftNotice } from "@/components/primitives/DraftNotice";
import { JsonLd } from "@/components/primitives/JsonLd";
import { PageShell } from "@/components/primitives/PageShell";
import { PrimaryButton } from "@/components/primitives/PrimaryButton";
import { Section } from "@/components/primitives/Section";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { DivisionIndex } from "@/components/sections/DivisionIndex";
import { ServiceFaqAccordion } from "@/components/sections/ServiceFaqAccordion";
import { ConstructionTectonicStudy } from "@/components/studies/ConstructionTectonicStudy";
import { StudyInspector } from "@/components/studies/StudyInspector";
import { SERVICE_HUBS } from "@/lib/data/services";
import { buildFaqSchema, buildServiceSchema } from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";
import type { PinStepItem } from "@/motion/components/PinSection";
import { Reveal } from "@/motion/components/Reveal";
import { SplitHeading } from "@/motion/components/SplitHeading";

const PinSection = dynamic(() =>
  import("@/motion/components/PinSection").then((mod) => mod.PinSection),
);

const hub = SERVICE_HUBS.construction;

const CONSTRUCTION_STAGES: readonly PinStepItem[] = [
  {
    numeral: "01",
    title: "Site Preparation & Soil Verification",
    description:
      "Geotechnical bearing verification, plinth beam setting-out, perimeter drainage provision, and anti-termite safeguards before excavation closes.",
  },
  {
    numeral: "02",
    title: "Structural Framework & Curing Discipline",
    description:
      "Bar-bending and shuttering inspection ahead of concrete pours, slump monitoring, and systematic slab curing without premature de-shuttering.",
  },
  {
    numeral: "03",
    title: "Masonry Plumb & Services Pressure Testing",
    description:
      "True verticality checks on blockwork, concealed plumbing line hydrostatic testing, and labelled electrical conduit photography prior to plastering.",
  },
  {
    numeral: "04",
    title: "Waterproofing & Substrate Calibration",
    description:
      "Sunken toilet and terrace membrane treatments checked via ponding ahead of laser-level screeds for stone, marble, and bespoke timber joinery.",
  },
  {
    numeral: "05",
    title: "Progressive Snagging & Handover Record",
    description:
      "Room-by-room hardware, switching, pressure, and finish inspections consolidated with as-built MEP drawings upon completion.",
  },
] as const;

export const metadata: Metadata = buildPageMetadata({
  title: hub.title,
  description: hub.summary,
  path: "/construction",
});

export default function ConstructionPage() {
  return (
    <PageShell page="construction">
      <JsonLd
        data={buildServiceSchema({
          name: hub.title,
          description: hub.summary,
          path: "/construction",
        })}
      />
      <JsonLd data={buildFaqSchema(hub.faqs)} />
      <section
        id="construction-hero"
        className="arrival"
        data-surface="beige"
        aria-labelledby="hero-heading"
      >
        <div className="vva-container arrival-layout">
          <Breadcrumbs
            className="arrival-crumb"
            items={[
              { label: "Home", href: "/" },
              { label: "Construction", href: "/construction" },
            ]}
          />
          <div className="arrival-main">
            <div className="arrival-copy">
              <p className="kicker">
                Division {hub.number} <i className="dot" /> Site Engineering
              </p>
              <SplitHeading
                as="h1"
                id="hero-heading"
                tabIndex={-1}
                trigger="ready"
                delay={0.08}
              >
                Precision <em className="font-light italic">Construction</em>
              </SplitHeading>
              <p className="intro-text">{hub.summary}</p>
              <Reveal trigger="ready" delay={0.2} className="actions">
                <PrimaryButton
                  label="Book a Private Consultation"
                  href="/contact"
                  analyticsEvent="book_consultation_click"
                  ctaLocation="construction_hub_hero"
                  pageName="construction"
                />
                <a
                  className="quiet-link"
                  href="#construction-services"
                  data-transition-ignore="true"
                >
                  Explore Services &darr;
                </a>
              </Reveal>
            </div>
            <StudyInspector idleLabel="Explode assembly" activeLabel="Lock structure">
              <ConstructionTectonicStudy />
            </StudyInspector>
          </div>
          <ArrivalRail
            scrollHref="#construction-scope"
            ariaLabel="Construction sections"
            items={[
              { number: "01", label: "Zero Shortcuts", href: "#construction-scope" },
              {
                number: "02",
                label: "Quality Gates",
                href: "#construction-quality-stages",
              },
              { number: "03", label: "Seven Services", href: "#construction-services" },
            ]}
          />
        </div>
      </section>

      <Section surface="white" id="construction-scope">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Execution Governance">
              Zero Shortcuts. <em className="font-light italic">Honest Reporting.</em>
            </SectionHeading>
            <DraftNotice area="Construction scope overview" className="mt-6" />
          </div>

          <div className="lg:col-span-7">
            <p className="text-forest/85 text-body leading-relaxed">{hub.approachNote}</p>
            <ul className="border-forest/20 mt-8 grid grid-cols-1 gap-4 border-t pt-6 sm:grid-cols-2">
              {hub.scopePoints.map((point) => (
                <li
                  key={point}
                  className="text-forest/85 flex gap-3 text-sm leading-relaxed"
                >
                  <span aria-hidden="true" className="text-gold">
                    &mdash;
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section surface="forest" id="construction-quality-stages">
        <PinSection
          surface="forest"
          steps={CONSTRUCTION_STAGES}
          leftContent={
            <div>
              <SectionHeading eyebrow="Five Execution Gates" surface="forest">
                Stage-Wise Quality{" "}
                <em className="text-gold font-light italic">Stewardship.</em>
              </SectionHeading>
              <p className="text-body mt-6 max-w-md leading-relaxed text-white/85">
                Every stage advances only after concealed structure, plumbing pressure,
                and substrate levels are physically verified.
              </p>
            </div>
          }
        />
      </Section>

      <DivisionIndex id="construction" />

      <Section surface="beige" id="construction-faq">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow={hub.title}>
              Frequently Asked <em>Questions</em>
            </SectionHeading>
          </div>
          <div className="lg:col-span-8">
            <ServiceFaqAccordion items={hub.faqs} />
          </div>
        </div>
      </Section>

      <NextChapter
        currentPath="/construction"
        eyebrow="Our Process"
        title="From Brief to Built Reality."
        href="/process"
      />
    </PageShell>
  );
}
