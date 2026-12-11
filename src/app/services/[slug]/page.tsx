import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SERVICES } from "@/data/parlourData";
import { ServiceDetailClient } from "@/components/ServiceDetailClient";

export function generateStaticParams() {
  return SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((item) => item.slug === slug);
  if (!service) {
    return { title: "Service Not Found — AMNA Premier Beauty Atelier" };
  }
  return {
    title: `${service.name} — AMNA Premier Beauty Atelier`,
    description: service.description,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  return <ServiceDetailClient service={service} />;
}
