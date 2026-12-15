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
import type { ServiceHubRecord, ServiceSubpageRecord } from "@/lib/data/services";
import { buildFaqSchema, buildServiceSchema } from "@/lib/schema";
import { ImageReveal } from "@/motion/components/ImageReveal";
import { Reveal } from "@/motion/components/Reveal";
import { SplitHeading } from "@/motion/components/SplitHeading";

interface ServiceSubpageViewProps {
  hub: ServiceHubRecord;
  service: ServiceSubpageRecord;
}

export function ServiceSubpageView({ hub, service }: ServiceSubpageViewProps) {
  const divisionHref = `/${hub.id}`;
  const fullPath = `${divisionHref}/${service.slug}`;

  return (
    <PageShell page={`${hub.id}-${service.slug}`} className="pt-20">
      <JsonLd
        data={buildServiceSchema({
          name: `${service.title} — ${hub.title}`,
          description: service.subtitle,
          path: fullPath,
        })}
      />
      <JsonLd data={buildFaqSchema(service.faqs)} />
      <Section surface="white" id="service-hero">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: hub.title, href: divisionHref },
            { label: service.title, href: `${divisionHref}/${service.slug}` },
          ]}
        />

        <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Eyebrow withRule>
              {hub.number} &middot; {hub.title}
            </Eyebrow>
            <SplitHeading
              as="h1"
              id="hero-heading"
              tabIndex={-1}
              trigger="ready"
              delay={0.08}
              className="text-h1 mt-5 font-serif leading-[1.05] font-light outline-none"
            >
              {service.title}
            </SplitHeading>
            <p className="text-forest/85 text-body mt-6 max-w-[58ch] leading-relaxed">
              {service.subtitle}
            </p>

            <DraftNotice area={`${hub.title} — ${service.title}`} className="mt-6">
              Service scope copy requires VVA final sign-off before launch.
            </DraftNotice>

            <Reveal
              trigger="ready"
              delay={0.2}
              className="mt-8 flex flex-wrap items-center gap-6"
            >
              <PrimaryButton
                label="Book a Private Consultation"
                href="/contact"
                analyticsEvent="book_consultation_click"
                ctaLocation="service_subpage_hero"
                pageName={`${hub.id}/${service.slug}`}
              />
              <TextLink href={divisionHref} label={`Explore All ${hub.title}`} />
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <ImageReveal trigger="ready" heroScale className="w-full">
              <PlaceholderImage aspect="3:2" slot={`service-${service.slug}-hero`} />
            </ImageReveal>
          </div>
        </div>
      </Section>

      <Section surface="beige" id="service-scope">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Overview">
              Approach &amp; <em className="font-light italic">Scope Definition.</em>
            </SectionHeading>
            <p className="text-forest/85 text-body mt-6 leading-relaxed">
              {service.overview}
            </p>
            <div className="border-forest/20 mt-8 border-t pt-6">
              <p className="text-forest/75 text-xs tracking-[0.16em] uppercase">
                Coordination Focus
              </p>
              <p className="text-forest/85 mt-3 text-sm leading-relaxed">
                {service.coordinationFocus}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:col-span-7">
            <div className="border-forest/20 border-t pt-6">
              <h3 className="font-serif text-xl font-normal">Where This Fits</h3>
              <ul className="text-forest/85 mt-4 space-y-3 text-sm leading-relaxed">
                {service.idealFor.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span aria-hidden="true" className="text-gold">
                      &mdash;
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-forest/20 border-t pt-6">
              <h3 className="font-serif text-xl font-normal">Key Deliverables</h3>
              <ul className="text-forest/85 mt-4 space-y-3 text-sm leading-relaxed">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden="true" className="text-gold">
                      &mdash;
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      <Section surface="white" id="service-detail-visual">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <ImageReveal className="w-full">
              <PlaceholderImage
                aspect="16:9"
                slot={`service-${service.slug}-case-study`}
              />
            </ImageReveal>
          </div>
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Consultation">
              Discuss Your <em className="font-light italic">Site Requirements.</em>
            </SectionHeading>
            <p className="text-forest/85 mt-5 text-sm leading-relaxed">
              Share your property details, drawings (if prepared), and project city during
              a private introductory consultation.
            </p>
            <div className="mt-8">
              <PrimaryButton
                label="Book a Private Consultation"
                href="/contact"
                analyticsEvent="book_consultation_click"
                ctaLocation="service_subpage_band"
                pageName={`${hub.id}/${service.slug}`}
              />
            </div>
          </div>
        </div>
      </Section>

      <Section surface="beige" id="service-faq">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Questions">
              Practical <em className="font-light italic">Clarity.</em>
            </SectionHeading>
          </div>
          <div className="lg:col-span-8">
            <ServiceFaqAccordion items={service.faqs} />
          </div>
        </div>
      </Section>

      <NextChapter
        currentPath={divisionHref}
        eyebrow="Return or Continue"
        title="Explore Our Projects"
        href="/projects"
      />
    </PageShell>
  );
}
