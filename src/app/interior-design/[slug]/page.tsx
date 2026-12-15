import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceSubpageView } from "@/components/sections/ServiceSubpageView";
import {
  getDivisionSubpages,
  getServiceSubpage,
  SERVICE_HUBS,
} from "@/lib/data/services";
import { buildPageMetadata } from "@/lib/seo";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getDivisionSubpages("interior-design").map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceSubpage("interior-design", slug);
  if (!service) return { title: "Interior Design" };

  return buildPageMetadata({
    title: `${service.title} · Interior Design`,
    description: service.subtitle,
    path: `/interior-design/${service.slug}`,
  });
}

export default async function InteriorDesignSubpage({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceSubpage("interior-design", slug);
  if (!service) {
    notFound();
  }

  return <ServiceSubpageView hub={SERVICE_HUBS["interior-design"]} service={service} />;
}
