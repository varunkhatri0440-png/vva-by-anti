import dynamic from "next/dynamic";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/global/Breadcrumbs";
import { DraftNotice } from "@/components/primitives/DraftNotice";
import { PageShell } from "@/components/primitives/PageShell";
import { PrimaryButton } from "@/components/primitives/PrimaryButton";
import { Section } from "@/components/primitives/Section";
import { PROCESS_STEPS } from "@/lib/data/process";
import { BRAND_FACTS } from "@/lib/siteConfig";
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
    <PageShell page="process" className="pt-20">
      <Section surface="white" id="process-hero">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Our Process", href: "/process" },
          ]}
        />
        <div className="paired">
          <div>
            <p className="kicker">Our Process</p>
            <h1 className="display-title" tabIndex={-1}>
              From Brief to <em>Built Reality.</em>
            </h1>
          </div>
          <div className="self-end">
            <p>
              Clear checkpoints connect initial ambition to construction-grade drawings
              and calm completion.
            </p>
            <DraftNotice area="Process methodology" className="mt-6" />
          </div>
        </div>
      </Section>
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
