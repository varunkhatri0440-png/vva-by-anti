import { Breadcrumbs } from "@/components/global/Breadcrumbs";
import { DraftNotice } from "@/components/primitives/DraftNotice";
import { JsonLd } from "@/components/primitives/JsonLd";
import { PageShell } from "@/components/primitives/PageShell";
import { PrimaryButton } from "@/components/primitives/PrimaryButton";
import { Section } from "@/components/primitives/Section";
import { ServiceFaqAccordion } from "@/components/sections/ServiceFaqAccordion";
import {
  getDivisionSubpages,
  type ServiceHubRecord,
  type ServiceSubpageRecord,
} from "@/lib/data/services";
import { BRAND_FACTS } from "@/lib/siteConfig";
import { buildFaqSchema, buildServiceSchema } from "@/lib/schema";
import { TransitionLink } from "@/motion/transitions/TransitionLink";
import { LineIcon } from "@/components/primitives/LineIcon";

interface ServiceSubpageViewProps {
  hub: ServiceHubRecord;
  service: ServiceSubpageRecord;
}

export function ServiceSubpageView({ hub, service }: ServiceSubpageViewProps) {
  const division = `/${hub.id}`;
  const path = `${division}/${service.slug}`;
  const pages = getDivisionSubpages(hub.id);
  const index = pages.findIndex((d) => d.slug === service.slug);
  const next = pages[(index + 1) % pages.length] ?? service;
  return (
    <PageShell page={`${hub.id}-${service.slug}`} className="pt-20">
      <JsonLd
        data={buildServiceSchema({
          name: `${service.title} - ${hub.title}`,
          description: service.subtitle,
          path,
        })}
      />
      <JsonLd data={buildFaqSchema(service.faqs)} />
      <Section id="service-hero" surface="white" className="brief-page">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: hub.title, href: division },
            { label: service.title, href: path },
          ]}
        />
        <div className="paired">
          <div>
            <p className="kicker">
              {hub.title} &nbsp; / &nbsp; {String(index + 1).padStart(2, "0")}
            </p>
            <h1 tabIndex={-1} className="display-title">
              {service.title}
            </h1>
            <p className="max-w-lg">{service.subtitle}</p>
            <div className="actions">
              <PrimaryButton
                label={BRAND_FACTS.primaryCta}
                href="/contact"
                pageName={hub.id}
                analyticsEvent="book_consultation_click"
                ctaLocation={service.slug}
              />
              <a className="quiet-link" href="#service-faq">
                FAQs &darr;
              </a>
            </div>
          </div>
          <div className="scope-list">
            <h2>Key Deliverables</h2>
            <ol>
              {service.deliverables.map((item, i) => (
                <li key={item}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {item}
                </li>
              ))}
            </ol>
            <DraftNotice area={service.title} className="mt-5" />
          </div>
        </div>
      </Section>
      <Section id="service-scope" surface="beige">
        <div className="paired">
          <div>
            <h2 className="text-h2 mb-6">Where This Fits</h2>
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
      <Section id="service-faq" surface="white">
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
