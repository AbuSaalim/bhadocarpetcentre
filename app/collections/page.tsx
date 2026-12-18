import type { Metadata } from "next";
import PageHeader from "../components/PageHeader";
import CollectionsClient from "../components/collections/CollectionsClient";

export const metadata: Metadata = {
  title:
    "Carpet Collections in Thane | Kashmiri Silk, Turkish, Hand-Tufted & Shaggy Rugs",
  description:
    "Explore 50+ handmade & machine-made carpet varieties in Thane: Kashmiri silk, Iranian & Persian, Turkish, hand-tufted wool, shaggy, wall-to-wall & custom aada-teda rugs.",
  alternates: {
    canonical: "/catalogues/",
  },
};

export default function CollectionsPage() {
  return (
    <>
      <PageHeader
        title="Carpet Collections in Thane"
        breadcrumb="Collections"
      />
      <CollectionsClient />
    </>
  );
}
