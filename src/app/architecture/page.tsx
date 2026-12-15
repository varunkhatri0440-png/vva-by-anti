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
import { ImageReveal } from "@/motion/components/ImageReveal";
import { Reveal } from "@/motion/components/Reveal";
import { SplitHeading } from "@/motion/components/SplitHeading";
import { TransitionLink } from "@/motion/transitions/TransitionLink";

const BlueprintDraw = dynamic(() =>
  import("@/motion/components/BlueprintDraw").then((mod) => mod.BlueprintDraw),
);

const hub = SERVICE_HUBS.architecture;
const subpages = getDivisionSubpages("architecture");

export const metadata: Metadata = buildPageMetadata({
  title: hub.title,
  description: hub.summary,
  path: "/architecture",
});

export default function ArchitecturePage() {
  return (
    <PageShell page="architecture" className="pt-20">
      <JsonLd
        data={buildServiceSchema({
          name: hub.title,
          description: hub.summary,
          path: "/architecture",
        })}
      />
      <JsonLd data={buildFaqSchema(hub.faqs)} />
      <Section surface="forest" id="architecture-hero">
        <Breadcrumbs
          surface="forest"
          items={[
            { label: "Home", href: "/" },
            { label: "Architecture", href: "/architecture" },
          ]}
        />

        <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Eyebrow surface="forest" withRule>
              {hub.eyebrow}
            </Eyebrow>
            <SplitHeading
              as="h1"
              id="hero-heading"
              tabIndex={-1}
              trigger="ready"
              delay={0.08}
              className="text-h1 mt-5 font-serif leading-[1.04] font-light text-white outline-none"
            >
              Architecture <em className="text-gold font-light italic">&amp; Planning</em>
            </SplitHeading>
            <p className="text-body mt-6 max-w-[58ch] leading-relaxed text-white/85">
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
                inverted
                analyticsEvent="book_consultation_click"
                ctaLocation="architecture_hub_hero"
                pageName="architecture"
              />
              <TextLink href="/projects" label="Our Projects" surface="forest" />
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <ImageReveal trigger="ready" heroScale className="w-full">
              <PlaceholderImage aspect="4:5" tone="forest" slot="architecture-hub-hero" />
            </ImageReveal>
          </div>
        </div>
      </Section>

      <Section surface="beige" id="architecture-scope">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Architectural Ethos">
              Climate, Proportion &amp;{" "}
              <em className="font-light italic">Measured Structure.</em>
            </SectionHeading>
            <DraftNotice area="Architecture ethos" className="mt-6" />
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

      <Section surface="white" id="architecture-blueprint-resolution">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow="Drawn Intent to Built Reality">
              Architectural Plan <em className="font-light italic">Resolution.</em>
            </SectionHeading>
          </div>
          <p className="text-forest/80 text-sm leading-relaxed lg:col-span-5">
            Vector technical lines trace structural bays and courtyard voids before
            resolving smoothly into finished built imagery.
          </p>
        </div>

        <div className="mt-10">
          <BlueprintDraw
            slot="architecture-plan-to-photo"
            aspect="16:9"
            resolveIntoPhoto
          />
        </div>
      </Section>

      <Section surface="beige" id="architecture-services">
        <SectionHeading eyebrow="Capabilities">
          Seven Architectural <em className="font-light italic">Disciplines.</em>
        </SectionHeading>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {subpages.map((item, idx) => (
            <TransitionLink
              key={item.slug}
              href={`/architecture/${item.slug}`}
              data-cursor="explore"
              className="group border-forest/20 hover:border-forest focus-visible:outline-forest flex flex-col justify-between border bg-white/75 p-7 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2"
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
                Explore Discipline &rarr;
              </span>
            </TransitionLink>
          ))}
        </div>
      </Section>

      <Section surface="white" id="architecture-faq">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Questions">
              Planning <em className="font-light italic">Clarity.</em>
            </SectionHeading>
          </div>
          <div className="lg:col-span-8">
            <ServiceFaqAccordion items={hub.faqs} />
          </div>
        </div>
      </Section>

      <NextChapter currentPath="/architecture" />
    </PageShell>
  );
}
