import dynamic from "next/dynamic";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/global/Breadcrumbs";
import { NextChapter } from "@/components/global/NextChapter";
import { DraftNotice } from "@/components/primitives/DraftNotice";
import { Eyebrow } from "@/components/primitives/Eyebrow";
import { PageShell } from "@/components/primitives/PageShell";
import { PrimaryButton } from "@/components/primitives/PrimaryButton";
import { Section } from "@/components/primitives/Section";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { PROCESS_STEPS } from "@/lib/data/process";
import type { PinStepItem } from "@/motion/components/PinSection";
import { SplitHeading } from "@/motion/components/SplitHeading";

const BlueprintDraw = dynamic(() =>
  import("@/motion/components/BlueprintDraw").then((mod) => mod.BlueprintDraw),
);

const PinSection = dynamic(() =>
  import("@/motion/components/PinSection").then((mod) => mod.PinSection),
);

export const metadata: Metadata = buildPageMetadata({
  title: "Our Process",
  description:
    "Eight structured stages guiding projects from discovery and brief through drawings, costing, execution, handover, and aftercare.",
  path: "/process",
});

const PIN_OVERVIEW: readonly PinStepItem[] = PROCESS_STEPS.map((s) => ({
  numeral: s.numeral,
  title: s.name,
  description: s.vvaDoes,
}));

export default function ProcessPage() {
  return (
    <PageShell page="process" className="pt-20">
      <Section surface="white" id="process-hero">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Our Process", href: "/process" },
          ]}
        />

        <div className="mt-8 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow withRule>Studio Methodology</Eyebrow>
            <SplitHeading
              as="h1"
              id="hero-heading"
              tabIndex={-1}
              trigger="ready"
              className="text-h1 mt-5 font-serif leading-[1.04] font-light outline-none"
            >
              Eight Stages from <em className="font-light italic">Brief to Handover.</em>
            </SplitHeading>
          </div>
          <div className="space-y-5 lg:col-span-5">
            <p className="text-forest/85 text-body leading-relaxed">
              Clear checkpoints connect initial ambition to construction-grade drawings
              and calm completion.
            </p>
            <DraftNotice area="Process methodology">
              No synthetic durations are claimed online; project schedules are compiled
              once site scope and property constraints are assessed.
            </DraftNotice>
          </div>
        </div>
      </Section>

      <Section surface="beige" id="process-blueprint">
        <BlueprintDraw
          slot="process-drawing-evolution"
          aspect="16:9"
          resolveIntoPhoto={false}
        />
      </Section>

      <Section surface="forest" id="process-pinned">
        <PinSection
          surface="forest"
          steps={PIN_OVERVIEW}
          leftContent={
            <div>
              <SectionHeading eyebrow="Sequenced Delivery" surface="forest">
                How Decisions{" "}
                <em className="text-gold font-light italic">Flow Forward.</em>
              </SectionHeading>
              <p className="text-body mt-6 max-w-md leading-relaxed text-white/85">
                Each gate confirms alignment before subsequent structural, joinery, or
                financial commitments proceed.
              </p>
            </div>
          }
        />
      </Section>

      <Section surface="beige" id="process-matrix">
        <SectionHeading eyebrow="Shared Clarity">
          Stage Responsibilities &amp;{" "}
          <em className="font-light italic">Deliverables.</em>
        </SectionHeading>

        <div className="mt-10 space-y-6">
          {PROCESS_STEPS.map((step) => (
            <article
              key={step.numeral}
              className="border-forest/20 grid grid-cols-1 gap-6 border bg-white p-6 lg:grid-cols-12 lg:p-8"
            >
              <div className="lg:col-span-3">
                <span className="text-forest/80 font-serif text-sm tracking-[0.2em]">
                  {step.numeral}
                </span>
                <h3 className="mt-2 font-serif text-2xl font-light">{step.name}</h3>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:col-span-9">
                <div>
                  <p className="text-forest/80 text-xs tracking-[0.14em] uppercase">
                    What VVA Does
                  </p>
                  <p className="text-forest/85 mt-2 text-sm leading-relaxed">
                    {step.vvaDoes}
                  </p>
                </div>
                <div>
                  <p className="text-forest/80 text-xs tracking-[0.14em] uppercase">
                    What You Provide
                  </p>
                  <p className="text-forest/85 mt-2 text-sm leading-relaxed">
                    {step.clientProvides}
                  </p>
                </div>
                <div>
                  <p className="text-forest/80 text-xs tracking-[0.14em] uppercase">
                    What You Receive
                  </p>
                  <p className="text-forest/85 mt-2 text-sm leading-relaxed">
                    {step.clientReceives}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12">
          <PrimaryButton
            label="Book a Private Consultation"
            href="/contact"
            analyticsEvent="book_consultation_click"
            ctaLocation="process_page"
            pageName="process"
          />
        </div>
      </Section>

      <NextChapter currentPath="/process" />
    </PageShell>
  );
}
