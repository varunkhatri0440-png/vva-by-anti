import dynamic from "next/dynamic";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/global/Breadcrumbs";
import { NextChapter } from "@/components/global/NextChapter";
import { DraftNotice } from "@/components/primitives/DraftNotice";
import { Eyebrow } from "@/components/primitives/Eyebrow";
import { JsonLd } from "@/components/primitives/JsonLd";
import { PageShell } from "@/components/primitives/PageShell";
import { PlaceholderImage } from "@/components/primitives/PlaceholderImage";
import { PrimaryButton } from "@/components/primitives/PrimaryButton";
import { Section } from "@/components/primitives/Section";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { TextLink } from "@/components/primitives/TextLink";
import { ServiceFaqAccordion } from "@/components/sections/ServiceFaqAccordion";
import { getDivisionSubpages, SERVICE_HUBS } from "@/lib/data/services";
import { buildFaqSchema, buildServiceSchema } from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";
import type { PinStepItem } from "@/motion/components/PinSection";
import { ImageReveal } from "@/motion/components/ImageReveal";
import { Reveal } from "@/motion/components/Reveal";
import { SplitHeading } from "@/motion/components/SplitHeading";
import { TransitionLink } from "@/motion/transitions/TransitionLink";

const PinSection = dynamic(() =>
  import("@/motion/components/PinSection").then((mod) => mod.PinSection),
);

const hub = SERVICE_HUBS.construction;
const subpages = getDivisionSubpages("construction");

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
    <PageShell page="construction" className="pt-20">
      <JsonLd
        data={buildServiceSchema({
          name: hub.title,
          description: hub.summary,
          path: "/construction",
        })}
      />
      <JsonLd data={buildFaqSchema(hub.faqs)} />
      <Section surface="white" id="construction-hero">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Construction", href: "/construction" },
          ]}
        />

        <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Eyebrow withRule>{hub.eyebrow}</Eyebrow>
            <SplitHeading
              as="h1"
              id="hero-heading"
              tabIndex={-1}
              trigger="ready"
              delay={0.08}
              className="text-h1 mt-5 font-serif leading-[1.04] font-light outline-none"
            >
              Precision <em className="font-light italic">Construction</em>
            </SplitHeading>
            <p className="text-forest/85 text-body mt-6 max-w-[58ch] leading-relaxed">
              {hub.summary}
            </p>

            <Reveal
              trigger="ready"
              delay={0.2}
              className="mt-8 flex flex-wrap items-center gap-6"
            >
              <PrimaryButton
                label="Book a Private Consultation"
                href="/contact"
                analyticsEvent="book_consultation_click"
                ctaLocation="construction_hub_hero"
                pageName="construction"
              />
              <TextLink href="/projects" label="Our Projects" />
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <ImageReveal trigger="ready" heroScale className="w-full">
              <PlaceholderImage aspect="3:2" slot="construction-hub-hero" />
            </ImageReveal>
          </div>
        </div>
      </Section>

      <Section surface="beige" id="construction-scope">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Execution Governance">
              Zero Shortcuts. <em className="font-light italic">Honest Reporting.</em>
            </SectionHeading>
            <DraftNotice area="Construction scope overview" className="mt-6">
              No synthetic site durations or fixed price claims are published here; formal
              BOQs follow approved working drawings and site surveys.
            </DraftNotice>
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

      <Section surface="white" id="construction-services">
        <SectionHeading eyebrow="Capabilities">
          Seven Execution <em className="font-light italic">Specialisations.</em>
        </SectionHeading>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {subpages.map((item, idx) => (
            <TransitionLink
              key={item.slug}
              href={`/construction/${item.slug}`}
              data-cursor="explore"
              className="group border-forest/20 bg-beige/40 hover:border-forest focus-visible:outline-forest flex flex-col justify-between border p-7 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <div>
                <span className="text-forest/80 font-serif text-sm tracking-[0.2em]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="text-h3 mt-3 font-serif font-light">{item.title}</h3>
                <p className="text-forest/80 mt-3 text-sm leading-relaxed">
                  {item.subtitle}
                </p>
              </div>
              <span className="text-forest mt-6 inline-block text-xs tracking-[0.16em] uppercase group-hover:underline">
                View Scope &rarr;
              </span>
            </TransitionLink>
          ))}
        </div>
      </Section>

      <Section surface="beige" id="construction-faq">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Questions">
              Execution <em className="font-light italic">Clarity.</em>
            </SectionHeading>
          </div>
          <div className="lg:col-span-8">
            <ServiceFaqAccordion items={hub.faqs} />
          </div>
        </div>
      </Section>

      <NextChapter currentPath="/construction" />
    </PageShell>
  );
}
