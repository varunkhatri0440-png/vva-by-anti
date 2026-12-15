import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/global/Breadcrumbs";
import { NextChapter } from "@/components/global/NextChapter";
import { DraftNotice } from "@/components/primitives/DraftNotice";
import { Eyebrow } from "@/components/primitives/Eyebrow";
import { PageShell } from "@/components/primitives/PageShell";
import { PrimaryButton } from "@/components/primitives/PrimaryButton";
import { Section } from "@/components/primitives/Section";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { TextLink } from "@/components/primitives/TextLink";
import { InteriorGalleryStudy } from "@/components/studies/InteriorGalleryStudy";
import { PortfolioFolioStudy } from "@/components/studies/PortfolioFolioStudy";
import { StudioPracticeStudy } from "@/components/studies/StudioPracticeStudy";
import { getProjectBySlug } from "@/lib/cms/repository";
import { buildPageMetadata } from "@/lib/seo";
import { SplitHeading } from "@/motion/components/SplitHeading";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (project) {
    return buildPageMetadata({
      title: project.title,
      description: project.summary,
      path: `/projects/${project.slug}`,
    });
  }
  return buildPageMetadata({
    title: "Project Case Study",
    description: "Case study frame prepared for verified VVA project records.",
    path: `/projects/${slug}`,
  });
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project && slug !== "sample-slot") {
    notFound();
  }

  const isSample = !project;
  const title = project?.title ?? "Architectural Commission Case Study Slot";
  const category = project?.category ?? "Interior Design / Architecture";
  const propertyType = project?.propertyType ?? "Awaiting Verified Record";
  const location = project
    ? [project.city, project.state].filter(Boolean).join(", ")
    : "Location Pending Verification";
  const areaDisplay = project?.areaDisplay ?? "Area Pending Verification";
  const summary =
    project?.summary ??
    "DRAFT: needs VVA approval. Case study narrative, measured drawings, materials specification, and rights-confirmed photography populate here from Sanity CMS once supplied by VVA.";
  const concept =
    project?.concept ??
    "DRAFT: needs VVA approval. This architectural story slot presents spatial concept notes, daylight orientation decisions, and structural execution coordination once supplied.";
  const scopeList = project?.scopeDelivered ?? [
    "Spatial Planning & Design Development",
    "Material & Millwork Specifications",
    "MEP & Architectural Lighting Coordination",
  ];
  const materials = project?.materialsPalette ?? [
    { name: "Material Slot 01", application: "Flooring / Stone Specification" },
    { name: "Material Slot 02", application: "Joinery / Veneer Specification" },
  ];

  return (
    <PageShell page="project-detail" className="pt-20">
      <Section surface="white" id="project-hero">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Our Projects", href: "/projects" },
            { label: title, href: `/projects/${slug}` },
          ]}
        />

        <div className="mt-8 space-y-6">
          <Eyebrow withRule>{category}</Eyebrow>
          <SplitHeading
            as="h1"
            id="hero-heading"
            tabIndex={-1}
            trigger="ready"
            className="text-h1 font-serif leading-[1.04] font-light outline-none"
          >
            {title}
          </SplitHeading>

          {isSample ? (
            <DraftNotice area="Project case study">
              Structural case study frame (`{slug}`) awaiting verified VVA project record
              and rights-confirmed photographs.
            </DraftNotice>
          ) : null}

          <div
            data-flip-hero={project ? project.slug : "sample-slot"}
            className="bg-beige/40 border-forest/15 relative flex aspect-video w-full items-center justify-center overflow-hidden border p-4 md:p-8"
          >
            {project?.heroImage?.url ? (
              <Image
                src={project.heroImage.url}
                alt={project.heroImage.alt}
                fill
                priority
                sizes="(min-width: 1024px) 1280px, 95vw"
                className="object-cover"
              />
            ) : (
              <PortfolioFolioStudy className="max-h-full w-auto max-w-full" />
            )}
          </div>

          <dl className="border-forest/20 grid grid-cols-2 gap-6 border-y py-6 md:grid-cols-4">
            <div>
              <dt className="text-forest/80 text-[length:var(--text-label)] tracking-[0.16em] uppercase">
                Division
              </dt>
              <dd className="mt-1 font-serif text-lg">{category}</dd>
            </div>
            <div>
              <dt className="text-forest/80 text-[length:var(--text-label)] tracking-[0.16em] uppercase">
                Typology
              </dt>
              <dd className="mt-1 font-serif text-lg">{propertyType}</dd>
            </div>
            <div>
              <dt className="text-forest/80 text-[length:var(--text-label)] tracking-[0.16em] uppercase">
                Location
              </dt>
              <dd className="mt-1 font-serif text-lg">{location}</dd>
            </div>
            <div>
              <dt className="text-forest/80 text-[length:var(--text-label)] tracking-[0.16em] uppercase">
                Footprint
              </dt>
              <dd className="mt-1 font-serif text-lg">{areaDisplay}</dd>
            </div>
          </dl>
        </div>
      </Section>

      <Section surface="beige" id="project-story">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <div>
              <SectionHeading eyebrow="Overview">
                Commission <em className="font-light italic">Narrative.</em>
              </SectionHeading>
              <p className="text-forest/85 text-body mt-5 leading-relaxed">{summary}</p>
            </div>

            {project?.clientBrief ? (
              <div className="border-forest/20 border-t pt-6">
                <h2 className="font-serif text-2xl font-light">Client Brief</h2>
                <p className="text-forest/85 text-body mt-3 leading-relaxed">
                  {project.clientBrief}
                </p>
              </div>
            ) : null}

            <div className="border-forest/20 border-t pt-6">
              <h2 className="font-serif text-2xl font-light">Architectural Concept</h2>
              <p className="text-forest/85 text-body mt-3 leading-relaxed">{concept}</p>
            </div>
          </div>

          <div className="space-y-8 lg:col-span-5">
            <div className="border-forest/20 border-t pt-6">
              <h2 className="font-serif text-2xl font-light">Scope Delivered</h2>
              <ul className="text-forest/85 mt-4 space-y-3 text-sm">
                {scopeList.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden="true" className="text-gold">
                      &mdash;
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-forest/20 border-t pt-6">
              <h2 className="font-serif text-2xl font-light">Materials &amp; Palette</h2>
              <dl className="mt-4 space-y-3 text-sm">
                {materials.map((mat) => (
                  <div
                    key={mat.name}
                    className="border-forest/10 flex justify-between gap-4 border-b pb-2"
                  >
                    <dt className="text-forest font-medium">{mat.name}</dt>
                    <dd className="text-forest/80 text-right">{mat.application}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </Section>

      <Section surface="white" id="project-gallery">
        <SectionHeading eyebrow="Gallery & Drawings">
          Visual <em className="font-light italic">Documentation.</em>
        </SectionHeading>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {project?.gallery && project.gallery.length > 0 ? (
            project.gallery.map((img, idx) => (
              <figure key={`${img.url}-${idx}`} className="space-y-3">
                <div className="bg-beige relative aspect-[3/2] w-full overflow-hidden">
                  <Image
                    src={img.url}
                    alt={img.alt}
                    fill
                    sizes="(min-width: 768px) 46vw, 94vw"
                    className="object-cover"
                  />
                </div>
                {img.caption ? (
                  <figcaption className="text-forest/80 text-xs tracking-[0.12em] uppercase">
                    {img.caption}
                  </figcaption>
                ) : null}
              </figure>
            ))
          ) : (
            <>
              <div className="bg-beige/35 border-forest/15 flex aspect-[3/2] items-center justify-center border p-4">
                <InteriorGalleryStudy className="max-h-full w-full" />
              </div>
              <div className="bg-beige/35 border-forest/15 flex aspect-[3/2] items-center justify-center border p-4">
                <StudioPracticeStudy className="max-h-full w-full" />
              </div>
            </>
          )}
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-6">
          <PrimaryButton
            label="Book a Private Consultation"
            href="/contact"
            analyticsEvent="book_consultation_click"
            ctaLocation="project_detail"
            pageName={`projects/${slug}`}
          />
          <TextLink href="/projects" label="Back to All Projects" />
        </div>
      </Section>

      <NextChapter currentPath="/projects" />
    </PageShell>
  );
}
