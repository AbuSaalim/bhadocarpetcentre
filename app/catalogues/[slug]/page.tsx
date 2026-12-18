import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHeader from "../../components/PageHeader";
import CatalogueDetailClient from "../../components/catalogues/CatalogueDetailClient";
import { CATALOGUES } from "@/data/catalogues";

export function generateStaticParams() {
  return CATALOGUES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cat = CATALOGUES.find((c) => c.slug === slug);
  if (!cat) return { title: "Catalogue Not Found" };

  return {
    title: `${cat.name} | Bhadohi Carpet Centre Thane`,
    description: `${cat.name} (${cat.designs.length} designs) — ${cat.subtitle}. ${cat.specs.material}, ${cat.specs.gsm}. Available at Bhadohi Carpet Centre Thane (NH-848).`,
    alternates: {
      canonical: `/catalogues/${cat.slug}/`,
    },
  };
}

export default async function CatalogueDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cat = CATALOGUES.find((c) => c.slug === slug);
  if (!cat) notFound();

  return (
    <>
      <PageHeader title={cat.name} breadcrumb={cat.name} />
      <CatalogueDetailClient catalogue={cat} />
    </>
  );
}
