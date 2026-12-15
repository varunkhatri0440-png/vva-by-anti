import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceSubpageView } from "@/components/sections/ServiceSubpageView";
import {
  getDivisionSubpages,
  getServiceSubpage,
  SERVICE_HUBS,
} from "@/lib/data/services";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getDivisionSubpages("architecture").map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceSubpage("architecture", slug);
  if (!service) return { title: "Architecture" };

  return {
    title: `${service.title} · Architecture`,
    description: service.subtitle,
  };
}

export default async function ArchitectureSubpage({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceSubpage("architecture", slug);
  if (!service) {
    notFound();
  }

  return <ServiceSubpageView hub={SERVICE_HUBS.architecture} service={service} />;
}
