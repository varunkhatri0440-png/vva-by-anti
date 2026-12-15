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
import { DivisionIndex } from "@/components/sections/DivisionIndex";
import { ServiceFaqAccordion } from "@/components/sections/ServiceFaqAccordion";
import { SERVICE_HUBS } from "@/lib/data/services";
import { buildFaqSchema, buildServiceSchema } from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";
import { ImageReveal } from "@/motion/components/ImageReveal";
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
    <PageShell page="interior-design" className="pt-20">
      <JsonLd
        data={buildServiceSchema({
          name: hub.title,
          description: hub.summary,
          path: "/interior-design",
        })}
      />
      <JsonLd data={buildFaqSchema(hub.faqs)} />
      <Section surface="white" id="interior-hero">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Interior Design", href: "/interior-design" },
          ]}
        />

        <div className="mt-8 space-y-10">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Eyebrow withRule>Division {hub.number}</Eyebrow>
              <SplitHeading
                as="h1"
                id="hero-heading"
                tabIndex={-1}
                trigger="ready"
                delay={0.08}
                className="text-h1 mt-5 font-serif leading-[1.02] font-light outline-none"
              >
                Interior <em className="font-light italic">Design</em>
              </SplitHeading>
            </div>
            <div className="lg:col-span-5">
              <p className="text-forest/85 text-body leading-relaxed">{hub.summary}</p>
              <Reveal
                trigger="ready"
                delay={0.2}
                className="mt-7 flex flex-wrap items-center gap-6"
              >
                <PrimaryButton
                  label="Book a Private Consultation"
                  href="/contact"
                  analyticsEvent="book_consultation_click"
                  ctaLocation="interior_hub_hero"
                  pageName="interior-design"
                />
                <a className="quiet-link" href="#interior-services">
                  Explore Services &darr;
                </a>
              </Reveal>
            </div>
          </div>

          <ImageReveal trigger="ready" heroScale className="w-full">
            <PlaceholderImage aspect="16:9" slot="interior-design-hub-hero" />
          </ImageReveal>
        </div>
      </Section>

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
