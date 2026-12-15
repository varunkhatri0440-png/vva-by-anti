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
import { ArchitectureDatumStudy } from "@/components/studies/ArchitectureDatumStudy";
import { StudyInspector } from "@/components/studies/StudyInspector";
import { SERVICE_HUBS } from "@/lib/data/services";
import { buildFaqSchema, buildServiceSchema } from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";
import { Reveal } from "@/motion/components/Reveal";
import { SplitHeading } from "@/motion/components/SplitHeading";

const BlueprintDraw = dynamic(() =>
  import("@/motion/components/BlueprintDraw").then((mod) => mod.BlueprintDraw),
);

const hub = SERVICE_HUBS.architecture;

export const metadata: Metadata = buildPageMetadata({
  title: hub.title,
  description: hub.summary,
  path: "/architecture",
});

export default function ArchitecturePage() {
  return (
    <PageShell page="architecture">
      <JsonLd
        data={buildServiceSchema({
          name: hub.title,
          description: hub.summary,
          path: "/architecture",
        })}
      />
      <JsonLd data={buildFaqSchema(hub.faqs)} />
      <section
        id="architecture-hero"
        className="arrival"
        data-surface="forest"
        aria-labelledby="hero-heading"
      >
        <div className="vva-container arrival-layout">
          <Breadcrumbs
            surface="forest"
            className="arrival-crumb"
            items={[
              { label: "Home", href: "/" },
              { label: "Architecture", href: "/architecture" },
            ]}
          />
          <div className="arrival-main">
            <div className="arrival-copy">
              <p className="kicker">
                Division {hub.number} <i className="dot" /> Masterplanning
              </p>
              <SplitHeading
                as="h1"
                id="hero-heading"
                tabIndex={-1}
                trigger="ready"
                delay={0.08}
              >
                Architecture{" "}
                <em className="text-gold font-light italic">&amp; Planning</em>
              </SplitHeading>
              <p className="intro-text">{hub.summary}</p>
              <Reveal trigger="ready" delay={0.2} className="actions">
                <PrimaryButton
                  label="Book a Private Consultation"
                  href="/contact"
                  inverted
                  analyticsEvent="book_consultation_click"
                  ctaLocation="architecture_hub_hero"
                  pageName="architecture"
                />
                <a
                  className="quiet-link"
                  href="#architecture-services"
                  data-transition-ignore="true"
                >
                  Explore Services &darr;
                </a>
              </Reveal>
            </div>
            <StudyInspector
              surface="forest"
              idleLabel="Separate volumes"
              activeLabel="Assemble massing"
            >
              <ArchitectureDatumStudy />
            </StudyInspector>
          </div>
          <ArrivalRail
            scrollHref="#architecture-scope"
            ariaLabel="Architecture sections"
            items={[
              { number: "01", label: "Climate Ethos", href: "#architecture-scope" },
              {
                number: "02",
                label: "Plan Resolution",
                href: "#architecture-blueprint-resolution",
              },
              { number: "03", label: "Seven Services", href: "#architecture-services" },
            ]}
          />
        </div>
      </section>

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
        </div>

        <div className="mt-10">
          <BlueprintDraw
            slot="architecture-plan-to-photo"
            aspect="16:9"
            resolveIntoPhoto={false}
          />
        </div>
      </Section>

      <DivisionIndex id="architecture" />

      <Section surface="white" id="architecture-faq">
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

      <NextChapter currentPath="/architecture" />
    </PageShell>
  );
}
