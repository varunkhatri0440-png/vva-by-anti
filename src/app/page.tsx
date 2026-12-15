import dynamic from "next/dynamic";
import { DraftNotice } from "@/components/primitives/DraftNotice";
import { JsonLd } from "@/components/primitives/JsonLd";
import { PageShell } from "@/components/primitives/PageShell";
import { PlaceholderImage } from "@/components/primitives/PlaceholderImage";
import { PrimaryButton } from "@/components/primitives/PrimaryButton";
import { Section } from "@/components/primitives/Section";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { TextLink } from "@/components/primitives/TextLink";
import { HomeHero } from "@/components/sections/HomeHero";
import type { TestimonialItem } from "@/components/sections/TestimonialsSlider";
import {
  getConfirmedTestimonials,
  getPublishedProjects,
  getSiteSettings,
} from "@/lib/cms/repository";
import { HOME_COPY } from "@/lib/data/home";
import { buildOrganizationSchema } from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";
import { BRAND_FACTS } from "@/lib/siteConfig";
import { ImageReveal } from "@/motion/components/ImageReveal";
import { Reveal } from "@/motion/components/Reveal";
import { TransitionLink } from "@/motion/transitions/TransitionLink";

const ServicesTriptych = dynamic(() =>
  import("@/components/sections/ServicesTriptych").then((mod) => mod.ServicesTriptych),
);

const WordScrubText = dynamic(() =>
  import("@/motion/components/WordScrubText").then((mod) => mod.WordScrubText),
);

const Marquee = dynamic(() =>
  import("@/motion/components/Marquee").then((mod) => mod.Marquee),
);

const FeaturedWorkGallery = dynamic(() =>
  import("@/components/sections/FeaturedWorkGallery").then(
    (mod) => mod.FeaturedWorkGallery,
  ),
);

const WhyVvaPinned = dynamic(() =>
  import("@/components/sections/WhyVvaPinned").then((mod) => mod.WhyVvaPinned),
);

const ApproachBlueprint = dynamic(() =>
  import("@/components/sections/ApproachBlueprint").then((mod) => mod.ApproachBlueprint),
);

const TestimonialsSlider = dynamic(() =>
  import("@/components/sections/TestimonialsSlider").then(
    (mod) => mod.TestimonialsSlider,
  ),
);

const INSIGHT_PLACEHOLDER_SLOTS = [
  {
    numeral: "01",
    category: "Editorial Perspective",
    title: "Insight Article Slot 01 — Spatial Planning & Proportion",
    note: "Awaiting VVA editorial manuscript",
  },
  {
    numeral: "02",
    category: "Architecture",
    title: "Insight Article Slot 02 — Daylight, Ventilation & Material Longevity",
    note: "Awaiting VVA editorial manuscript",
  },
  {
    numeral: "03",
    category: "Construction",
    title: "Insight Article Slot 03 — Coordinating Design With Site Execution",
    note: "Awaiting VVA editorial manuscript",
  },
] as const;

export const metadata = buildPageMetadata({
  title: "VVA Interiors & Architects — Design Beyond Spaces",
  description: BRAND_FACTS.brandLine,
  path: "/",
});

export default async function HomePage() {
  const { hero, intro, featuredWork, whyVva, approach, sustainability, finalCta } =
    HOME_COPY;
  const [cmsProjects, cmsTestimonials, siteSettings] = await Promise.all([
    getPublishedProjects(),
    getConfirmedTestimonials(),
    getSiteSettings(),
  ]);

  const featuredProjects = cmsProjects.slice(0, 6).map((p) => ({
    slug: p.slug,
    title: p.title,
    category: p.category,
    location: p.city,
  }));

  const testimonials: readonly TestimonialItem[] = cmsTestimonials.map((t) => ({
    id: t.id,
    quote: t.quote,
    authorLabel: t.authorLabel,
    projectType: t.projectType,
    city: t.city,
  }));

  const hasTestimonials = testimonials.length > 0;
  const insightsSurface = hasTestimonials ? "beige" : "white";

  return (
    <PageShell page="home">
      <JsonLd data={buildOrganizationSchema(siteSettings)} />
      {/* 1. Hero (white) */}
      <HomeHero hero={hero} />

      {/* 2. Intro Statement (beige) */}
      <Section surface="beige" id="philosophy">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow={intro.eyebrow}>
              {intro.headingLead}
              <em className="font-light italic">{intro.headingItalic}</em>
            </SectionHeading>

            <div className="mt-8">
              <WordScrubText
                text={intro.body}
                className="text-h3 font-serif leading-[1.35] font-light"
              />
            </div>

            <Reveal className="mt-8">
              <p className="text-forest/75 text-xs tracking-[0.18em] uppercase">
                {BRAND_FACTS.tagline}
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <ImageReveal className="w-full">
              <PlaceholderImage aspect="4:5" slot="home-philosophy-studio" />
            </ImageReveal>
          </div>
        </div>
      </Section>

      {/* 3. Services Triptych (white) */}
      <Section surface="white" id="services">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Three Divisions">
            Integrated Practice Across{" "}
            <em className="font-light italic">Every Discipline.</em>
          </SectionHeading>
          <Reveal>
            <TextLink href="/process" label="How Divisions Collaborate" />
          </Reveal>
        </div>

        <ServicesTriptych />
      </Section>

      {/* 4. Featured Work (beige) */}
      <FeaturedWorkGallery copy={featuredWork} projects={featuredProjects} />

      {/* 5. Why VVA (forest pinned) */}
      <WhyVvaPinned whyVva={whyVva} />

      {/* 6. Approach (white + BlueprintDraw M10) */}
      <ApproachBlueprint approach={approach} />

      {/* 7. Sustainability (beige) */}
      <Section surface="beige" id="sustainability">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading eyebrow={sustainability.eyebrow}>
              {sustainability.headingLead}
              <em className="font-light italic">{sustainability.headingItalic}</em>
            </SectionHeading>

            <DraftNotice area="Sustainability overview" className="mt-6" />

            <Reveal className="mt-6">
              <p className="text-forest/85 text-body leading-relaxed">
                {sustainability.body}
              </p>
            </Reveal>

            <ul className="border-forest/20 mt-8 divide-y border-t border-b">
              {sustainability.practices.map((practice) => (
                <li
                  key={practice}
                  className="text-forest/85 py-4 text-sm leading-relaxed"
                >
                  {practice}
                </li>
              ))}
            </ul>

            <Reveal className="mt-8">
              <TextLink href="/sustainability" label="Explore Sustainability Approach" />
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <ImageReveal className="w-full">
              <PlaceholderImage aspect="3:2" slot="home-sustainability-craft" />
            </ImageReveal>
          </div>
        </div>
      </Section>

      {/* 8. Testimonials (omitted completely when 0 permission-confirmed records exist) */}
      {hasTestimonials ? <TestimonialsSlider testimonials={testimonials} /> : null}

      {/* 9. Insights Preview (white when Testimonials omitted, beige otherwise) */}
      <Section surface={insightsSurface} id="insights">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Journal & Insights">
            Measured Thinking on <em className="font-light italic">Space &amp; Craft.</em>
          </SectionHeading>
          <Reveal>
            <TextLink href="/insights" label="View All Insights" />
          </Reveal>
        </div>

        <DraftNotice area="Insights preview" className="mt-8">
          Editorial essay slots displayed until VVA publishes approved articles in CMS.
        </DraftNotice>

        <div className="border-forest/20 mt-8 divide-y border-t border-b">
          {INSIGHT_PLACEHOLDER_SLOTS.map((slot) => (
            <TransitionLink
              key={slot.numeral}
              href="/insights"
              className="group focus-visible:outline-forest grid grid-cols-1 items-baseline gap-4 py-7 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 md:grid-cols-12"
            >
              <span className="text-forest/80 font-serif text-sm tracking-[0.2em] md:col-span-2">
                {slot.numeral} &middot; {slot.category}
              </span>
              <span className="text-h3 font-serif font-light md:col-span-7">
                {slot.title}
              </span>
              <span className="text-forest/80 text-xs tracking-[0.14em] uppercase md:col-span-3 md:text-right">
                {slot.note}
              </span>
            </TransitionLink>
          ))}
        </div>
      </Section>

      {/* 10. Final CTA Banner (forest with Marquee M22) */}
      <Section surface="forest" id="consultation-cta">
        <Marquee
          items={[
            BRAND_FACTS.name,
            "Interior Design",
            "Architecture",
            "Construction",
            BRAND_FACTS.tagline,
          ]}
          className="text-gold border-b border-white/15 pb-6 font-serif text-xl tracking-[0.12em] uppercase"
        />

        <div className="mt-14 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow={finalCta.eyebrow} surface="forest">
              {finalCta.headingLead}
              <em className="text-gold font-light italic">{finalCta.headingItalic}</em>
            </SectionHeading>
            <Reveal className="mt-6">
              <p className="text-body max-w-xl leading-relaxed text-white/85">
                {finalCta.body}
              </p>
            </Reveal>
          </div>

          <Reveal className="lg:col-span-5 lg:flex lg:justify-end">
            <PrimaryButton
              label={finalCta.cta}
              href="/contact"
              inverted
              analyticsEvent="book_consultation_click"
              ctaLocation="final_cta_banner"
              pageName="home"
            />
          </Reveal>
        </div>
      </Section>
    </PageShell>
  );
}
