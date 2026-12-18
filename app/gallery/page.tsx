import type { Metadata } from "next";
import PageHeader from "../components/PageHeader";
import GalleryClient from "../components/gallery/GalleryClient";

export const metadata: Metadata = {
  title:
    "Carpet Lookbook & Design Gallery Thane | 243 Elara, Mogul, Royal & Modern Designs",
  description:
    "Browse all 243 carpet designs from Elara, Mogul, Royal, Vintage, Sparkle Modern & Fade Modern catalogues at Bhadohi Carpet Centre Thane.",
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
