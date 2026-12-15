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
import { InteriorGalleryStudy } from "@/components/studies/InteriorGalleryStudy";
import { StudyInspector } from "@/components/studies/StudyInspector";
import { SERVICE_HUBS } from "@/lib/data/services";
import { buildFaqSchema, buildServiceSchema } from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";
import { Reveal } from "@/motion/components/Reveal";
import { SplitHeading } from "@/motion/components/SplitHeading";

const BeforeAfterSlider = dynamic(() =>
  import("@/motion/components/BeforeAfterSlider").then((mod) => mod.BeforeAfterSlider),
);

const hub = SERVICE_HUBS["interior-design"];

export const metadata: Metadata = buildPageMetadata({
  title: hub.title,
  description: hub.summary,
  path: "/interior-design",
});

export default function InteriorDesignPage() {
  return (
    <PageShell page="interior-design">
      <JsonLd
        data={buildServiceSchema({
          name: hub.title,
          description: hub.summary,
          path: "/interior-design",
        })}
      />
      <JsonLd data={buildFaqSchema(hub.faqs)} />
      <section
        id="interior-hero"
        className="arrival"
        data-surface="white"
        aria-labelledby="hero-heading"
      >
        <div className="vva-container arrival-layout">
          <Breadcrumbs
            className="arrival-crumb"
            items={[
              { label: "Home", href: "/" },
              { label: "Interior Design", href: "/interior-design" },
            ]}
          />
          <div className="arrival-main">
            <div className="arrival-copy">
              <p className="kicker">
                Division {hub.number} <i className="dot" /> Spatial Craft
              </p>
              <SplitHeading
                as="h1"
                id="hero-heading"
                tabIndex={-1}
                trigger="ready"
                delay={0.08}
              >
                Interior <em className="font-light italic">Design</em>
              </SplitHeading>
              <p className="intro-text">{hub.summary}</p>
              <Reveal trigger="ready" delay={0.2} className="actions">
                <PrimaryButton
                  label="Book a Private Consultation"
                  href="/contact"
                  analyticsEvent="book_consultation_click"
                  ctaLocation="interior_hub_hero"
                  pageName="interior-design"
                />
                <a
                  className="quiet-link"
                  href="#interior-services"
                  data-transition-ignore="true"
                >
                  Explore Services &darr;
                </a>
              </Reveal>
            </div>
            <StudyInspector idleLabel="Reveal ceiling plan" activeLabel="Assemble salon">
              <InteriorGalleryStudy />
            </StudyInspector>
          </div>
          <ArrivalRail
            scrollHref="#interior-scope"
            ariaLabel="Interior Design sections"
            items={[
              { number: "01", label: "Ethos & Scope", href: "#interior-scope" },
              { number: "02", label: "Eight Services", href: "#interior-services" },
              {
                number: "03",
                label: "Outline & Form",
                href: "#interior-transformation",
              },
            ]}
          />
        </div>
      </section>

      <Section surface="beige" id="interior-scope">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Design Approach">
              Tactile Quietness, <em className="font-light italic">Resolved Joinery.</em>
            </SectionHeading>
            <DraftNotice area="Interior Design approach" className="mt-6" />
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

      <DivisionIndex id="interior-design" />

      <Section surface="beige" id="interior-transformation">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Spatial Renewal">
              Line &amp; <em>Form</em>
            </SectionHeading>
            <p className="text-forest/85 mt-5 text-sm leading-relaxed">
              Drag the divider or use the arrow keys to compare the outline and the
              finished form.
            </p>
          </div>
          <div className="lg:col-span-8">
            <BeforeAfterSlider
              beforeLabel="Outline"
              afterLabel="Form"
              beforeSlot="interior-before-condition"
              afterSlot="interior-after-completion"
            />
          </div>
        </div>
      </Section>

      <Section surface="white" id="interior-faq">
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

      <NextChapter currentPath="/interior-design" />
    </PageShell>
  );
}
