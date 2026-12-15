import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/global/Breadcrumbs";
import { ProjectFinder } from "@/components/sections/ProjectFinder";
import { DraftNotice } from "@/components/primitives/DraftNotice";
import { Eyebrow } from "@/components/primitives/Eyebrow";
import { PageShell } from "@/components/primitives/PageShell";
import { PrimaryButton } from "@/components/primitives/PrimaryButton";
import { Section } from "@/components/primitives/Section";
import { ProjectsFilterGrid } from "@/components/sections/ProjectsFilterGrid";
import { getPublishedProjects } from "@/lib/cms/repository";
import { SplitHeading } from "@/motion/components/SplitHeading";

export const metadata: Metadata = buildPageMetadata({
  title: "Our Projects",
  description:
    "Explore our residential, commercial, architectural and construction projects through thoughtfully presented project stories and galleries.",
  path: "/projects",
});

export default async function ProjectsPage() {
  const projects = await getPublishedProjects();

  return (
    <PageShell page="projects" className="pt-20">
      <Section surface="white" id="projects-hero">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Our Projects", href: "/projects" },
          ]}
        />

        <div className="mt-8 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow withRule>Selected Commissions</Eyebrow>
            <SplitHeading
              as="h1"
              id="hero-heading"
              tabIndex={-1}
              trigger="ready"
              delay={0.08}
              className="text-h1 mt-5 font-serif leading-[1.04] font-light outline-none"
            >
              Our <em className="font-light italic">Projects</em>
            </SplitHeading>
          </div>
          <div className="lg:col-span-5">
            {projects.length ? (
              <p className="text-forest/85 text-body leading-relaxed">
                Explore our residential, commercial, architectural and construction
                projects through thoughtfully presented project stories and galleries.
              </p>
            ) : (
              <DraftNotice area="Project portfolio">
                No project stories are published yet. Explore services for your project
                below.
              </DraftNotice>
            )}
          </div>
        </div>
      </Section>

      <Section surface="beige" id="projects-directory">
        {projects.length ? <ProjectsFilterGrid projects={projects} /> : <ProjectFinder />}

        <div className="border-forest/20 mt-14 flex flex-wrap items-center justify-between gap-6 border-t pt-10">
          <p className="text-forest/80 max-w-lg text-sm leading-relaxed">
            Planning a private residence, boutique commercial interior, or turnkey build?
            Schedule a conversation with our studio principals.
          </p>
          <PrimaryButton
            label="Book a Private Consultation"
            href="/contact"
            analyticsEvent="book_consultation_click"
            ctaLocation="projects_directory"
            pageName="projects"
          />
        </div>
      </Section>
    </PageShell>
  );
}
