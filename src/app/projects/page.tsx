import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/global/Breadcrumbs";
import { ProjectFinder } from "@/components/sections/ProjectFinder";
import { ArrivalRail } from "@/components/primitives/ArrivalRail";
import { DraftNotice } from "@/components/primitives/DraftNotice";
import { PageShell } from "@/components/primitives/PageShell";
import { PrimaryButton } from "@/components/primitives/PrimaryButton";
import { Section } from "@/components/primitives/Section";
import { ProjectsFilterGrid } from "@/components/sections/ProjectsFilterGrid";
import { PortfolioFolioStudy } from "@/components/studies/PortfolioFolioStudy";
import { StudyInspector } from "@/components/studies/StudyInspector";
import { getPublishedProjects } from "@/lib/cms/repository";
import { Reveal } from "@/motion/components/Reveal";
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
    <PageShell page="projects">
      <section
        id="projects-hero"
        className="arrival"
        data-surface="white"
        aria-labelledby="hero-heading"
      >
        <div className="vva-container arrival-layout">
          <Breadcrumbs
            className="arrival-crumb"
            items={[
              { label: "Home", href: "/" },
              { label: "Our Projects", href: "/projects" },
            ]}
          />
          <div className="arrival-main">
            <div className="arrival-copy">
              <p className="kicker">
                Selected Commissions <i className="dot" /> Pan-India
              </p>
              <SplitHeading
                as="h1"
                id="hero-heading"
                tabIndex={-1}
                trigger="ready"
                delay={0.08}
              >
                Our <em className="font-light italic">Projects</em>
              </SplitHeading>
              {projects.length ? (
                <p className="intro-text">
                  Explore our residential, commercial, architectural and construction
                  projects through thoughtfully presented project stories and galleries.
                </p>
              ) : (
                <>
                  <p className="intro-text">
                    Commission dossiers by typology across residential interiors,
                    architecture, and turnkey construction.
                  </p>
                  <DraftNotice area="Project portfolio" className="mt-5">
                    No project stories are published yet. Explore services for your
                    project below.
                  </DraftNotice>
                </>
              )}
              <Reveal trigger="ready" delay={0.2} className="actions">
                <PrimaryButton
                  label="Book a Private Consultation"
                  href="/contact"
                  analyticsEvent="book_consultation_click"
                  ctaLocation="projects_hero"
                  pageName="projects"
                />
                <a
                  className="quiet-link"
                  href="#projects-directory"
                  data-transition-ignore="true"
                >
                  Commission Finder &darr;
                </a>
              </Reveal>
            </div>
            <StudyInspector idleLabel="Fan folio plates" activeLabel="Stack plates">
              <PortfolioFolioStudy />
            </StudyInspector>
          </div>
          <ArrivalRail
            scrollHref="#projects-directory"
            ariaLabel="Portfolio divisions"
            items={[
              { number: "01", label: "Interior Design", href: "/interior-design" },
              { number: "02", label: "Architecture", href: "/architecture" },
              { number: "03", label: "Construction", href: "/construction" },
            ]}
          />
        </div>
      </section>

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
