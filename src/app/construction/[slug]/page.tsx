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
  return getDivisionSubpages("construction").map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceSubpage("construction", slug);
  if (!service) return { title: "Construction" };

  return {
    title: `${service.title} · Construction`,
    description: service.subtitle,
  };
}

export default async function ConstructionSubpage({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceSubpage("construction", slug);
  if (!service) {
    notFound();
  }

  return <ServiceSubpageView hub={SERVICE_HUBS.construction} service={service} />;
}
