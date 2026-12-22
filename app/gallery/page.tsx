import type { Metadata } from "next";
import PageHeader from "../components/PageHeader";
import GalleryClient from "../components/gallery/GalleryClient";

export const metadata: Metadata = {
  title: "Carpet Design Gallery (243 Rugs) | Bhadohi Carpet Centre",
  description:
    "Browse 243 carpet designs across Elara, Mogul, Royal, Vintage & Modern catalogues at Bhadohi Carpet Centre Thane. Click any rug to zoom or inquire.",
  alternates: {
    canonical: "/gallery/",
  },
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        title="Carpet Lookbook & Design Gallery"
        breadcrumb="Gallery"
      />
      <GalleryClient />
    </>
  );
}
