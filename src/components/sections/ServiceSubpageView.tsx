import { Breadcrumbs } from "@/components/global/Breadcrumbs";
import { ArrivalRail } from "@/components/primitives/ArrivalRail";
import { DraftNotice } from "@/components/primitives/DraftNotice";
import { JsonLd } from "@/components/primitives/JsonLd";
import { LineIcon } from "@/components/primitives/LineIcon";
import { PageShell } from "@/components/primitives/PageShell";
import { PrimaryButton } from "@/components/primitives/PrimaryButton";
import { Section } from "@/components/primitives/Section";
import { ServiceFaqAccordion } from "@/components/sections/ServiceFaqAccordion";
import { ServiceDivisionPlate } from "@/components/studies/ServiceDivisionPlate";
import { StudyInspector } from "@/components/studies/StudyInspector";
import {
  getDivisionSubpages,
  type ServiceHubRecord,
  type ServiceSubpageRecord,
} from "@/lib/data/services";
import { buildFaqSchema, buildServiceSchema } from "@/lib/schema";
import { BRAND_FACTS } from "@/lib/siteConfig";
import { Reveal } from "@/motion/components/Reveal";
import { SplitHeading } from "@/motion/components/SplitHeading";
import { TransitionLink } from "@/motion/transitions/TransitionLink";

interface ServiceSubpageViewProps {
  hub: ServiceHubRecord;
  service: ServiceSubpageRecord;
}

const HERO_SURFACE = {
  "interior-design": "white",
  architecture: "forest",
  construction: "beige",
} as const;

const SECTION_RHYTHM = {
  "interior-design": { deliverables: "beige", scope: "white", faq: "beige" },
  architecture: { deliverables: "beige", scope: "white", faq: "beige" },
  construction: { deliverables: "white", scope: "beige", faq: "white" },
} as const;

const INSPECT_LABELS = {
  "interior-design": { idle: "Reveal ceiling plan", active: "Assemble view" },
  architecture: { idle: "Separate volumes", active: "Assemble massing" },
  construction: { idle: "Explode assembly", active: "Lock structure" },
} as const;

export function ServiceSubpageView({ hub, service }: ServiceSubpageViewProps) {
  const division = `/${hub.id}`;
  const path = `${division}/${service.slug}`;
  const pages = getDivisionSubpages(hub.id);
  const index = pages.findIndex((d) => d.slug === service.slug);
  const next = pages[(index + 1) % pages.length] ?? service;

  const heroSurface = HERO_SURFACE[hub.id];
  const rhythm = SECTION_RHYTHM[hub.id];
  const inspectLabels = INSPECT_LABELS[hub.id];
  const isForestHero = heroSurface === "forest";

  return (
    <PageShell page={`${hub.id}-${service.slug}`}>
      <JsonLd
        data={buildServiceSchema({
          name: `${service.title} - ${hub.title}`,
          description: service.subtitle,
          path,
        })}
      />
      <JsonLd data={buildFaqSchema(service.faqs)} />

      <section
        id="service-hero"
        className="arrival"
        data-surface={heroSurface}
        aria-labelledby="hero-heading"
      >
        <div className="vva-container arrival-layout">
          <Breadcrumbs
            surface={isForestHero ? "forest" : "light"}
            className="arrival-crumb"
            items={[
              { label: "Home", href: "/" },
              { label: hub.title, href: division },
              { label: service.title, href: path },
            ]}
          />
          <div className="arrival-main">
            <div className="arrival-copy arrival-copy--wide">
              <p className="kicker">
                {hub.title} <i className="dot" /> {String(index + 1).padStart(2, "0")}
              </p>
              <SplitHeading
                as="h1"
                id="hero-heading"
                tabIndex={-1}
                trigger="ready"
                delay={0.08}
              >
                {service.title}
              </SplitHeading>
              <p className="intro-text">{service.subtitle}</p>
              <Reveal trigger="ready" delay={0.2} className="actions">
                <PrimaryButton
                  label={BRAND_FACTS.primaryCta}
                  href="/contact"
                  inverted={isForestHero}
                  pageName={hub.id}
                  analyticsEvent="book_consultation_click"
                  ctaLocation={service.slug}
                />
                <a
                  className="quiet-link"
                  href="#service-deliverables"
                  data-transition-ignore="true"
                >
                  Deliverables &darr;
                </a>
              </Reveal>
            </div>
            <StudyInspector
              surface={isForestHero ? "forest" : "light"}
              idleLabel={inspectLabels.idle}
              activeLabel={inspectLabels.active}
            >
              <ServiceDivisionPlate division={hub.id} />
            </StudyInspector>
          </div>
          <ArrivalRail
            scrollHref="#service-deliverables"
            scrollLabel="Scroll to scope"
            ariaLabel="Service dossier sections"
            items={[
              { number: "01", label: "Key Deliverables", href: "#service-deliverables" },
              { number: "02", label: "Where This Fits", href: "#service-scope" },
              { number: "03", label: "Frequently Asked", href: "#service-faq" },
            ]}
          />
        </div>
      </section>

      <Section id="service-deliverables" surface={rhythm.deliverables}>
        <div className="paired">
          <div>
            <p className="kicker">Specification Record</p>
            <h2 className="text-h2 mt-5 font-serif font-light">
              Key <em className="italic">Deliverables</em>
            </h2>
            <p className="text-forest/80 mt-4 max-w-md text-sm leading-relaxed">
              Structured drawings, specification schedules, and milestone inspections
              prepared by our studio team for {service.title.toLowerCase()}.
            </p>
            <DraftNotice area={service.title} className="mt-6" />
          </div>
          <div className="scope-list">
            <ol>
              {service.deliverables.map((item, i) => (
                <li key={item}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {item}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      <Section id="service-scope" surface={rhythm.scope}>
        <div className="paired">
          <div>
            <h2 className="text-h2 mb-6">
              Where This <em className="italic">Fits</em>
            </h2>
            <ul className="lined-list">
              {service.idealFor.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
          <div className="space-y-5">
            <h2 className="text-h3">Overview</h2>
            <p>{service.overview}</p>
            <h2 className="text-h3">Coordination Focus</h2>
            <p>{service.coordinationFocus}</p>
          </div>
        </div>
      </Section>

      <Section id="service-faq" surface={rhythm.faq}>
        <div className="paired">
          <h2 className="text-h2">
            Frequently Asked <em>Questions</em>
          </h2>
          <ServiceFaqAccordion items={service.faqs} />
        </div>
        <nav className="next-service" aria-label="Related services">
          <TransitionLink className="quiet-link" href={division}>
            &larr; All {hub.title}
          </TransitionLink>
          {next && (
            <TransitionLink className="quiet-link" href={`${division}/${next.slug}`}>
              {next.title}
              <LineIcon name="arrow-right" />
            </TransitionLink>
          )}
        </nav>
      </Section>
    </PageShell>
  );
}
