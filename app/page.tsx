import type { Metadata } from "next";
import HeroSlider from "./components/home/HeroSlider";
import HomeServices from "./components/home/HomeServices";
import HomeAbout from "./components/home/HomeAbout";
import WeavingProcess from "./components/home/WeavingProcess";
import FeaturedProjects from "./components/home/FeaturedProjects";
import TestimonialsAndSponsors from "./components/home/TestimonialsAndSponsors";
import ArtisanSection from "./components/home/ArtisanSection";
import CarpetCareAndCTA from "./components/home/CarpetCareAndCTA";

export const metadata: Metadata = {
  title: "Bhadohi Carpet Centre | Luxury Carpets & Rugs in Thane",
  description:
    "Shop Kashmiri silk, Persian, Turkish, wool, shaggy & custom carpets in Thane (NH-848) at direct Bhadohi factory rates from Bhadohi Carpet Centre.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <HomeServices />
      <HomeAbout />
      <WeavingProcess />
      <FeaturedProjects />
      <TestimonialsAndSponsors />
      <ArtisanSection />
      <CarpetCareAndCTA />
    </>
  );
}
