import dynamic from "next/dynamic";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/global/Breadcrumbs";
import { ArrivalRail } from "@/components/primitives/ArrivalRail";
import { DraftNotice } from "@/components/primitives/DraftNotice";
import { PageShell } from "@/components/primitives/PageShell";
import { PrimaryButton } from "@/components/primitives/PrimaryButton";
import { Section } from "@/components/primitives/Section";
import { ProcessSequenceStudy } from "@/components/studies/ProcessSequenceStudy";
import { StudyInspector } from "@/components/studies/StudyInspector";
import { PROCESS_STEPS } from "@/lib/data/process";
import { BRAND_FACTS } from "@/lib/siteConfig";
import { Reveal } from "@/motion/components/Reveal";
import { SplitHeading } from "@/motion/components/SplitHeading";
import { TransitionLink } from "@/motion/transitions/TransitionLink";

const ProcessGuide = dynamic(() =>
  import("@/components/sections/ProcessGuide").then((m) => m.ProcessGuide),
);
export const metadata = buildPageMetadata({
  title: "Our Process",
  description:
    "Eight structured stages guiding projects from discovery and brief through drawings, costing, execution, handover, and aftercare.",
  path: "/process",
});

export default function ProcessPage() {
  return (
    <PageShell page="process">
      <section
        id="process-hero"
        className="arrival"
        data-surface="white"
        aria-labelledby="hero-heading"
      >
        <div className="vva-container arrival-layout">
          <Breadcrumbs
            className="arrival-crumb"
            items={[
              { label: "Home", href: "/" },
              { label: "Our Process", href: "/process" },
            ]}
          />
          <div className="arrival-main">
            <div className="arrival-copy arrival-copy--wide">
              <p className="kicker">
                Our Process <i className="dot" /> Eight Stages
              </p>
              <SplitHeading
                as="h1"
                id="hero-heading"
                tabIndex={-1}
                trigger="ready"
                delay={0.08}
              >
                From Brief to <em className="font-light italic">Built Reality.</em>
              </SplitHeading>
              <p className="intro-text">
                Clear checkpoints connect initial ambition to construction-grade drawings
                and calm completion.
              </p>
              <DraftNotice area="Process methodology" className="mt-5" />
              <Reveal trigger="ready" delay={0.2} className="actions">
                <PrimaryButton
                  label={BRAND_FACTS.primaryCta}
                  href="/contact"
                  analyticsEvent="book_consultation_click"
                  ctaLocation="process_hero"
                  pageName="process"
                />
                <a
                  className="quiet-link"
                  href="#process-pinned"
                  data-transition-ignore="true"
                >
                  Stage Ledger &darr;
                </a>
              </Reveal>
            </div>
            <StudyInspector idleLabel="Inspect milestones" activeLabel="Close section">
              <ProcessSequenceStudy />
            </StudyInspector>
          </div>
          <ArrivalRail
            scrollHref="#process-pinned"
            ariaLabel="Process milestones"
            items={[
              { number: "01", label: "Brief & Site", href: "#stage-01" },
              { number: "04", label: "Working Drawings", href: "#stage-04" },
              { number: "08", label: "Handover & Care", href: "#stage-08" },
            ]}
          />
        </div>
      </section>
      <Section surface="forest" id="process-pinned">
        <ProcessGuide>
          <nav aria-label="Project stages">
            {PROCESS_STEPS.map((s) => (
              <a key={s.numeral} href={`#stage-${s.numeral}`}>
                <small>{s.numeral}</small>
                {s.name}
              </a>
            ))}
          </nav>
          <div>
            {PROCESS_STEPS.map((step) => (
              <article key={step.numeral} id={`stage-${step.numeral}`}>
                <p className="kicker">
                  Stage {step.numeral} of {String(PROCESS_STEPS.length).padStart(2, "0")}
                </p>
                <h2>{step.name}</h2>
                <p>{step.vvaDoes}</p>
                <dl>
                  <div>
                    <dt>What You Provide</dt>
                    <dd>{step.clientProvides}</dd>
                  </div>
                  <div>
                    <dt>What You Receive</dt>
                    <dd>{step.clientReceives}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </ProcessGuide>
      </Section>
      <Section surface="beige" id="process-end">
        <div className="paired">
          <h2 className="text-h2">
            Private <em>Consultation</em>
          </h2>
          <div className="actions mt-0">
            <PrimaryButton
              label={BRAND_FACTS.primaryCta}
              href="/contact"
              analyticsEvent="book_consultation_click"
              ctaLocation="process_page"
              pageName="process"
            />
            <TransitionLink className="quiet-link" href="/sustainability">
              Sustainability &#8599;
            </TransitionLink>
          </div>
        </div>
      </Section>
    </PageShell>
  );
}
