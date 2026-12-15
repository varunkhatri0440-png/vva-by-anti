import dynamic from "next/dynamic";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import Image from "next/image";
import { Breadcrumbs } from "@/components/global/Breadcrumbs";
import { NextChapter } from "@/components/global/NextChapter";
import { DraftNotice } from "@/components/primitives/DraftNotice";
import { Eyebrow } from "@/components/primitives/Eyebrow";
import { PageShell } from "@/components/primitives/PageShell";
import { PlaceholderImage } from "@/components/primitives/PlaceholderImage";
import { PrimaryButton } from "@/components/primitives/PrimaryButton";
import { Section } from "@/components/primitives/Section";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { getTeamMembers } from "@/lib/cms/repository";
import { ABOUT_COPY } from "@/lib/data/about";
import { BRAND_FACTS, SERVICE_DIVISIONS } from "@/lib/siteConfig";
import { ImageReveal } from "@/motion/components/ImageReveal";
import { RevealBatch } from "@/motion/components/RevealBatch";
import { SplitHeading } from "@/motion/components/SplitHeading";
import { TransitionLink } from "@/motion/transitions/TransitionLink";

const PinSection = dynamic(() =>
  import("@/motion/components/PinSection").then((mod) => mod.PinSection),
);

export const metadata: Metadata = buildPageMetadata({
  title: "About VVA",
  description:
    "About VVA Interiors & Architects: uniting luxury interior design, architecture, and construction pan-India.",
  path: "/about",
});

export default async function AboutPage() {
  const teamMembers = await getTeamMembers();

  return (
    <PageShell page="about" className="pt-20">
      <Section surface="white" id="about-hero">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "About VVA", href: "/about" },
          ]}
        />

        <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Eyebrow withRule>{ABOUT_COPY.eyebrow}</Eyebrow>
            <SplitHeading
              as="h1"
              id="hero-heading"
              tabIndex={-1}
              trigger="ready"
              className="text-h1 mt-5 font-serif leading-[1.04] font-light outline-none"
            >
              {ABOUT_COPY.headingLead}
              <em className="font-light italic">{ABOUT_COPY.headingItalic}</em>
            </SplitHeading>
            <p className="text-forest/85 text-body mt-6 max-w-[58ch] leading-relaxed">
              {BRAND_FACTS.brandLine}
            </p>
            <DraftNotice area="About studio narrative" className="mt-6">
              Company heritage dates, principal credentials, and studio statistics remain
              omitted until VVA confirms verified records.
            </DraftNotice>
            <div className="mt-8">
              <PrimaryButton
                label="Book a Private Consultation"
                href="/contact"
                analyticsEvent="book_consultation_click"
                ctaLocation="about_hero"
                pageName="about"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <ImageReveal trigger="ready" heroScale className="w-full">
              <PlaceholderImage aspect="3:2" slot="about-studio-hero" />
            </ImageReveal>
          </div>
        </div>
      </Section>

      <Section surface="forest" id="about-story">
        <PinSection
          surface="forest"
          steps={ABOUT_COPY.storyChapters}
          leftContent={
            <div>
              <SectionHeading eyebrow="Studio Story" surface="forest">
                {ABOUT_COPY.storyTitle}
              </SectionHeading>
              <p className="text-body mt-6 max-w-md leading-relaxed text-white/85">
                {BRAND_FACTS.tagline}
              </p>
            </div>
          }
        />
      </Section>

      <Section surface="beige" id="about-values">
        <SectionHeading eyebrow="Design Principles">
          Working Values Across <em className="font-light italic">Every Commission.</em>
        </SectionHeading>

        <RevealBatch
          selector="[data-reveal-item]"
          className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4"
        >
          {ABOUT_COPY.values.map((val) => (
            <div
              key={val.numeral}
              data-reveal-item
              className="border-forest/20 border-t pt-6"
            >
              <span className="text-forest/80 font-serif text-sm tracking-[0.2em]">
                {val.numeral}
              </span>
              <h3 className="mt-3 font-serif text-2xl font-light">{val.title}</h3>
              <p className="text-forest/80 mt-3 text-sm leading-relaxed">{val.detail}</p>
            </div>
          ))}
        </RevealBatch>
      </Section>

      <Section surface="white" id="about-divisions">
        <SectionHeading eyebrow="Practice Architecture">
          Three Disciplines. <em className="font-light italic">One Studio Desk.</em>
        </SectionHeading>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SERVICE_DIVISIONS.map((div) => (
            <TransitionLink
              key={div.id}
              href={div.href}
              data-cursor="explore"
              className="group border-forest/20 hover:border-forest focus-visible:outline-forest flex flex-col justify-between border p-7 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <div>
                <span className="text-forest/80 font-serif text-sm tracking-[0.2em]">
                  {div.number}
                </span>
                <h3 className="text-h3 mt-3 font-serif font-light">{div.label}</h3>
                <p className="text-forest/80 mt-3 text-sm leading-relaxed">
                  {div.summary}
                </p>
              </div>
              <span className="text-forest mt-6 inline-block text-xs tracking-[0.16em] uppercase group-hover:underline">
                Explore Division &rarr;
              </span>
            </TransitionLink>
          ))}
        </div>
      </Section>

      <Section surface="beige" id="about-leadership">
        <SectionHeading eyebrow="Leadership &amp; Team">
          Principals &amp; <em className="font-light italic">Practice Leads.</em>
        </SectionHeading>

        {teamMembers.length === 0 ? (
          <>
            <DraftNotice area="Studio leadership" className="mt-6">
              Leadership portrait and biography slots await verified names, titles, and
              studio photography from VVA.
            </DraftNotice>
            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
              {["01", "02", "03"].map((num) => (
                <div key={num} className="space-y-4">
                  <PlaceholderImage
                    aspect="4:5"
                    slot={`about-team-portrait-${num}`}
                    label="Team portrait slot"
                  />
                  <div className="border-forest/20 border-t pt-3">
                    <p className="font-serif text-xl font-light">Leadership Slot {num}</p>
                    <p className="text-forest/80 mt-1 text-xs tracking-[0.14em] uppercase">
                      Awaiting verified profile
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {teamMembers.map((member) => (
              <div key={member.id} className="space-y-4">
                {member.portrait?.url ? (
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-white">
                    <Image
                      src={member.portrait.url}
                      alt={member.portrait.alt}
                      fill
                      sizes="(min-width: 768px) 30vw, 94vw"
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <PlaceholderImage aspect="4:5" slot={`team-${member.id}`} />
                )}
                <div className="border-forest/20 border-t pt-4">
                  <p className="text-forest/80 text-[length:var(--text-label)] tracking-[0.16em] uppercase">
                    {member.division}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-light">{member.name}</h3>
                  <p className="text-forest/80 mt-1 text-xs tracking-[0.12em] uppercase">
                    {member.role}
                  </p>
                  <p className="text-forest/85 mt-3 text-sm leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </Section>

      <NextChapter currentPath="/about" />
    </PageShell>
  );
}
